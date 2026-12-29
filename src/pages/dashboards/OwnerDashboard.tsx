import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts } from '../../data/mock'
import { formatCurrency } from '../../lib/utils'
import { ArrowUpRight, TrendingUp, Users, Boxes, Wallet, AlertTriangle, CheckCircle2, MoreHorizontal, Building2 } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, ChartSkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function OwnerDashboard() {
  const { branch, role } = useRole()
  const dash = useAsync(()=> simulateFetch({ kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts }, { delay: 480 }), [])
  if (dash.isLoading) return <div className="space-y-5"><KPISkeleton/><ChartSkeleton/><TableSkeleton/></div>
  if (dash.isError) return <ErrorState title="Owner dashboard failed" desc={dash.error!} retry={dash.reload} correlationId={dash.correlationId} />
  const d = dash.data!
  return (
    <DashboardShell role={role} branch={branch} title="Business Owner — Consolidated Oversight" subtitle="One place for gross/net/margin, cash, receivables/payables, inventory, branch comparison, approvals, risks, staff access and business settings. Every number links to its filtered detail view.">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {d.kpis.map((k:any)=>(
          <Link key={k.label} to={k.label.includes('Receivables')?'/app/crm': k.label.includes('Inventory')?'/app/inventory':'/app/analytics'}>
            <Card className="hover:shadow-card-hover transition"><CardHeader><CardTitle>{k.label}</CardTitle><span className={`text-xs font-bold ${k.trend==='up'?'text-teal':'text-danger'}`}>{k.change}</span></CardHeader><CardContent><div className="text-[22px] font-black text-navy">{k.suffix? `${k.value}${k.suffix}`: formatCurrency(k.value as number)}</div><div className="text-xs text-muted mt-1">{k.sub}</div></CardContent></Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-8"><CardHeader><CardTitle>Sales & Margin Trend • Last 7 days</CardTitle><Link to="/app/analytics"><Badge variant="info">Branch: All → analytics</Badge></Link></CardHeader>
          <CardContent><div className="h-[280px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={d.salesTrend}><defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10243A" stopOpacity={0.14}/><stop offset="95%" stopColor="#10243A" stopOpacity={0}/></linearGradient><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.20}/><stop offset="95%" stopColor="#0F9D8A" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=>`₦${(v/1000)}k`}/><Tooltip formatter={(v:any)=>formatCurrency(v as number)} contentStyle={{borderRadius:12}}/><Area dataKey="sales" stroke="#10243A" strokeWidth={2.5} fill="url(#s1)"/><Area dataKey="margin" stroke="#0F9D8A" strokeWidth={2.5} fill="url(#m1)"/></AreaChart></ResponsiveContainer></div>
          <div className="mt-3 flex gap-6 text-xs"><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-navy"/> Gross sales</span><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-teal"/> Gross margin</span><Link to="/app/analytics" className="ml-auto text-teal font-semibold hover:underline">Drill into transactions →</Link></div></CardContent>
        </Card>
        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Risk & Actionable Alerts</CardTitle><Link to="/app/audit"><Badge variant="danger">4 urgent →</Badge></Link></CardHeader><CardContent className="space-y-3">{d.alerts.map((a:any)=>(
          <Link key={a.title} to={a.title.includes('expiring')?'/app/inventory': a.title.includes('receivables')?'/app/crm':'/app/procurement'} className="flex gap-3 p-3 rounded-xl border bg-soft/50 hover:bg-white transition"><div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${a.priority==='high'?'bg-red-50 text-danger':'bg-amber-50 text-amber'}`}><AlertTriangle size={16}/></div><div className="flex-1 min-w-0"><div className="text-sm font-semibold text-navy leading-none">{a.title}</div><div className="text-xs text-muted mt-1">{a.desc}</div></div><ArrowUpRight size={14} className="text-muted mt-1"/></Link>
        ))}<Link to="/app/finance"><Button variant="ghost" className="w-full">View all in Finance →</Button></Link></CardContent></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-5"><CardHeader><CardTitle>Branch Comparison</CardTitle><span className="text-xs text-muted flex items-center gap-1"><TrendingUp size={12}/> Today vs yesterday</span></CardHeader><CardContent>
          <div className="h-[200px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={d.branchPerformance} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="branch" type="category" axisLine={false} tickLine={false} width={110} tick={{fontSize:12, fill:'#17212B', fontWeight:600}}/><Tooltip formatter={(v:any)=>formatCurrency(v)}/><Bar dataKey="sales" fill="#10243A" radius={[0,8,8,0]} barSize={18}/></BarChart></ResponsiveContainer></div>
          <div className="mt-2 divide-y">{d.branchPerformance.map((b:any)=><Link key={b.branch} to={`/app/branches?filter=${b.branch}`} className="flex items-center justify-between py-2.5 text-sm hover:bg-soft px-2 rounded-lg"><span className="font-medium text-navy flex items-center gap-2"><Building2 size={12}/> {b.branch}</span><span className="font-bold">{formatCurrency(b.sales)} <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${b.growth>0?'bg-[#E6F7F4] text-teal':'bg-red-50 text-danger'}`}>{b.growth>0?'+':''}{b.growth}%</span></span></Link>)}</div>
        </CardContent></Card>

        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Recent Activity (all branches)</CardTitle><Link to="/app/finance" className="text-xs font-semibold text-teal hover:underline">View all →</Link></CardHeader><CardContent className="space-y-2">{d.recentSales.map((s:any)=><Link key={s.id} to={s.status==='paid'?'/app/finance':'/app/crm'} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-soft transition"><div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{s.customer.slice(0,2).toUpperCase()}</div><div className="flex-1 min-w-0"><div className="text-sm font-semibold text-navy leading-none">{s.id} • {s.customer}</div><div className="text-xs text-muted">{s.branch} • {s.cashier} • {s.time}</div></div><div className="text-right"><div className="text-sm font-bold text-navy">{formatCurrency(s.amount)}</div><Badge variant={s.status==='paid'?'success':'warn'} className="text-[10px] py-0.5">{s.status}</Badge></div></Link>)}</CardContent></Card>

        <Card className="col-span-12 xl:col-span-3"><CardHeader><CardTitle>Low Stock • Approvals</CardTitle><Link to="/app/inventory"><Badge variant="warn">12 →</Badge></Link></CardHeader><CardContent className="space-y-3">{d.lowStock.map((i:any)=><Link key={i.sku} to="/app/inventory" className="flex items-center gap-3 hover:bg-soft p-1.5 rounded-xl"><div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center">{i.image}</div><div className="flex-1 min-w-0"><div className="text-sm font-medium text-navy truncate">{i.name}</div><div className="text-xs text-muted">{i.branch} • {i.sku}</div></div><div className="text-right"><div className="text-sm font-bold text-danger">{i.onHand} left</div><div className="text-xs text-muted">reorder {i.reorder}</div></div></Link>)}
          <div className="pt-3 mt-3 border-t flex items-center justify-between text-xs"><span className="font-semibold tracking-wide uppercase text-muted">Approvals queue</span><span className="bg-navy text-white px-2 py-1 rounded-full font-bold">3 pending</span></div>
          <Link to="/app/procurement" className="p-2.5 rounded-xl border bg-amber-50 flex items-center justify-between text-sm hover:shadow-sm"><span>PO-3021 • ₦450k</span><CheckCircle2 size={16} className="text-amber"/></Link>
        </CardContent></Card>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-navy text-white rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><Users size={18}/></div><div><div className="text-sm opacity-80">Active customers</div><div className="text-xl font-black">1,342</div></div></div>
        <Link to="/app/inventory" className="bg-white border rounded-2xl p-5 flex items-center gap-4 hover:shadow"><div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center text-teal"><Boxes size={18}/></div><div><div className="text-sm text-muted">Pending transfers</div><div className="text-xl font-black text-navy">7</div></div></Link>
        <Link to="/app/crm" className="bg-white border rounded-2xl p-5 flex items-center gap-4 hover:shadow"><div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber"><Wallet size={18}/></div><div><div className="text-sm text-muted">Overdue debt</div><div className="text-xl font-black text-navy">₦1.2M</div></div></Link>
        <div className="bg-teal text-white rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><TrendingUp size={18}/></div><div><div className="text-sm opacity-90">Today profit</div><div className="text-xl font-black">₦236k</div></div></div>
      </div>
    </DashboardShell>
  )
}
