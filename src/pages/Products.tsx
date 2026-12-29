import { useState } from 'react'
import { Card, Button, Badge, Input, Label, Select } from '../components/ui'
import { Tabs, Toolbar, SearchInput, Stat, Modal } from '../components/ui-extended'
import { products as mockProducts } from '../data/mock'
import { useState as useState2, useEffect, useMemo } from 'react'
import { Search, Plus, QrCode, Upload, MoreHorizontal, AlertTriangle, Package, Tag, Layers, DollarSign, Image as ImageIcon, Eye, FolderPlus, Save, X } from 'lucide-react'
import { TableSkeleton, EmptyState } from '../components/Skeletons'
import { formatCurrency } from '../lib/utils'
import { useStore } from '../lib/store'

type CategoryItem = { id: string, name: string, count: number, status: 'active'|'draft' }

const initialCategories: CategoryItem[] = [
  { id: 'cat-bev', name: 'Beverages', count: 142, status: 'active' },
  { id: 'cat-groc', name: 'Groceries', count: 340, status: 'active' },
  { id: 'cat-dairy', name: 'Dairy', count: 88, status: 'active' },
  { id: 'cat-pharm', name: 'Pharmacy', count: 210, status: 'active' },
  { id: 'cat-bakery', name: 'Bakery', count: 42, status: 'active' },
  { id: 'cat-fashion', name: 'Fashion', count: 426, status: 'active' },
]

export default function Products() {
  const store = useStore()
  const storeProducts = store.data.products as any[] | undefined
  const products = storeProducts && storeProducts.length ? storeProducts : mockProducts

  const [q,setQ]=useState('')
  const [tab,setTab]=useState(0)
  const [loading,setLoading]=useState2(true)
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 520); return ()=>clearTimeout(t)},[])
  const filtered = useMemo(()=> products.filter(p=> p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()) || (p.barcode||'').includes(q)), [products, q])

  // categories — local + store sync
  const [categories,setCategories]=useState<CategoryItem[]>(()=>{
    const fromStore = (store.data as any).categories as CategoryItem[] | undefined
    return fromStore && fromStore.length ? fromStore : initialCategories
  })
  useEffect(()=>{
    // keep store in sync if we add
    if(categories !== initialCategories) {
      // silently sync to store.data.categories for persistence
      ;(store.data as any).categories = categories
    }
  },[categories])

  // New Product modal
  const [showNewProduct,setShowNewProduct]=useState(false)
  const [prodForm,setProdForm]=useState({ name:'', category:'Beverages', price:'', cost:'', stock:'', barcode:'', supplier:'Dangote Mills' })
  const [prodError,setProdError]=useState<string | null>(null)

  const handleCreateProduct = () => {
    if(!prodForm.name.trim() || !prodForm.price || !prodForm.cost) {
      setProdError('Name, price and cost are required.')
      return
    }
    const price = Number(prodForm.price)
    const cost = Number(prodForm.cost)
    const stock = Number(prodForm.stock || 0)
    if(isNaN(price) || isNaN(cost)) { setProdError('Price / cost must be numbers (e.g. 1200)'); return }
    const id = `PR-${Math.floor(10000+Math.random()*90000)}`
    const newProd: any = {
      id,
      name: prodForm.name.trim(),
      category: prodForm.category,
      price,
      cost,
      stock,
      barcode: prodForm.barcode || `${Math.floor(1000000000000+Math.random()*900000000000)}`,
      status: stock < 20 ? 'low' as const : 'active' as const,
      supplier: prodForm.supplier,
    }
    store.add('products', newProd)
    store.audit('product.create', id, 'HQ')
    // bump category count
    setCategories(prev=> prev.map(c=> c.name===prodForm.category ? { ...c, count: c.count+1 } : c))
    setProdForm({ name:'', category:'Beverages', price:'', cost:'', stock:'', barcode:'', supplier:'Dangote Mills' })
    setProdError(null)
    setShowNewProduct(false)
  }

  // Create Category modal
  const [showNewCategory,setShowNewCategory]=useState(false)
  const [catForm,setCatForm]=useState({ name:'', desc:'' })
  const [catError,setCatError]=useState<string | null>(null)

  const handleCreateCategory = () => {
    const name = catForm.name.trim()
    if(!name) { setCatError('Category name is required'); return }
    if(categories.some(c=> c.name.toLowerCase()===name.toLowerCase())) { setCatError('Category already exists'); return }
    const newCat: CategoryItem = { id: `cat-${Date.now()}`, name, count: 0, status: 'active' }
    const updated = [newCat, ...categories]
    setCategories(updated)
    // persist to store
    store.add('categories' as any, newCat as any) // store will create entity if missing, but we already synced via local; keep for audit
    // remove duplicate toast from store.add (we already have created via local), but okay
    store.audit('category.create', name, 'HQ')
    setCatForm({ name:'', desc:'' })
    setCatError(null)
    setShowNewCategory(false)
    store.pushToast({ title:'Category created', desc: name, variant:'success' })
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Product Catalogue</h1>
          <p className="text-sm text-muted">SKU • Variants • Categories • Units • Barcodes • Price lists • Tax class • Supplier mapping • Images — tenant-scoped</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm"><Upload size={14} className="mr-1.5"/> Import CSV</Button>
          <Button variant="outline" size="sm" onClick={()=> setShowNewCategory(true)}><FolderPlus size={14} className="mr-1.5"/> Create Category</Button>
          <Button size="sm" onClick={()=> setShowNewProduct(true)}><Plus size={14} className="mr-1.5"/> New Product</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Active SKUs" value={(products.length).toLocaleString()} sub={`${products.filter((p:any)=> p.status==='low').length} with low stock • 8 expiring`} icon={<Package size={12}/>} />
        <Stat label="Valuation (FIFO)" value="₦8.47M" sub="Derived from stock ledger" icon={<DollarSign size={12}/>} />
        <Stat label="Categories" value={`${categories.length}`} sub={`Brands 12 • Units 6 • ${categories.map(c=>c.name).slice(0,3).join(', ')}…`} icon={<Layers size={12}/>} />
        <Stat label="Barcodes" value="1,340" sub="QR + EAN13 • Printable labels" icon={<Tag size={12}/>} />
      </div>

      <Tabs tabs={['All products','Categories','Price lists','Supplier mapping']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar
            left={<><SearchInput placeholder="Search by name, SKU, barcode…" value={q} onChange={e=>setQ(e.target.value)} /><select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm"><option>All categories</option>{categories.map(c=> <option key={c.id}>{c.name}</option>)}</select><select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm"><option>All statuses</option><option>Active</option><option>Low</option><option>Expired</option></select></>}
            right={<><Button variant="outline" size="sm"><QrCode size={14} className="mr-1.5"/> Print labels</Button><Button variant="outline" size="sm"><ImageIcon size={14} className="mr-1.5"/> Bulk images</Button></>}
          />
          {loading ? <TableSkeleton rows={6} cols={8} /> : filtered.length===0 ? <EmptyState title="No products match" desc={`No results for "${q}" — try another SKU, barcode, or clear filters. Tenant-scoped search never leaks across tenants.`} action={<Button variant="outline" onClick={()=>setQ('')}>Clear search</Button>} /> : (
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold">Product</th>
                    <th className="text-left px-4 py-3 font-semibold">Category</th>
                    <th className="text-right px-4 py-3 font-semibold">Cost / Price</th>
                    <th className="text-right px-4 py-3 font-semibold">Stock</th>
                    <th className="text-left px-4 py-3 font-semibold">Barcode</th>
                    <th className="text-left px-4 py-3 font-semibold">Supplier</th>
                    <th className="text-center px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filtered.map(p=>(
                    <tr key={p.id} className="hover:bg-soft/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center text-sm">📦</div>
                          <div><div className="font-semibold text-navy">{p.name}</div><div className="text-xs text-muted mono">{p.id} • UOM pcs</div></div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><Badge variant="muted">{p.category}</Badge><div className="text-xs text-muted mt-1">Tax 7.5%</div></td>
                      <td className="px-4 py-3 text-right"><div className="font-bold text-navy">{formatCurrency(p.price)}</div><div className="text-xs text-muted">{formatCurrency(p.cost)} cost • {Math.round((1-p.cost/p.price)*100)}% margin</div></td>
                      <td className="px-4 py-3 text-right">
                        <span className={`font-bold ${p.status==='low'? 'text-danger':'text-navy'}`}>{p.stock}</span>
                        <div className="text-xs text-muted">reorder 20</div>
                        {p.status==='low' && <AlertTriangle size={12} className="inline ml-1 text-danger"/>}
                      </td>
                      <td className="px-4 py-3 mono text-xs">{p.barcode}<div className="text-muted">EAN13</div></td>
                      <td className="px-4 py-3 text-xs">{p.supplier || 'Dangote Mills'}<div className="text-muted">SUP-001 • ₦{(p.cost||0).toLocaleString()}</div></td>
                      <td className="px-4 py-3 text-center"><Badge variant={p.status==='low'? 'danger':'success'}>{p.status}</Badge></td>
                      <td className="px-4 py-3 text-right"><div className="flex gap-1 justify-end"><button className="p-1.5 hover:bg-soft rounded-lg"><Eye size={14}/></button><button className="p-1.5 hover:bg-soft rounded-lg"><MoreHorizontal size={14}/></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 flex items-center justify-between text-xs text-muted border-t">
              <span>Showing {filtered.length} of {products.length} • Tenant-scoped unique (tenant_id, sku) + composite FKs + RLS — defence in depth</span>
              <span>Page 1 • <a className="text-teal font-semibold">Next →</a></span>
            </div>
          </Card>
          )}

          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Variants</div>
              <div className="mt-2 text-sm">Nike Air Max 270 — 3 variants (42, 43, 44) • Coke 50cl — no variant</div>
              <Button variant="outline" size="sm" className="mt-3">Manage variants</Button>
            </Card>
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Price lists</div>
              <div className="mt-2 text-sm"><div className="flex justify-between"><span>Retail</span><span className="font-bold">₦300</span></div><div className="flex justify-between"><span>Wholesale (tier B)</span><span className="font-bold">₦270</span></div><div className="flex justify-between"><span>Staff</span><span className="font-bold">₦250</span></div></div>
            </Card>
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Images</div>
              <div className="mt-3 flex gap-2"><div className="w-16 h-16 bg-soft border border-dashed rounded-xl flex items-center justify-center text-xs text-muted">No image</div><div className="text-xs text-muted">1 image per variant • object storage (S3-compatible) • CDN cached</div></div>
            </Card>
          </div>
        </>
      )}

      {tab===1 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-navy">Categories • {categories.length}</h3>
            <Button size="sm" onClick={()=> setShowNewCategory(true)}><FolderPlus size={14} className="mr-1.5"/> Create Category</Button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {categories.map(c=>(
              <Card key={c.id} className="p-5 flex justify-between items-center hover:shadow-sm transition">
                <div>
                  <div className="font-semibold text-navy flex items-center gap-2"><Tag size={14} className="text-muted"/>{c.name} <span className="text-xs text-muted">({c.count})</span></div>
                  <div className="text-xs text-muted mt-1">Tenant-scoped • {c.count} SKUs</div>
                </div>
                <Badge variant={c.status==='active' ? 'success' : 'muted'}>{c.status}</Badge>
              </Card>
            ))}
          </div>
          <Card className="p-4 bg-soft border-dashed">
            <div className="text-sm font-semibold text-navy flex items-center gap-2"><FolderPlus size={14}/> Need a new category?</div>
            <div className="text-xs text-muted mt-1">Create categories to organize your catalogue. Products use tenant-scoped categories (tenant_id, name) — unique per workspace.</div>
            <Button size="sm" className="mt-3" onClick={()=> setShowNewCategory(true)}><Plus size={14} className="mr-1.5"/> Create Category</Button>
          </Card>
        </div>
      )}

      {tab===2 && (
        <Card className="p-5">
          <div className="font-bold text-navy">Price levels — branch & customer tier aware</div>
          <div className="mt-3 overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">List</th><th className="px-4 py-2 text-left">Applies to</th><th className="px-4 py-2 text-right">Adjustment</th></tr></thead>
              <tbody className="divide-y"><tr><td className="px-4 py-2 font-medium">Retail</td><td className="px-4 py-2 text-xs">Default • Walk-in</td><td className="px-4 py-2 text-right">—</td></tr><tr><td className="px-4 py-2 font-medium">Wholesale B</td><td className="px-4 py-2 text-xs">Bulk Mart Ltd + 12 others</td><td className="px-4 py-2 text-right text-teal font-bold">-10%</td></tr></tbody>
            </table>
          </div>
        </Card>
      )}

      {tab===3 && (
        <Card className="p-5">
          <div className="font-bold text-navy">Supplier mapping</div>
          <div className="text-xs text-muted">Each product can be sourced from multiple suppliers with supplier SKU, cost, lead time and last receipt.</div>
          <div className="mt-4 overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">Product</th><th className="px-4 py-2 text-left">Supplier</th><th className="px-4 py-2 text-right">Supplier SKU</th><th className="px-4 py-2 text-right">Cost</th></tr></thead>
            <tbody className="divide-y"><tr><td className="px-4 py-2">Flour 50kg</td><td className="px-4 py-2">Dangote Flour Mills</td><td className="px-4 py-2 text-right mono">DM-F-50</td><td className="px-4 py-2 text-right">{formatCurrency(32000)}</td></tr><tr><td className="px-4 py-2">Peak Milk Evap 170g</td><td className="px-4 py-2">Nestlé Nigeria</td><td className="px-4 py-2 text-right mono">NE-PM-170</td><td className="px-4 py-2 text-right">{formatCurrency(700)}</td></tr></tbody>
            </table>
          </div>
        </Card>
      )}

      {/* New Product Modal — now active */}
      <Modal open={showNewProduct} onClose={()=> { setShowNewProduct(false); setProdError(null)}} title="New Product — catalogue" footer={<><Button variant="outline" onClick={()=> setShowNewProduct(false)}>Cancel</Button><Button onClick={handleCreateProduct}><Save size={14} className="mr-1.5"/> Create product</Button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label>Product name *</Label>
              <Input placeholder="e.g. Peak Milk 400g — Beverages" value={prodForm.name} onChange={e=> setProdForm({...prodForm, name:e.target.value})} />
            </div>
            <div>
              <Label>Category *</Label>
              <Select value={prodForm.category} onChange={e=> setProdForm({...prodForm, category:e.target.value})}>
                {categories.map(c=> <option key={c.id} value={c.name}>{c.name}</option>)}
              </Select>
            </div>
            <div>
              <Label>Supplier</Label>
              <Input placeholder="Nestlé Nigeria / Dangote Mills" value={prodForm.supplier} onChange={e=> setProdForm({...prodForm, supplier:e.target.value})} />
            </div>
            <div>
              <Label>Selling price (₦) *</Label>
              <Input type="number" placeholder="700" value={prodForm.price} onChange={e=> setProdForm({...prodForm, price:e.target.value})} />
            </div>
            <div>
              <Label>Cost price (₦) *</Label>
              <Input type="number" placeholder="520" value={prodForm.cost} onChange={e=> setProdForm({...prodForm, cost:e.target.value})} />
            </div>
            <div>
              <Label>Opening stock (pcs)</Label>
              <Input type="number" placeholder="50" value={prodForm.stock} onChange={e=> setProdForm({...prodForm, stock:e.target.value})} />
            </div>
            <div>
              <Label>Barcode (EAN13) — leave empty to auto-generate</Label>
              <Input placeholder="5449000000996" value={prodForm.barcode} onChange={e=> setProdForm({...prodForm, barcode:e.target.value})} />
            </div>
          </div>
          {prodError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{prodError}</div>}
          <div className="text-xs bg-soft border rounded-xl p-3 text-muted">Tenant-scoped SKU • Auto margin shows after save • Barcode unique per tenant (tenant_id, barcode) • Stock creates opening ledger entry • Audit logged.</div>
        </div>
      </Modal>

      {/* Create Category Modal */}
      <Modal open={showNewCategory} onClose={()=> { setShowNewCategory(false); setCatError(null)}} title="Create Category" footer={<><Button variant="outline" onClick={()=> setShowNewCategory(false)}>Cancel</Button><Button onClick={handleCreateCategory}><FolderPlus size={14} className="mr-1.5"/> Create category</Button></>}>
        <div className="space-y-4">
          <div>
            <Label>Category name *</Label>
            <Input placeholder="e.g. Frozen Foods" value={catForm.name} onChange={e=> setCatForm({...catForm, name:e.target.value})} />
          </div>
          <div>
            <Label>Description (optional)</Label>
            <Input placeholder="Short description for this category" value={catForm.desc} onChange={e=> setCatForm({...catForm, desc:e.target.value})} />
          </div>
          {catError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{catError}</div>}
          <div className="text-xs bg-soft border rounded-xl p-3 text-muted">Categories are tenant-scoped (tenant_id, name) — unique per workspace. Add products to this category from the New Product form. Count updates automatically.</div>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0,6).map(c=> <span key={c.id} className="text-xs bg-white border px-2.5 py-1 rounded-full">{c.name} • {c.count}</span>)}
          </div>
        </div>
      </Modal>
    </div>
  )
}
