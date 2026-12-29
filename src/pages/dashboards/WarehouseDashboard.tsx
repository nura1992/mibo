import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { Truck, Boxes, ClipboardCheck, AlertTriangle, Plus, Package } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'

export default function WarehouseDashboard() {
  const store = useStore()
  const [showTransfer,setShowTransfer]=useState(false)
  const [showWaybill,setShowWaybill]=useState(false)
  const [transferForm,setTransferForm]=useState({from:'Ikeja Mall', to:'Lekki Phase 1', items:'5'})
  const [waybillForm,setWaybillForm]=useState({from:'Ikeja Mall', to:'Ibadan', customer:'Bulk Mart Ibadan', items:'12'})
  const waybills = store.data.waybills||[]
  const transfers = store.data.transfers||[]
  return (
    <DashboardShell role="Warehouse Mgr" branch="Ikeja Mall • Till 01" title="Warehouse — Goods Receipt to Dispatch" subtitle="Manage receipt, put-away, picking, transfers, dispatch and waybills. No self-approval of high-value disposals when segregation-of-duties forbids it.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-l-4 border-l-navy"><div className="text-xs font-bold uppercase text-muted">GRNs pending QA</div><div className="text-2xl font-black text-navy mt-1">3</div><div className="text-xs text-muted">PO-3020 • 42 SKUs • batch capture</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Put-away</div><div className="text-2xl font-black text-navy mt-1">6 bins</div><div className="text-xs text-muted">Aisle B • Cold room • manage</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">In-transit</div><div className="text-2xl font-black text-navy mt-1">{transfers.filter((t:any)=> t.status==='in_transit').length} transfers</div><div className="text-xs text-muted">Custody tracked</div></Card>
        <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70">Discrepancy</div><div className="text-lg font-bold mt-1">1 discrepancy — needs count</div></Card>
      </div>

      <div className="flex gap-2"><Button onClick={()=> setShowTransfer(true)}><Plus size={14} className="mr-1"/> New transfer</Button><Button variant="outline" onClick={()=> setShowWaybill(true)}><Truck size={14} className="mr-1"/> Create waybill</Button><Link to="/app/inventory"><Button variant="outline">Ledger →</Button></Link></div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Transfers — Manage receipt</CardTitle><Badge variant="warn">{transfers.length} • custody</Badge></CardHeader><CardContent className="space-y-2">
          {transfers.map((t:any)=><div key={t.id} className="p-3 rounded-xl border flex items-center justify-between bg-white">
            <div><div className="font-bold text-sm text-navy">{t.id} • {t.from} → {t.to} • {t.items} items</div><div className="text-xs text-muted">{t.created} • by {t.by} • ETA {t.eta}</div></div>
            <div className="flex gap-1 items-center"><Badge variant={t.status==='in_transit'?'info': t.status==='received'?'success':'warn'}>{t.status.replace('_',' ')}</Badge>
              {t.status!=='received' && <Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.update('transfers','id',t.id,{status:'received'})}>Mark received</Button>}
            </div>
          </div>)}
          <div className="text-xs bg-soft border rounded-xl p-3">Source dispatch → reservation → in-transit → destination counts → discrepancy workflow → ledger posted at receipt</div>
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Waybills — Dispatch manage</CardTitle><Link to="/app/logistics"><Badge variant="info">Logistics →</Badge></Link></CardHeader><CardContent className="space-y-2">
          {waybills.slice(0,4).map((w:any)=><div key={w.id} className="p-3 rounded-xl border flex justify-between">
            <div><div className="font-bold text-sm text-navy">{w.id} • {w.from} → {w.to}</div><div className="text-xs text-muted">{w.customer} • {w.driver} • {w.items} items • {formatCurrency(w.value||0)}</div><div className="mt-1 h-1.5 bg-soft rounded-full overflow-hidden"><div className="h-full bg-teal" style={{width:`${w.progress||0}%`}}/></div></div>
            <Badge variant={w.status==='delivered'?'success': w.status==='in_transit'?'info':'warn'}>{w.status.replace('_',' ')}</Badge>
          </div>)}
          <Button variant="outline" size="sm" className="w-full" onClick={()=> setShowWaybill(true)}>New dispatch</Button>
        </CardContent></Card>
      </div>

      <Card className="p-4 bg-amber-50 border-amber-200"><div className="text-xs font-bold uppercase text-amber flex items-center gap-2"><AlertTriangle size={14}/> Segregation</div><div className="text-xs text-amber-800 mt-2">High-value adjustments & disposals require separate approver • Put-away scanned via device • Negative-stock policy per product/branch</div></Card>

      <Modal open={showTransfer} onClose={()=> setShowTransfer(false)} title="New stock transfer" footer={<><Button variant="outline" onClick={()=> setShowTransfer(false)}>Cancel</Button><Button onClick={()=>{ store.add('transfers',{id:`ST-${Date.now().toString().slice(-4)}`, from: transferForm.from, to: transferForm.to, items: Number(transferForm.items), status:'pending_approval', eta:'2h', created: new Date().toLocaleString(), by:'You'}); setShowTransfer(false)}}>Create transfer</Button></>}>
        <div className="space-y-3"><div className="grid grid-cols-2 gap-3"><div><Label>From</Label><Select value={transferForm.from} onChange={e=> setTransferForm({...transferForm, from:e.target.value})}><option>Ikeja Mall</option><option>Yaba Outlet</option><option>Bakery Central</option></Select></div><div><Label>To</Label><Select value={transferForm.to} onChange={e=> setTransferForm({...transferForm, to:e.target.value})}><option>Lekki Phase 1</option><option>Ikorodu</option><option>Yaba Outlet</option></Select></div></div><div><Label>Items count</Label><Input value={transferForm.items} onChange={e=> setTransferForm({...transferForm, items:e.target.value})} /></div></div>
      </Modal>
      <Modal open={showWaybill} onClose={()=> setShowWaybill(false)} title="Create waybill — custody" footer={<><Button variant="outline" onClick={()=> setShowWaybill(false)}>Cancel</Button><Button onClick={()=>{ store.add('waybills',{id:`WB-${Date.now().toString().slice(-4)}`, order:`SO-${Date.now().toString().slice(-4)}`, from: waybillForm.from, to: waybillForm.to, customer: waybillForm.customer, driver:'Musa Ibrahim', vehicle:'Van', items: Number(waybillForm.items), value: Number(waybillForm.items)*12000, status:'pending_dispatch', progress:0, eta:'Today 4pm'}); setShowWaybill(false)}}>Create waybill</Button></>}>
        <div className="space-y-3"><div className="grid grid-cols-2 gap-3"><div><Label>From</Label><Input value={waybillForm.from} onChange={e=> setWaybillForm({...waybillForm, from:e.target.value})} /></div><div><Label>To</Label><Input value={waybillForm.to} onChange={e=> setWaybillForm({...waybillForm, to:e.target.value})} /></div></div><div><Label>Customer</Label><Input value={waybillForm.customer} onChange={e=> setWaybillForm({...waybillForm, customer:e.target.value})} /></div><div><Label>Items</Label><Input value={waybillForm.items} onChange={e=> setWaybillForm({...waybillForm, items:e.target.value})} /></div></div>
      </Modal>
    </DashboardShell>
  )
}
