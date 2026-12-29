import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Select, Label } from '../../components/ui'
import { Modal, Drawer } from '../../components/ui-extended'
import { salesTrend, branchPerformance, lowStock, recentSales, alerts } from '../../data/mock'
import { formatCurrency } from '../../lib/utils'
import { ArrowUpRight, TrendingUp, Users, Boxes, Wallet, AlertTriangle, CheckCircle2, Building2, Plus, Edit2, Trash2, ShieldCheck } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { KPISkeleton, ChartSkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'
import { useStore } from '../../lib/store'

export default function OwnerDashboard() {
  const { branch, role } = useRole()
  const store = useStore()
  const dash = useAsync(()=> simulateFetch({ kpis: store.data.kpis||[
    { label: 'Gross Sales (Today)', value: 1247500, change: '+12.4%', trend: 'up', sub: 'vs yesterday • 342 txns' },
    { label: 'Net Margin', value: 18.2, suffix: '%', change: '+1.1pp', trend: 'up', sub: 'Gross profit ₦ 892,400' },
    { label: 'Receivables', value: 3420000, change: '-3.2%', trend: 'down', sub: '42 overdue • ₦ 1.2M >30d' },
    { label: 'Inventory Value', value: 8475000, change: '+2.8%', trend: 'up', sub: '1,248 SKUs • 12 low stock' },
  ], salesTrend, branchPerformance, lowStock, recentSales, alerts }, { delay: 480 }), [store.data])
  const [showBranchModal, setShowBranchModal]=useState(false)
  const [branchForm,setBranchForm]=useState({ name:'', code:'', manager:'', address:'' })
  const [editId,setEditId]=useState<string|null>(null)
  const [approvalAction,setApprovalAction]=useState<string|null>(null)

  if (dash.isLoading) return <div className="space-y-5"><KPISkeleton/><ChartSkeleton/><TableSkeleton/></div>
  if (dash.isError) return <ErrorState title="Owner dashboard failed" desc={dash.error!} retry={dash.reload} correlationId={dash.correlationId} />
  const d = dash.data!
  const branches = store.data.branches||[]

  const createBranch=()=>{
    if(!branchForm.name || !branchForm.code) return store.pushToast({title:'Missing fields', desc:'Name and code required', variant:'warn'})
    if(editId){
      store.update('branches','id',editId, { name: branchForm.name, code: branchForm.code.toUpperCase(), manager: branchForm.manager, address: branchForm.address })
      setEditId(null)
    } else {
      store.add('branches', { id: `BR-${Math.floor(Math.random()*900)+100}`, name: branchForm.name, code: branchForm.code.toUpperCase(), manager: branchForm.manager||'TBD', staff: 0, tills:1, warehouse:`WH-${branchForm.code.toUpperCase()}`, address: branchForm.address, status:'active', salesToday: 0 })
    }
    setBranchForm({name:'',code:'',manager:'',address:''}); setShowBranchModal(false)
  }

  return (
    <DashboardShell role={role} branch={branch} title="Business Owner — Consolidated Oversight" subtitle="Manage branches, staff access, approvals, risks and business settings. Every number links to its filtered detail view and every action is audit-logged.">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {d.kpis.map((k:any)=>(
          <Link key={k.label} to={k.label.includes('Receivables')?'/app/crm': k.label.includes('Inventory')?'/app/inventory':'/app/analytics'}>
            <Card className="hover:shadow-card-hover transition"><CardHeader><CardTitle>{k.label}</CardTitle><span className={`text-xs font-bold ${k.trend==='up'?'text-teal':'text-danger'}`}>{k.change}</span></CardHeader><CardContent><div className="text-[22px] font-black text-navy">{k.suffix? `${k.value}${k.suffix}`: formatCurrency(k.value as number)}</div><div className="text-xs text-muted mt-1">{k.sub}</div></CardContent></Card>
          </Link>
        ))}
      </div>

      {/* Manage branches — core owner feature */}
      <Card className="p-0 overflow-hidden">
        <div className="p-5 flex items-center justify-between border-b bg-soft/30">
          <div><div className="font-black text-navy flex items-center gap-2"><Building2 size={16}/> Branches — Manage hierarchy Tenant → Brand → Branch → Warehouse → Till</div><div className="text-xs text-muted mt-1">{branches.length} branches • Consolidated sales {formatCurrency(branches.reduce((s:any,b:any)=> s+(b.salesToday||0),0))} today • Click to edit • Tenant-scoped RLS</div></div>
          <Button size="sm" onClick={()=> setShowBranchModal(true)}><Plus size={14} className="mr-1"/> New branch</Button>
        </div>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-left">Manager</th><th className="px-4 py-3 text-center">Staff / Tills</th><th className="px-4 py-3 text-right">Today sales</th><th className="px-4 py-3 text-center">Status</th><th className="px-4 py-3"></th></tr></thead>
            <tbody className="divide-y">
              {branches.map((b:any)=><tr key={b.id} className="hover:bg-soft/40">
                <td className="px-4 py-3"><div className="font-bold text-navy">{b.name} <span className="text-muted font-mono text-xs">• {b.code}</span></div><div className="text-xs text-muted">{b.address} • WH {b.warehouse}</div></td>
                <td className="px-4 py-3 text-xs">{b.manager}</td>
                <td className="px-4 py-3 text-center text-xs">{b.staff} • {b.tills} tills</td>
                <td className="px-4 py-3 text-right font-black">{formatCurrency(b.salesToday||0)}</td>
                <td className="px-4 py-3 text-center"><Badge variant={b.status==='active'?'success':'warn'}>{b.status}</Badge></td>
                <td className="px-4 py-3 text-right"><div className="flex gap-1 justify-end"><button onClick={()=>{ setEditId(b.id); setBranchForm({name:b.name, code:b.code, manager:b.manager, address:b.address}); setShowBranchModal(true)}} className="p-1.5 hover:bg-soft rounded-lg"><Edit2 size={14}/></button><button onClick={()=> store.remove('branches','id',b.id)} className="p-1.5 hover:bg-red-50 text-danger rounded-lg"><Trash2 size={14}/></button></div></td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <div className="p-3 border-t bg-soft/20 text-xs text-muted flex justify-between"><span>Branch create → warehouse + tills auto-provisioned • Cross-tenant IDOR tests run on every save</span><Link to="/app/branches" className="text-teal font-semibold hover:underline">Open full branch console →</Link></div>
      </Card>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-8"><CardHeader><CardTitle>Sales & Margin Trend • Last 7 days</CardTitle><Link to="/app/analytics"><Badge variant="info">Branch: All → analytics</Badge></Link></CardHeader>
          <CardContent><div className="h-[280px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={d.salesTrend}><defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10243A" stopOpacity={0.14}/><stop offset="95%" stopColor="#10243A" stopOpacity={0}/></linearGradient><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.20}/><stop offset="95%" stopColor="#0F9D8A" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=>`₦${(v/1000)}k`}/><Tooltip formatter={(v:any)=>formatCurrency(v as number)} contentStyle={{borderRadius:12}}/><Area dataKey="sales" stroke="#10243A" strokeWidth={2.5} fill="url(#s1)"/><Area dataKey="margin" stroke="#0F9D8A" strokeWidth={2.5} fill="url(#m1)"/></AreaChart></ResponsiveContainer></div>
          <div className="mt-3 flex gap-6 text-xs"><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-navy"/> Gross sales</span><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-teal"/> Gross margin</span><Link to="/app/analytics" className="ml-auto text-teal font-semibold hover:underline">Drill into transactions →</Link></div></CardContent>
        </Card>
        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Approvals queue — Manage</CardTitle><Badge variant="danger">{store.data.purchases?.filter((p:any)=>p.status==='pending_approval').length||1} pending</Badge></CardHeader><CardContent className="space-y-3">
          {(store.data.purchases||d.alerts?.map((a:any)=>({id:a.title, supplier: a.title, amount:450000, status:'pending_approval'}))||[]).filter((p:any)=>p.status==='pending_approval').slice(0,3).map((p:any)=>(
            <div key={p.id} className="p-3 rounded-xl border bg-amber-50 flex items-center justify-between">
              <div><div className="text-sm font-bold text-navy">{p.id} • {p.supplier||p.title}</div><div className="text-xs text-muted">{p.branch||'Bulk Mart'} • {formatCurrency(p.amount||450000)}</div></div>
              <div className="flex gap-1"><Button size="sm" variant="outline" onClick={()=> store.approve('purchases','id',p.id,'rejected')}>Reject</Button><Button size="sm" onClick={()=> { store.approve('purchases','id',p.id,'ordered'); store.audit('purchase.approve', p.id, p.branch)}}>Approve</Button></div>
            </div>
          ))}
          <div className="p-3 bg-soft border rounded-xl text-xs text-muted">Maker-checker: preparer ≠ approver. Self-approval blocked over ₦500k. All emits audit event.</div>
          <Link to="/app/procurement"><Button variant="ghost" className="w-full">View all in Procurement →</Button></Link>
        </CardContent></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-5"><CardHeader><CardTitle>Branch Comparison — Manage</CardTitle><span className="text-xs text-muted flex items-center gap-1"><TrendingUp size={12}/> Today vs yesterday</span></CardHeader><CardContent>
          <div className="h-[200px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={d.branchPerformance} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="branch" type="category" axisLine={false} tickLine={false} width={110} tick={{fontSize:12, fill:'#17212B', fontWeight:600}}/><Tooltip formatter={(v:any)=>formatCurrency(v)}/><Bar dataKey="sales" fill="#10243A" radius={[0,8,8,0]} barSize={18}/></BarChart></ResponsiveContainer></div>
          <div className="mt-2 divide-y">{d.branchPerformance.map((b:any)=><div key={b.branch} className="flex items-center justify-between py-2.5 text-sm"><span className="font-medium text-navy flex items-center gap-2"><Building2 size={12}/> {b.branch}</span><span className="font-bold">{formatCurrency(b.sales)} <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${b.growth>0?'bg-[#E6F7F4] text-teal':'bg-red-50 text-danger'}`}>{b.growth>0?'+':''}{b.growth}%</span></span></div>)}</div>
        </CardContent></Card>

        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Recent Activity — All branches</CardTitle><Link to="/app/audit" className="text-xs font-semibold text-teal hover:underline">Audit →</Link></CardHeader><CardContent className="space-y-2">{store.data.recentSales?.slice(0,4).map((s:any)=><div key={s.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-soft transition"><div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{s.customer.slice(0,2).toUpperCase()}</div><div className="flex-1 min-w-0"><div className="text-sm font-semibold text-navy leading-none">{s.id} • {s.customer}</div><div className="text-xs text-muted">{s.branch} • {s.cashier} • {s.time}</div></div><div className="text-right"><div className="text-sm font-bold text-navy">{formatCurrency(s.amount)}</div><Badge variant={s.status==='paid'?'success':'warn'} className="text-[10px] py-0.5">{s.status}</Badge></div></div>)}</CardContent></Card>

        <Card className="col-span-12 xl:col-span-3"><CardHeader><CardTitle>Low Stock • Create PO</CardTitle><Badge variant="warn">12 →</Badge></CardHeader><CardContent className="space-y-2">{d.lowStock.map((i:any)=><div key={i.sku} className="flex items-center gap-2 p-2 rounded-xl border hover:bg-soft"><span>{i.image}</span><span className="flex-1 text-sm font-medium text-navy truncate">{i.name}</span><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> { store.add('purchases',{id:`PO-${Date.now().toString().slice(-5)}`, supplier:'Auto • Reorder', amount: i.reorder*2500, status:'pending_approval', branch:i.branch, date: new Date().toISOString().slice(0,10)}); store.pushToast({title:'PO created', desc:`Reorder ${i.name} • ${i.reorder} units`, variant:'success'})}}>Reorder</Button></div>)}
          <div className="p-2 bg-soft rounded-xl text-xs text-muted">One click creates draft PO → approval matrix → supplier RFQ</div>
        </CardContent></Card>
      </div>

      <Modal open={showBranchModal} onClose={()=>{setShowBranchModal(false); setEditId(null)}} title={editId? 'Edit branch':'New branch — tenant-scoped'} footer={<><Button variant="outline" onClick={()=> setShowBranchModal(false)}>Cancel</Button><Button onClick={createBranch}>{editId? 'Save':'Create branch'}</Button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3"><div><Label>Branch name</Label><Input value={branchForm.name} onChange={e=>setBranchForm({...branchForm, name:e.target.value})} placeholder="e.g. Ikeja Annex" /></div><div><Label>Code (unique per tenant)</Label><Input value={branchForm.code} onChange={e=>setBranchForm({...branchForm, code:e.target.value})} placeholder="IKX" /></div></div>
          <div><Label>Manager</Label><Input value={branchForm.manager} onChange={e=>setBranchForm({...branchForm, manager:e.target.value})} placeholder="Chidi Nwosu" /></div>
          <div><Label>Address</Label><Input value={branchForm.address} onChange={e=>setBranchForm({...branchForm, address:e.target.value})} placeholder="Allen Ave, Ikeja" /></div>
          <div className="text-xs text-muted bg-soft border rounded-xl p-3">Tenant_id + code composite unique • Triggers warehouse + till provisioning • Emits audit • RLS enforced</div>
        </div>
      </Modal>
    </DashboardShell>
  )
}
