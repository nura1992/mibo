import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { CheckCircle2, Clock, Users, AlertTriangle, Plus, Edit2, X, ShieldCheck } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'

export default function ManagerDashboard() {
  const store = useStore()
  const [branch] = useState('Ikeja Mall • Till 01')
  const [showLeave, setShowLeave]=useState(false)
  const [leaveForm,setLeaveForm]=useState({ employee:'Seyi Akinwale', type:'Annual', from:'2026-12-30', to:'2027-01-05' })
  const employees = store.data.employees||[]
  const purchases = store.data.purchases||[]
  const pendingPOs = purchases.filter((p:any)=> p.status==='pending_approval')
  const returns = store.data.returns||[]
  return (
    <DashboardShell role="Manager" branch={branch} title="Branch Manager — Branch Operations" subtitle={`Manage operations for ${branch}: approve POs/discounts, handle shifts & attendance, process returns, and monitor stock alerts. Cross-branch owner data is hidden by scope.`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 border-l-4 border-l-navy"><div className="text-xs font-bold uppercase text-muted">Today sales • {branch}</div><div className="text-2xl font-black text-navy mt-1">₦542,000 <span className="text-sm font-normal text-teal">+8.2%</span></div><div className="text-xs text-muted">124 txns • Manage shift open/close below</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Pending approvals (you can decide)</div><div className="text-2xl font-black text-navy mt-1">{pendingPOs.length} POs + 2 discounts</div><div className="text-xs text-muted">Up to ₦500k / 20% — above escalates to Owner</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Staff on shift</div><div className="text-2xl font-black text-navy mt-1">{employees.filter((e:any)=> e.status==='active').length} / {employees.length}</div><div className="text-xs text-muted">Manage attendance → mark late/present</div></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-7"><CardHeader><CardTitle>Approvals within your limits — Manage</CardTitle><Badge variant="warn">{pendingPOs.length} pending</Badge></CardHeader><CardContent className="space-y-3">
          {pendingPOs.slice(0,4).map((p:any)=><div key={p.id} className="p-3 rounded-xl border bg-amber-50 flex items-center justify-between">
            <div><div className="text-sm font-bold text-navy">{p.id} • {p.supplier} • {formatCurrency(p.amount)}</div><div className="text-xs text-muted">{p.branch} • pending_approval • you are approver</div></div>
            <div className="flex gap-1"><Button size="sm" variant="outline" onClick={()=> {store.update('purchases','id',p.id,{status:'rejected'}); store.audit('purchase.reject', p.id, p.branch)}}>Reject</Button><Button size="sm" onClick={()=> {store.update('purchases','id',p.id,{status:'ordered'}); store.audit('purchase.approve', p.id, p.branch); store.pushToast({title:'Approved', desc:`${p.id} • ${formatCurrency(p.amount)}`, variant:'success'})}}>Approve</Button></div>
          </div>)}
          {pendingPOs.length===0 && <div className="text-sm text-muted text-center py-6">No pending approvals — queue clear ✓</div>}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-soft border rounded-xl"><div className="text-xs font-bold text-navy">Discount queue</div><div className="text-sm mt-1">18% • Bulk Mart • Cashier request</div><div className="flex gap-1 mt-2"><Button size="sm" variant="outline" className="flex-1" onClick={()=> store.pushToast({title:'Rejected', desc:'Discount 18% rejected', variant:'warn'})}>Reject</Button><Button size="sm" className="flex-1" onClick={()=> store.pushToast({title:'Approved', desc:'Discount 18% approved • audit logged', variant:'success'})}>Approve</Button></div></div>
            <div className="p-3 bg-soft border rounded-xl"><div className="text-xs font-bold text-navy">Leave request</div><div className="text-sm mt-1">Seyi Akinwale • Annual • Dec 30→Jan 5</div><div className="flex gap-1 mt-2"><Button size="sm" variant="outline" className="flex-1" onClick={()=> setShowLeave(true)}>Review</Button><Button size="sm" className="flex-1" onClick={()=> store.audit('leave.approve','Seyi Annual')}>Approve</Button></div></div>
          </div>
        </CardContent></Card>

        <Card className="col-span-12 xl:col-span-5"><CardHeader><CardTitle>Shifts & Attendance — Manage</CardTitle><Link to="/app/hr"><Badge variant="info">HR →</Badge></Link></CardHeader><CardContent className="space-y-2">
          {employees.slice(0,5).map((e:any)=><div key={e.id} className="flex items-center gap-3 p-2.5 rounded-xl border bg-soft/40">
            <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold">{e.avatar||e.name.slice(0,2)}</div>
            <div className="flex-1"><div className="text-sm font-semibold text-navy">{e.name}</div><div className="text-xs text-muted">{e.role} • {e.branch} • {e.shift||'Day'}</div></div>
            <select defaultValue={e.status} onChange={ev=> store.update('employees','id',e.id,{status: ev.target.value})} className="text-xs border rounded-lg px-2 py-1 bg-white"><option value="active">Present</option><option value="on_leave">On leave</option><option value="off">Off</option></select>
          </div>)}
          <Button variant="outline" size="sm" className="w-full" onClick={()=> store.pushToast({title:'Attendance synced', desc:'Fingerprint log uploaded • 12 present • 1 late', variant:'success'})}>Sync fingerprint log</Button>
        </CardContent></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Returns queue — Manage</CardTitle><Badge variant="info">{returns.length}</Badge></CardHeader><CardContent className="space-y-2">
          {returns.slice(0,3).map((r:any)=><div key={r.id} className="flex items-center justify-between p-3 rounded-xl border hover:bg-soft">
            <div><div className="text-sm font-bold text-navy">{r.id} • {r.product} • {r.reason}</div><div className="text-xs text-muted">{r.customer} • Qty {r.qty} • {formatCurrency(r.amount)} • {r.status}</div></div>
            <div className="flex gap-1"><Button size="sm" variant="outline" onClick={()=> store.update('returns','id',r.id,{status:'rejected'})}>Reject</Button><Button size="sm" onClick={()=> store.update('returns','id',r.id,{status:'approved'})}>Approve</Button></div>
          </div>)}
          <Link to="/app/returns"><Button variant="ghost" size="sm" className="w-full">Open returns console →</Button></Link>
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Stock alerts • {branch} — Create PO</CardTitle><Badge variant="danger">12</Badge></CardHeader><CardContent className="space-y-2">
          {[
            {sku:'PR-8821', name:'Peak Milk 400g', onHand:4, reorder:20},
            {sku:'BK-204', name:'Flour 50kg', onHand:2, reorder:10},
            {sku:'PH-331', name:'Amoxicillin 500mg', onHand:8, reorder:30},
          ].map(i=><div key={i.sku} className="flex items-center justify-between p-2.5 rounded-xl border bg-white">
            <div><div className="text-sm font-bold text-navy">{i.name}</div><div className="text-xs text-muted">{i.sku} • {i.onHand} left • reorder {i.reorder}</div></div>
            <Button size="sm" onClick={()=> { store.add('purchases',{id:`PO-${Date.now().toString().slice(-4)}`, supplier:'Auto-reorder', amount: i.reorder*1500, status:'pending_approval', branch, date: new Date().toISOString().slice(0,10)}); store.pushToast({title:'PO draft created', desc:`${i.name} • ${i.reorder} units`, variant:'success'})}}>Create PO</Button>
          </div>)}
        </CardContent></Card>
      </div>

      <Modal open={showLeave} onClose={()=> setShowLeave(false)} title="Leave approval — maker-checker" footer={<><Button variant="outline" onClick={()=> setShowLeave(false)}>Cancel</Button><Button onClick={()=>{ store.audit('leave.approve','Annual • Seyi'); setShowLeave(false); store.pushToast({title:'Leave approved', variant:'success'})}}>Approve leave</Button></>}>
        <div className="space-y-3"><div className="grid grid-cols-2 gap-3"><div><Label>Employee</Label><Input value={leaveForm.employee} onChange={e=> setLeaveForm({...leaveForm, employee:e.target.value})} /></div><div><Label>Type</Label><Select value={leaveForm.type} onChange={e=> setLeaveForm({...leaveForm, type:e.target.value})}><option>Annual</option><option>Sick</option><option>Casual</option></Select></div></div><div className="grid grid-cols-2 gap-3"><div><Label>From</Label><Input type="date" value={leaveForm.from} onChange={e=> setLeaveForm({...leaveForm, from:e.target.value})} /></div><div><Label>To</Label><Input type="date" value={leaveForm.to} onChange={e=> setLeaveForm({...leaveForm, to:e.target.value})} /></div></div><div className="text-xs bg-amber-50 border border-amber-200 rounded-xl p-3">Coverage check: Seyi is Baker Lead • Bakery early shift will be short • Auto-assign backup?</div></div>
      </Modal>
    </DashboardShell>
  )
}
