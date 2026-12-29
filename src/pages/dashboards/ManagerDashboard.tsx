import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { salesTrend, branchPerformance, lowStock, recentSales, alerts, employees } from '../../data/mock'
import { formatCurrency } from '../../lib/utils'
import { AlertTriangle, ClipboardCheck, Clock, Users, Boxes, ArrowUpRight, CheckCircle2, Truck } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, ChartSkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function ManagerDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({ salesTrend, branchPerformance, lowStock, recentSales, alerts, employees }, { delay: 460 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><ChartSkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Manager dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  const branchOnly = data.branchPerformance.filter((b:any)=> b.branch.includes(branch.split('•')[0].trim()) || true).slice(0,3)
  return (
    <DashboardShell role="Manager" branch={branch} title="Branch Manager — Branch Operations" subtitle={`Operations for ${branch}: branch sales, stock alerts, staff shifts, approvals within your delegated limits, returns and operational reports. Cross-branch owner data is hidden by scope.`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 border-l-4 border-l-navy"><div className="text-xs font-bold uppercase tracking-wide text-muted">Today sales • {branch}</div><div className="text-2xl font-black text-navy mt-1">₦542,000 <span className="text-sm font-normal text-teal">+8.2%</span></div><div className="text-xs text-muted mt-1">124 txns • Avg ₦4,371 • Cashier on duty: Tola A.</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase tracking-wide text-muted">Stock alerts</div><div className="text-2xl font-black text-navy mt-1">12 low <span className="text-sm font-normal text-danger">3 critical</span></div><div className="text-xs text-muted">Peak Milk 4 left • Flour 2 left</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase tracking-wide text-muted">Staff on shift</div><div className="text-2xl font-black text-navy mt-1">4 / 6</div><div className="text-xs text-muted">Tola, Emeka, Seyi on shift • 2 off</div></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-8"><CardHeader><CardTitle>Branch sales trend — {branch}</CardTitle><Link to="/app/analytics"><Badge variant="info">See analytics →</Badge></Link></CardHeader><CardContent><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data.salesTrend}><defs><linearGradient id="man1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10243A" stopOpacity={0.15}/><stop offset="95%" stopColor="#10243A" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=>`₦${(v/1000)}k`}/><Tooltip formatter={(v:any)=>formatCurrency(v as number)}/><Area dataKey="sales" stroke="#10243A" strokeWidth={2.5} fill="url(#man1)"/></AreaChart></ResponsiveContainer></div></CardContent></Card>
        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Approvals within limits</CardTitle><Badge variant="warn">3 pending</Badge></CardHeader><CardContent className="space-y-3">
          <Link to="/app/procurement" className="p-3 rounded-xl border bg-amber-50 flex items-center justify-between hover:shadow-sm"><span className="text-sm font-semibold">PO-3021 • ₦450k • Bakery</span><CheckCircle2 size={16} className="text-amber"/></Link>
          <Link to="/app/crm" className="p-3 rounded-xl border flex items-center justify-between"><span className="text-sm">Discount 18% • Bulk Mart</span><span className="text-xs bg-navy text-white px-2 py-1 rounded-full">Approve</span></Link>
          <Link to="/app/returns" className="p-3 rounded-xl border flex items-center justify-between"><span className="text-sm">Return #R-112 • inspect</span><span className="text-xs bg-soft border px-2 py-1 rounded-full">Review</span></Link>
          <div className="text-xs text-muted bg-soft rounded-xl p-2.5">You can approve up to ₦500k purchase orders and 20% discounts. Above that → escalates to Owner.</div>
        </CardContent></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-5"><CardHeader><CardTitle>Staff shifts today</CardTitle><Link to="/app/hr" className="text-xs text-teal font-semibold hover:underline">Manage shifts →</Link></CardHeader><CardContent className="space-y-2">{data.employees.map((e:any)=><div key={e.id} className="flex items-center gap-3 p-2.5 rounded-xl border bg-soft/40"><div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold">{e.avatar}</div><div className="flex-1"><div className="text-sm font-semibold text-navy">{e.name}</div><div className="text-xs text-muted">{e.role} • {e.branch}</div></div><Badge variant={e.status==='on_shift'?'success':'default'}>{e.status==='on_shift'?'On shift':'Off'}</Badge></div>)}</CardContent></Card>
        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Returns queue</CardTitle><Badge variant="info">5</Badge></CardHeader><CardContent className="space-y-2">{[{id:'R-112', item:'Coca-Cola 50cl x6', reason:'damaged'},{id:'R-111', item:'Peak Milk 400g', reason:'expiry'}].map(r=><Link key={r.id} to="/app/returns" className="flex items-center justify-between p-2.5 rounded-xl border hover:bg-soft"><span className="text-sm font-medium">{r.id} • {r.item}</span><span className="text-xs text-muted">{r.reason}</span></Link>)}</CardContent></Card>
        <Card className="col-span-12 xl:col-span-3"><CardHeader><CardTitle>Stock alerts • {branch}</CardTitle><Link to="/app/inventory"><Badge variant="danger">12 →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.lowStock.slice(0,3).map((i:any)=><Link key={i.sku} to="/app/inventory" className="flex items-center gap-2 p-2 rounded-xl hover:bg-soft"><span>{i.image}</span><span className="flex-1 text-sm font-medium text-navy truncate">{i.name}</span><span className="text-xs font-bold text-danger">{i.onHand}</span></Link>)}<Link to="/app/inventory"><Button variant="ghost" size="sm" className="w-full">FEFO expiry watch →</Button></Link></CardContent></Card>
      </div>
    </DashboardShell>
  )
}
