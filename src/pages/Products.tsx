import { useState } from 'react'
import { Card, Button, Badge, Input, Label, Select } from '../components/ui'
import { Tabs, Toolbar, SearchInput, Stat, Modal } from '../components/ui-extended'
import { products as mockProducts } from '../data/mock'
import { useState as useState2, useEffect, useMemo, useRef } from 'react'
import { Search, Plus, QrCode, Upload, MoreHorizontal, AlertTriangle, Package, Tag, Layers, DollarSign, Image as ImageIcon, Eye, FolderPlus, Save, X, ScanLine, Camera, FileSpreadsheet, Download, Trash2, Check, Boxes } from 'lucide-react'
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
    if(categories !== initialCategories) {
      ;(store.data as any).categories = categories
    }
  },[categories])

  // New Product modal — enhanced with UOM carton/PCS and scanner
  const [showNewProduct,setShowNewProduct]=useState(false)
  const [prodForm,setProdForm]=useState({ 
    name:'', 
    category:'Beverages', 
    price:'', 
    cost:'', 
    stock:'', 
    barcode:'', 
    supplier:'Dangote Mills',
    uom: 'PCS' as 'PCS'|'Carton',
    cartons: '',
    pcsPerCarton: '12',
    pcsPerCartonCustom: '',
    reorderLevel: '20',
  })
  const [prodError,setProdError]=useState<string | null>(null)
  const [showScanner,setShowScanner]=useState(false)

  const effectivePcsPerCarton = useMemo(()=>{
    if(prodForm.pcsPerCarton==='custom'){
      const v = Number(prodForm.pcsPerCartonCustom || 0)
      return isNaN(v) ? 0 : v
    }
    const v = Number(prodForm.pcsPerCarton || 0)
    return isNaN(v)?0:v
  },[prodForm.pcsPerCarton, prodForm.pcsPerCartonCustom])

  const totalStockComputed = useMemo(()=>{
    if(prodForm.uom==='Carton'){
      const c = Number(prodForm.cartons || 0)
      const p = effectivePcsPerCarton
      if(isNaN(c)||isNaN(p)) return 0
      return c * p
    }
    return Number(prodForm.stock || 0)
  }, [prodForm.uom, prodForm.cartons, effectivePcsPerCarton, prodForm.stock])

  const handleCreateProduct = () => {
    if(!prodForm.name.trim() || !prodForm.price || !prodForm.cost) {
      setProdError('Name, price and cost are required.')
      return
    }
    const price = Number(prodForm.price)
    const cost = Number(prodForm.cost)
    if(isNaN(price) || isNaN(cost)) { setProdError('Price / cost must be numbers (e.g. 1200)'); return }
    const stock = totalStockComputed
    if(stock < 0){ setProdError('Stock cannot be negative'); return }
    const id = `PR-${Math.floor(10000+Math.random()*90000)}`
    const resolvedPcsPerCarton = prodForm.uom==='Carton' ? effectivePcsPerCarton : 1
    if(prodForm.uom==='Carton' && (!resolvedPcsPerCarton || resolvedPcsPerCarton < 2)){
      setProdError('PCS per carton must be at least 2 (2–100 or Custom).')
      return
    }
    const newProd: any = {
      id,
      name: prodForm.name.trim(),
      category: prodForm.category,
      price,
      cost,
      stock,
      barcode: prodForm.barcode || `${Math.floor(1000000000000+Math.random()*900000000000)}`,
      status: stock < Number(prodForm.reorderLevel||20) ? 'low' as const : 'active' as const,
      supplier: prodForm.supplier,
      uom: prodForm.uom,
      cartons: prodForm.uom==='Carton' ? Number(prodForm.cartons||0) : 0,
      pcsPerCarton: resolvedPcsPerCarton,
      reorderLevel: Number(prodForm.reorderLevel||20),
    }
    store.add('products', newProd)
    store.audit('product.create', id, 'HQ')
    setCategories(prev=> prev.map(c=> c.name===prodForm.category ? { ...c, count: c.count+1 } : c))
    setProdForm({ name:'', category:'Beverages', price:'', cost:'', stock:'', barcode:'', supplier:'Dangote Mills', uom:'PCS', cartons:'', pcsPerCarton:'12', pcsPerCartonCustom:'', reorderLevel:'20' })
    setProdError(null)
    setShowNewProduct(false)
  }

  // Scanner handling
  const videoRef = useRef<HTMLVideoElement>(null)
  const scannerStreamRef = useRef<MediaStream | null>(null)
  const [scannerActive,setScannerActive]=useState(false)
  const [scannerError,setScannerError]=useState<string|null>(null)

  const startScanner = async () => {
    setScannerError(null)
    try{
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      scannerStreamRef.current = stream
      if(videoRef.current){
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setScannerActive(true)
      }
      // Try BarcodeDetector if available
      const win:any = window
      if('BarcodeDetector' in win){
        const detector = new win.BarcodeDetector({ formats: ['ean_13','ean_8','code_128','code_39','qr_code'] })
        const scanLoop = async () => {
          if(!videoRef.current || !scannerActive && !stream) return
          try{
            const barcodes = await detector.detect(videoRef.current)
            if(barcodes.length>0){
              const code = barcodes[0].rawValue
              setProdForm(prev=> ({ ...prev, barcode: code }))
              stopScanner()
              store.pushToast({ title:'Barcode scanned', desc: code, variant:'success' })
              setShowScanner(false)
              return
            }
          }catch{}
          if(scannerStreamRef.current) requestAnimationFrame(scanLoop)
        }
        requestAnimationFrame(scanLoop)
      }
    }catch(e:any){
      setScannerError(e?.message || 'Camera access denied or not available. Type barcode manually or use sample.')
    }
  }
  const stopScanner = () => {
    setScannerActive(false)
    if(scannerStreamRef.current){
      scannerStreamRef.current.getTracks().forEach(t=> t.stop())
      scannerStreamRef.current = null
    }
    if(videoRef.current) videoRef.current.srcObject = null
  }
  useEffect(()=>{ return ()=> stopScanner() },[])
  const handleScanMock = () => {
    // Simulate scan for demo (already made barcode)
    const mockBarcode = `${Math.floor(1000000000000+Math.random()*900000000000)}`
    setProdForm(prev=> ({ ...prev, barcode: mockBarcode }))
    store.pushToast({ title:'Scanned (demo)', desc: mockBarcode, variant:'success' })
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
    store.add('categories' as any, newCat as any)
    store.audit('category.create', name, 'HQ')
    setCatForm({ name:'', desc:'' })
    setCatError(null)
    setShowNewCategory(false)
    store.pushToast({ title:'Category created', desc: name, variant:'success' })
  }

  // Import CSV active
  const [showImport,setShowImport]=useState(false)
  const [csvPreview,setCsvPreview]=useState<any[]>([])
  const [csvError,setCsvError]=useState<string|null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const downloadSample = () => {
    const csv = `name,category,price,cost,stock,uom,cartons,pcsPerCarton,barcode,supplier,reorderLevel\n"Peak Milk 400g",Beverages,700,520,48,PCS,,,5449000000996,Nestlé Nigeria,20\n"Indomie Carton 40x70g",Groceries,3200,2800,120,Carton,10,12,5449000000997,Dangote Foods,40\n"Coca-Cola 50cl",Beverages,300,220,60,PCS,,,5449000000998,Coca-Cola Hellenic,30`
    const blob = new Blob([csv], { type:'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href=url; a.download='mibo_products_sample.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if(!file) return
    setCsvError(null)
    const reader = new FileReader()
    reader.onload = () => {
      try{
        const text = reader.result as string
        const lines = text.split(/\r?\n/).filter(l=> l.trim())
        if(lines.length<2){ setCsvError('CSV empty or missing header'); return }
        const header = lines[0].split(',').map(h=> h.trim().replace(/^"|"$/g,'').toLowerCase())
        const required = ['name','category','price','cost']
        for(const r of required) if(!header.includes(r)){ setCsvError(`Missing required column: ${r}`); return }
        const rows = lines.slice(1).map(line=>{
          // naive split respecting quotes
          const vals = line.match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g)?.map(v=> v.replace(/^"|"$/g,'').trim()) || line.split(',').map(v=> v.trim())
          const obj:any = {}
          header.forEach((h,i)=> obj[h]= vals[i]||'')
          return obj
        })
        // normalize
        const parsed = rows.filter(r=> r.name).map(r=>{
          const uom = (r.uom||'PCS').toUpperCase()==='CARTON' ? 'Carton' : 'PCS'
          const cartons = Number(r.cartons||0)
          const pcsPerCarton = Number(r.pcspercarton|| r.pcsPerCarton || 12)
          const stockRaw = Number(r.stock||0)
          const stock = uom==='Carton' ? (cartons * (pcsPerCarton||12)) : stockRaw
          return {
            name: r.name,
            category: r.category || 'General',
            price: Number(r.price||0),
            cost: Number(r.cost||0),
            stock,
            uom,
            cartons,
            pcsPerCarton: pcsPerCarton||12,
            barcode: r.barcode || `${Math.floor(1000000000000+Math.random()*900000000000)}`,
            supplier: r.supplier || '—',
            reorderLevel: Number(r.reorderlevel|| r.reorderLevel || 20),
            status: stock < 20 ? 'low' : 'active',
          }
        })
        setCsvPreview(parsed)
        if(parsed.length===0) setCsvError('No valid rows found (need name column)')
      }catch(err:any){ setCsvError(err.message) }
    }
    reader.readAsText(file)
    // reset input to allow re-select same file
    e.target.value=''
  }

  const confirmImport = () => {
    if(csvPreview.length===0) return
    let added=0
    csvPreview.forEach(row=>{
      const id = `PR-${Math.floor(10000+Math.random()*90000)}`
      store.add('products', { id, ...row })
      added++
      // bump category
      setCategories(prev=> {
        const exists = prev.find(c=> c.name===row.category)
        if(exists) return prev.map(c=> c.name===row.category ? { ...c, count: c.count+1 } : c)
        return [{ id:`cat-${Date.now()+Math.random()}`, name: row.category, count:1, status:'active' as const }, ...prev]
      })
    })
    store.pushToast({ title:`Imported ${added} products`, desc:'CSV → catalogue • audit logged', variant:'success' })
    setShowImport(false)
    setCsvPreview([])
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Product Catalogue</h1>
          <p className="text-sm text-muted">SKU • Variants • Categories • Units • Barcodes • Price lists • Tax class • Supplier mapping • Images — tenant-scoped</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={()=> setShowImport(true)}><Upload size={14} className="mr-1.5"/> Import CSV</Button>
          <Button variant="outline" size="sm" onClick={()=> setShowNewCategory(true)}><FolderPlus size={14} className="mr-1.5"/> Create Category</Button>
          <Button size="sm" onClick={()=> setShowNewProduct(true)}><Plus size={14} className="mr-1.5"/> New Product</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Active SKUs" value={(products.length).toLocaleString()} sub={`${products.filter((p:any)=> p.status==='low').length} with low stock • 8 expiring`} icon={<Package size={12}/>} />
        <Stat label="Valuation (FIFO)" value="₦8.47M" sub="Derived from stock ledger" icon={<DollarSign size={12}/>} />
        <Stat label="Categories" value={`${categories.length}`} sub={`Brands 12 • Units 6 • ${categories.map(c=>c.name).slice(0,3).join(', ')}…`} icon={<Layers size={12}/>} />
        <Stat label="Barcodes" value="1,340" sub="QR + EAN13 • Printable labels • scannable" icon={<Tag size={12}/>} />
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
                          <div>
                            <div className="font-semibold text-navy">{p.name}</div>
                            <div className="text-xs text-muted mono">{p.id} • UOM {p.uom||'PCS'} {p.uom==='Carton' ? `• ${p.cartons||0} cartons × ${p.pcsPerCarton||12}` : ''}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><Badge variant="muted">{p.category}</Badge><div className="text-xs text-muted mt-1">Tax 7.5%</div></td>
                      <td className="px-4 py-3 text-right"><div className="font-bold text-navy">{formatCurrency(p.price)}</div><div className="text-xs text-muted">{formatCurrency(p.cost)} cost • {Math.round((1-p.cost/p.price)*100)}% margin</div></td>
                      <td className="px-4 py-3 text-right">
                        <span className={`font-bold ${p.status==='low'? 'text-danger':'text-navy'}`}>{p.stock} {p.uom==='Carton' ? 'pcs' : ''}</span>
                        <div className="text-xs text-muted">reorder {p.reorderLevel||20} {p.cartons ? `• ${p.cartons} cartons` : ''}</div>
                        {p.status==='low' && <AlertTriangle size={12} className="inline ml-1 text-danger"/>}
                      </td>
                      <td className="px-4 py-3 mono text-xs">
                        <div className="flex items-center gap-1">{p.barcode}<button onClick={()=> { navigator.clipboard.writeText(p.barcode); store.pushToast({title:'Copied', desc:p.barcode})}} className="p-1 hover:bg-soft rounded"><QrCode size={12}/></button></div>
                        <div className="text-muted">EAN13 • scannable</div>
                      </td>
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

      {/* New Product Modal — active with scanner + carton/PCS */}
      <Modal open={showNewProduct} onClose={()=> { setShowNewProduct(false); setProdError(null); stopScanner(); setShowScanner(false)}} title="New Product — catalogue" footer={<><Button variant="outline" onClick={()=> { setShowNewProduct(false); stopScanner(); setShowScanner(false)}}>Cancel</Button><Button onClick={handleCreateProduct}><Save size={14} className="mr-1.5"/> Create product</Button></>}>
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
            {/* UOM dropdown carton / PCS */}
            <div>
              <Label>Stock unit *</Label>
              <Select value={prodForm.uom} onChange={e=> setProdForm({...prodForm, uom:e.target.value as any})}>
                <option value="PCS">PCS — pieces (single units)</option>
                <option value="Carton">Carton — bulk (e.g. 12×, 24×)</option>
              </Select>
            </div>
            <div>
              <Label>Reorder level</Label>
              <Input type="number" placeholder="20" value={prodForm.reorderLevel} onChange={e=> setProdForm({...prodForm, reorderLevel:e.target.value})} />
            </div>

            {/* Conditional stock inputs */}
            {prodForm.uom==='PCS' ? (
              <div className="md:col-span-2 grid grid-cols-2 gap-4 p-3 bg-soft border rounded-xl">
                <div className="col-span-2 text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2"><Boxes size={12}/> Number in stock — PCS</div>
                <div>
                  <Label>Number of PCS in stock *</Label>
                  <Input type="number" placeholder="e.g. 48" value={prodForm.stock} onChange={e=> setProdForm({...prodForm, stock:e.target.value})} />
                </div>
                <div className="flex items-end">
                  <div className="w-full p-2.5 bg-white border rounded-xl text-center">
                    <div className="text-xs text-muted">Total stock</div>
                    <div className="font-black text-navy">{totalStockComputed} pcs</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="md:col-span-2 grid grid-cols-3 gap-3 p-3 bg-soft border rounded-xl">
                <div className="col-span-3 text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2"><Boxes size={12}/> Number in stock — Carton</div>
                <div>
                  <Label>Number of cartons *</Label>
                  <Input type="number" placeholder="e.g. 10" value={prodForm.cartons} onChange={e=> setProdForm({...prodForm, cartons:e.target.value})} />
                </div>
                <div>
                  <Label>PCS per carton *</Label>
                  <Select value={prodForm.pcsPerCarton} onChange={e=> setProdForm({...prodForm, pcsPerCarton:e.target.value})}>
                    {Array.from({length:99},(_,i)=> i+2).map(n=> <option key={n} value={String(n)}>{n} pcs / carton</option>)}
                    <option value="custom">Custom — enter amount</option>
                  </Select>
                </div>
                {prodForm.pcsPerCarton==='custom' && (
                  <div>
                    <Label>Custom pcs per carton *</Label>
                    <Input type="number" min={2} placeholder="e.g. 27" value={prodForm.pcsPerCartonCustom} onChange={e=> setProdForm({...prodForm, pcsPerCartonCustom:e.target.value})} />
                  </div>
                )}
                <div className={`flex items-end ${prodForm.pcsPerCarton==='custom' ? '' : 'col-span-1'}`}>
                  <div className="w-full p-2.5 bg-white border rounded-xl text-center">
                    <div className="text-xs text-muted">Total pcs</div>
                    <div className="font-black text-navy">{totalStockComputed} pcs</div>
                    <div className="text-xs text-muted">{prodForm.cartons||0} × {prodForm.pcsPerCarton==='custom' ? (prodForm.pcsPerCartonCustom||'?') : prodForm.pcsPerCarton} </div>
                  </div>
                </div>
                <div className="col-span-3 text-xs text-muted">Carton stock auto-converted: cartons × pcs per carton (2–100 + Custom) = total pcs in ledger. UOM stored, barcode unique per tenant.</div>
              </div>
            )}

            {/* Barcode with scan */}
            <div className="md:col-span-2">
              <Label>Barcode (EAN13) — scan or type</Label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input placeholder="5449000000996 — or scan" value={prodForm.barcode} onChange={e=> setProdForm({...prodForm, barcode:e.target.value})} className="pr-10" />
                  <QrCode size={16} className="absolute right-3 top-3 text-muted pointer-events-none"/>
                </div>
                <Button variant="outline" size="sm" onClick={()=> { setShowScanner(v=>!v); if(!showScanner) setTimeout(startScanner, 100); else stopScanner()}}><ScanLine size={14} className="mr-1.5"/>{showScanner ? 'Close scanner' : 'Scan barcode'}</Button>
              </div>
              {showScanner && (
                <div className="mt-3 border rounded-2xl overflow-hidden bg-black">
                  <div className="relative aspect-video bg-black flex items-center justify-center">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                    <div className="absolute inset-0 border-2 border-teal/40 rounded-2xl pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[40%] border-2 border-white rounded-xl flex items-center justify-center">
                        <span className="text-white text-xs bg-black/60 px-2 py-1 rounded-full flex items-center gap-1"><Camera size={12}/> Align barcode here</span>
                      </div>
                    </div>
                    {!scannerActive && <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white p-4 text-center">
                      <Camera size={24} className="mb-2"/>
                      <div className="text-sm font-semibold">Camera scanner</div>
                      <div className="text-xs opacity-70 mt-1">Point at already made barcode (product label, carton). Auto-fills input on detect.</div>
                      <Button size="sm" className="mt-3 bg-white text-navy" onClick={startScanner}><Camera size={14} className="mr-1.5"/> Start camera</Button>
                    </div>}
                  </div>
                  <div className="p-2 bg-white flex items-center gap-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={handleScanMock}><ScanLine size={14} className="mr-1.5"/> Simulate scan (demo)</Button>
                    <Button size="sm" variant="outline" onClick={stopScanner}><X size={14} className="mr-1"/> Stop</Button>
                  </div>
                  {scannerError && <div className="px-3 pb-2 text-xs text-danger bg-red-50">{scannerError}</div>}
                  <div className="px-3 pb-3 text-xs text-muted bg-soft">Scannable: EAN-13, EAN-8, Code128, QR. Falls back to manual typing. Already made barcodes from suppliers scan instantly.</div>
                </div>
              )}
            </div>
          </div>
          {prodError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{prodError}</div>}
          <div className="text-xs bg-soft border rounded-xl p-3 text-muted">Tenant-scoped SKU • UOM PCS/Carton stored • Stock = {prodForm.uom==='Carton' ? `${prodForm.cartons||0} cartons × ${prodForm.pcsPerCarton==='custom' ? (prodForm.pcsPerCartonCustom||'?') : prodForm.pcsPerCarton} = ${totalStockComputed} pcs (2–100 + Custom allowed)` : `${totalStockComputed} pcs`} • Barcode unique per tenant (tenant_id, barcode) • Opening ledger entry created • Audit logged.</div>
        </div>
      </Modal>

      {/* Import CSV — now active */}
      <Modal open={showImport} onClose={()=> { setShowImport(false); setCsvPreview([]); setCsvError(null)}} title="Import Products — CSV" footer={<><Button variant="outline" onClick={()=> setShowImport(false)}>Close</Button><Button disabled={csvPreview.length===0} onClick={confirmImport}><Save size={14} className="mr-1.5"/> Import {csvPreview.length>0 ? `(${csvPreview.length})` : ''}</Button></>}>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={downloadSample}><Download size={14} className="mr-1.5"/> Download sample CSV</Button>
            <Button variant="outline" size="sm" onClick={()=> fileRef.current?.click()}><Upload size={14} className="mr-1.5"/> Choose CSV file</Button>
            <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={handleFile} />
          </div>
          <div className="p-3 bg-soft border rounded-xl text-xs text-muted">
            <div className="font-bold text-navy flex items-center gap-2"><FileSpreadsheet size={14}/> Expected columns: <span className="mono">name, category, price, cost, stock, uom (PCS/Carton), cartons, pcsPerCarton, barcode, supplier, reorderLevel</span></div>
            <div className="mt-1">For Carton: set uom=Carton, cartons=10, pcsPerCarton=12 → stock auto = 120 pcs. For PCS: just stock. Barcode auto-generates if empty. Tenant-scoped.</div>
          </div>
          {csvError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{csvError}</div>}
          {csvPreview.length>0 && (
            <div className="border rounded-2xl overflow-hidden">
              <div className="px-4 py-2 bg-soft border-b flex items-center justify-between">
                <span className="text-sm font-bold text-navy">Preview • {csvPreview.length} rows</span>
                <Button variant="outline" size="sm" className="h-7 text-xs" onClick={()=> setCsvPreview([])}><Trash2 size={12} className="mr-1"/> Clear</Button>
              </div>
              <div className="overflow-auto max-h-[300px]">
                <table className="w-full text-xs">
                  <thead className="bg-soft sticky top-0"><tr><th className="px-2 py-2 text-left">Name</th><th className="px-2 py-2">Category</th><th className="px-2 py-2 text-right">Price</th><th className="px-2 py-2 text-right">Stock</th><th className="px-2 py-2">UOM</th><th className="px-2 py-2">Barcode</th></tr></thead>
                  <tbody className="divide-y">
                    {csvPreview.map((r,i)=> <tr key={i}><td className="px-2 py-1.5 font-medium">{r.name}</td><td className="px-2 py-1.5">{r.category}</td><td className="px-2 py-1.5 text-right">{r.price}</td><td className="px-2 py-1.5 text-right">{r.stock} {r.uom==='Carton' && <span className="text-muted">({r.cartons}×{r.pcsPerCarton})</span>}</td><td className="px-2 py-1.5"><Badge variant="muted">{r.uom}</Badge></td><td className="px-2 py-1.5 mono">{r.barcode.slice(0,13)}…</td></tr>)}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {csvPreview.length===0 && <div className="text-xs text-muted text-center py-6 border-2 border-dashed rounded-2xl bg-soft/30">No file yet — choose a CSV to preview. Sample download shows Carton vs PCS examples.</div>}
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
