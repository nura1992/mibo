import { useState } from 'react'
import { Card, Button, Badge } from '../components/ui'
import { Tabs, Toolbar, SearchInput, Stat } from '../components/ui-extended'
import { products } from '../data/mock'
import { useState as useState2, useEffect } from 'react'
import { Search, Plus, QrCode, Upload, MoreHorizontal, AlertTriangle, Package, Tag, Layers, DollarSign, Image as ImageIcon, Eye } from 'lucide-react'
import { TableSkeleton, EmptyState } from '../components/Skeletons'
import { formatCurrency } from '../lib/utils'

export default function Products() {
  const [q,setQ]=useState('')
  const [tab,setTab]=useState(0)
  const [loading,setLoading]=useState2(true)
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 520); return ()=>clearTimeout(t)},[])
  const filtered = products.filter(p=> p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()) || p.barcode.includes(q))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Product Catalogue</h1>
          <p className="text-sm text-muted">SKU • Variants • Categories • Units • Barcodes • Price lists • Tax class • Supplier mapping • Images — tenant-scoped</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Upload size={14} className="mr-1.5"/> Import CSV</Button>
          <Button size="sm"><Plus size={14} className="mr-1.5"/> New Product</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Active SKUs" value="1,248" sub="42 with low stock • 8 expiring" icon={<Package size={12}/>} />
        <Stat label="Valuation (FIFO)" value="₦8.47M" sub="Derived from stock ledger" icon={<DollarSign size={12}/>} />
        <Stat label="Categories" value="18" sub="Brands 12 • Units 6" icon={<Layers size={12}/>} />
        <Stat label="Barcodes" value="1,340" sub="QR + EAN13 • Printable labels" icon={<Tag size={12}/>} />
      </div>

      <Tabs tabs={['All products','Categories','Price lists','Supplier mapping']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar
            left={<><SearchInput placeholder="Search by name, SKU, barcode…" value={q} onChange={e=>setQ(e.target.value)} /><select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm"><option>All categories</option><option>Beverages</option><option>Groceries</option><option>Dairy</option><option>Pharmacy</option><option>Bakery</option><option>Fashion</option></select><select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm"><option>All statuses</option><option>Active</option><option>Low</option><option>Expired</option></select></>}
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
                      <td className="px-4 py-3 text-xs">Dangote Mills<div className="text-muted">SUP-001 • ₦{p.cost.toLocaleString()}</div></td>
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
        <div className="grid md:grid-cols-3 gap-4">
          {['Beverages (142)','Groceries (340)','Dairy (88)','Pharmacy (210)','Bakery (42)','Fashion (426)'].map(c=>(
            <Card key={c} className="p-5 flex justify-between items-center"><span className="font-semibold text-navy">{c}</span><Badge variant="muted">active</Badge></Card>
          ))}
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
    </div>
  )
}
