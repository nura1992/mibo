import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { Plus, AlertTriangle, QrCode, Edit2, Trash2, ClipboardCheck } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'

export default function InventoryDashboard() {
  const store = useStore()
  const [showProduct,setShowProduct]=useState(false)
  const [form,setForm]=useState({name:'', category:'Beverages', price:'', cost:'', stock:'', barcode:''})
  const [q,setQ]=useState('')
  const [batchAction,setBatchAction]=useState<string|null>(null)
  const products = (store.data.products||[]).filter((p:any)=> !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()))
  const batches = store.data.batches||[]
  const transfers = store.data.transfers||[]

  const createProduct=()=>{
    if(!form.name || !form.price) return store.pushToast({title:'Missing fields', desc:'Name and price required', variant:'warn'})
    store.add('products',{ id:`PR-${Date.now().toString().slice(-5)}`, name:form.name, category:form.category, price:Number(form.price), cost:Number(form.cost)||0, stock:Number(form.stock)||0, barcode:form.barcode||`BC${Date.now().toString().slice(-8)}`, status: Number(form.stock)<10?'low':'active'})
    setForm({name:'', category:'Beverages', price:'', cost:'', stock:'', barcode:''}); setShowProduct(false)
  }

  return (
    <DashboardShell role="Inventory Mgr" branch="Ikeja Mall • Till 01" title="Inventory — Catalogue, Counts, Batches & Valuation" subtitle="Create/edit products, manage variants/barcodes, quarantine expiring batches, run counts, post adjustments. Ledger-first: stock balance is rebuildable projection.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">SKUs</div><div className="text-2xl font-black text-navy mt-1">{products.length}</div><div className="text-xs text-muted">{products.filter((p:any)=>p.status==='low').length} low stock • {products.length} active</div></Card>
        <Card className="p-5 border-l-4 border-l-danger"><div className="text-xs font-bold uppercase text-muted">Expiring in 7d</div><div className="text-2xl font-black text-danger mt-1">{batches.filter((b:any)=>b.status==='critical'||b.status==='expiring').length} batches</div><div className="text-xs text-muted">FEFO quarantine available</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Counts pending</div><div className="text-2xl font-black text-navy mt-1">2 counts</div><div className="text-xs text-muted">SC-8821 • Yaba • 18 variances</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Inventory value</div><div className="text-2xl font-black text-navy mt-1">₦8.48M</div><div className="text-xs text-muted">FIFO • ledger derived</div></Card>
      </div>

      <Card className="p-3 flex flex-wrap items-center justify-between gap-3 bg-navy text-white">
        <div className="text-sm font-bold">Catalogue — Manage products • Variants • Barcodes • Price lists</div>
        <div className="flex gap-2"><input placeholder="Search SKU, barcode…" value={q} onChange={e=>setQ(e.target.value)} className="px-3 py-2 rounded-xl text-sm text-navy bg-white border w-[220px]" /><Button size="sm" className="bg-white text-navy hover:bg-soft" onClick={()=> setShowProduct(true)}><Plus size={14} className="mr-1"/> New product</Button></div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">SKU / Product</th><th className="px-4 py-3 text-left">Category</th><th className="px-4 py-3 text-right">Cost → Price • Margin</th><th className="px-4 py-3 text-right">On hand</th><th className="px-4 py-3 text-left">Barcode</th><th className="px-4 py-3 text-center">Status</th><th className="px-4 py-3"></th></tr></thead>
            <tbody className="divide-y">
              {products.slice(0,8).map((p:any)=><tr key={p.id} className="hover:bg-soft/40">
                <td className="px-4 py-3"><div className="font-bold text-navy">{p.name}</div><div className="text-xs text-muted mono">{p.id}</div></td>
                <td className="px-4 py-3"><Badge variant="muted">{p.category}</Badge></td>
                <td className="px-4 py-3 text-right"><div className="font-bold">{formatCurrency(p.price)}</div><div className="text-xs text-muted">{formatCurrency(p.cost)} cost • {Math.round((1-(p.cost||1)/p.price)*100)}% margin</div></td>
                <td className="px-4 py-3 text-right"><span className={`font-black ${p.stock<10?'text-danger':'text-navy'}`}>{p.stock}</span> <Button size="sm" variant="outline" className="ml-2 h-7 text-xs" onClick={()=> store.update('products','id',p.id,{stock: p.stock+1})}>+1</Button></td>
                <td className="px-4 py-3 mono text-xs">{p.barcode}</td>
                <td className="px-4 py-3 text-center"><Badge variant={p.status==='low'?'danger':'success'}>{p.status}</Badge></td>
                <td className="px-4 py-3 text-right"><div className="flex gap-1 justify-end"><button onClick={()=> store.remove('products','id',p.id)} className="p-1.5 hover:bg-red-50 text-danger rounded-lg"><Trash2 size={14}/></button></div></td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <div className="p-3 border-t flex justify-between text-xs text-muted"><span>Tenant-scoped unique (tenant_id, sku) • Composite FK defence</span><Link to="/app/products" className="text-teal font-semibold">Open full catalogue →</Link></div>
      </Card>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Batch / expiry — FEFO manage</CardTitle><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Quarantine applied', desc:'Expiring batches isolated from sale', variant:'warn'})}>Quarantine expiring</Button></CardHeader><CardContent className="space-y-2">
          {batches.map((b:any)=><div key={b.batch} className={`p-3 rounded-xl border flex items-center justify-between ${b.status==='critical'?'bg-red-50 border-red-200': b.status==='expiring'?'bg-amber-50 border-amber-200':'bg-white'}`}>
            <div><div className="font-mono font-bold text-navy text-sm">{b.batch} • {b.product}</div><div className="text-xs text-muted">{b.location} • {b.expiry} • {b.daysToExpiry}d left • Qty {b.qty}</div></div>
            <div className="flex gap-2"><Badge variant={b.status==='critical'?'danger': b.status==='expiring'?'warn':'success'}>{b.status}</Badge><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.update('batches','batch',b.batch,{status:'quarantined'})}>Quarantine</Button></div>
          </div>)}
          <div className="text-xs text-muted bg-soft border rounded-xl p-2.5">FEFO suggestion blocks sale after expiry rule • Quarantine → return / write-off approval → recall trace to invoices</div>
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Transfers — Manage</CardTitle><Link to="/app/inventory"><Badge variant="info">View ledger</Badge></Link></CardHeader><CardContent className="space-y-2">
          {transfers.slice(0,3).map((t:any)=><div key={t.id} className="p-3 rounded-xl border flex justify-between items-center">
            <div><div className="font-bold text-sm text-navy">{t.id} • {t.from} → {t.to}</div><div className="text-xs text-muted">{t.items} items • {t.created} • by {t.by}</div></div><Badge variant={t.status==='in_transit'?'info':'warn'}>{t.status.replace('_',' ')}</Badge>
          </div>)}
          <Button className="w-full" onClick={()=> store.add('transfers',{id:`ST-${Date.now().toString().slice(-4)}`, from:'Ikeja Mall', to:'Lekki Phase 1', items: 5, status:'pending_approval', eta:'2h', created: new Date().toLocaleString(), by:'You' })}><Plus size={14} className="mr-1"/> New transfer</Button>
          <Link to="/app/logistics"><Button variant="outline" className="w-full" size="sm">Dispatch via waybill →</Button></Link>
        </CardContent></Card>
      </div>

      <Modal open={showProduct} onClose={()=> setShowProduct(false)} title="New product — tenant-scoped SKU" footer={<><Button variant="outline" onClick={()=> setShowProduct(false)}>Cancel</Button><Button onClick={createProduct}>Create product</Button></>}>
        <div className="space-y-4">
          <div><Label>Product name</Label><Input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Peak Milk 400g" /></div>
          <div className="grid grid-cols-2 gap-3"><div><Label>Category</Label><Select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Beverages</option><option>Groceries</option><option>Dairy</option><option>Pharmacy</option><option>Bakery</option><option>Fashion</option></Select></div><div><Label>Barcode (EAN13)</Label><Input value={form.barcode} onChange={e=>setForm({...form,barcode:e.target.value})} placeholder="544900..." /></div></div>
          <div className="grid grid-cols-3 gap-3"><div><Label>Cost</Label><Input value={form.cost} onChange={e=>setForm({...form,cost:e.target.value})} placeholder="700" /></div><div><Label>Price</Label><Input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="950" /></div><div><Label>Opening stock</Label><Input value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} placeholder="20" /></div></div>
          <div className="text-xs text-muted bg-soft border rounded-xl p-3">Will create: product + variant (pcs) + price list • Composite unique (tenant_id, sku) • FIFO valuation • Generates audit event</div>
        </div>
      </Modal>
    </DashboardShell>
  )
}
