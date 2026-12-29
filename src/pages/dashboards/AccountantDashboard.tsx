import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { formatCurrency } from '../../lib/utils'
import { ArrowDownRight, ArrowUpRight, AlertTriangle, Banknote, FileText, Scale, ShieldCheck, TrendingUp } from 'lucide-react'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, ChartSkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function AccountantDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({
    kpis: [{label:'Receivables', value:3420000, change:'+4.1%', trend:'up', sub:'42 overdue • ₦1.2M >30d'}, {label:'Payables', value:1890000, change:'-2.1%', trend:'down', sub:'18 due this week'}, {label:'Cash position', value:5230000, change:'+3.2%', trend:'up', sub:'Vault + till float + bank'}, {label:'Unreconciled', value:4, suffix:'', change:'2 new', trend:'up', sub:'Bank + provider exceptions'}],
    trend: [{name:'Mon', rec: 420000},{name:'Tue', rec: 380000},{name:'Wed', rec: 510000},{name:'Thu', rec: 460000},{name:'Fri', rec: 620000},{name:'Sat', rec: 590000},{name:'Sun', rec: 540000}],
    invoices: [{id:'INV-88421', customer:'Bulk Mart Ltd', amount:312000, status:'overdue', due:'Due today'},{id:'INV-88419', customer:'PharmCare', amount:87500, status:'due', due:'Due in 3d'},{id:'INV-88407', customer:'Ade Balogun', amount:12000, status:'paid', due:'Paid'}]
  }, { delay: 480 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><ChartSkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Accountant dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  return (
    <DashboardShell role="Accountant" branch={branch} title="Accountant — Invoices, Reconciliation & Journals" subtitle="Receivables/payables, expenses, wallet ledger, cashbook, bank reconciliation, journals and period close. No ability to silently rewrite posted transactions — every edit is a reversal with audit.">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {data.kpis.map((k:any)=><Link key={k.label} to={k.label.includes('Receiv')?'/app/crm':k.label.includes('Payable')?'/app/procurement':'/app/finance'}><Card className="hover:shadow transition"><CardHeader><CardTitle>{k.label}</CardTitle><span className={`text-xs font-bold ${k.trend==='up'?'text-teal':'text-danger'}`}>{k.change}</span></CardHeader><CardContent><div className="text-[22px] font-black text-navy">{k.suffix!=='' ? formatCurrency(k.value as number): k.value}</div><div className="text-xs text-muted mt-1">{k.sub}</div></CardContent></Card></Link>)}
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-8"><CardHeader><CardTitle>Receivables trend • 7 days</CardTitle><Link to="/app/crm"><Badge variant="info">Debt aging →</Badge></Link></CardHeader><CardContent><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data.trend}><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=>`₦${(v/1000)}k`}/><Tooltip formatter={(v:any)=>formatCurrency(v as number)}/><Area dataKey="rec" stroke="#0F9D8A" strokeWidth={2.5} fill="#E6F7F4"/></AreaChart></ResponsiveContainer></div></CardContent></Card>
        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Reconciliation exceptions</CardTitle><Link to="/app/finance"><Badge variant="danger">4 →</Badge></Link></CardHeader><CardContent className="space-y-3">
          <div className="p-3 rounded-xl border bg-red-50 flex items-center gap-3"><AlertTriangle size={16} className="text-danger"/><div><div className="text-sm font-semibold text-navy">Provider mismatch • Moniepoint</div><div className="text-xs text-muted">INV-88417 vs settlement ₦42,500 ≠ ₦42,000</div></div></div>
          <div className="p-3 rounded-xl border bg-amber-50 flex items-center gap-3"><Banknote size={16} className="text-amber"/><div><div className="text-sm font-semibold text-navy">Bank unlinked • 2 items</div><div className="text-xs text-muted">Stmt 2026-12-28 needs till match</div></div></div>
          <Link to="/app/finance"><Button variant="outline" size="sm" className="w-full">Open reconciliation run</Button></Link>
          <div className="text-xs text-muted bg-soft rounded-xl p-2.5">Never auto-resolve amount mismatch or unknown status as success. Exceptions need reason + approver + evidence + audit trail.</div>
        </CardContent></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-5"><CardHeader><CardTitle>Recent invoices</CardTitle><Link to="/app/finance" className="text-xs font-semibold text-teal hover:underline">View all →</Link></CardHeader><CardContent className="space-y-2">{data.invoices.map((s:any)=><Link key={s.id} to="/app/finance" className="flex items-center gap-3 p-2.5 rounded-xl border hover:bg-soft"><div className="w-8 h-8 rounded-lg bg-navy text-white flex items-center justify-center text-xs">₦</div><div className="flex-1"><div className="text-sm font-semibold text-navy">{s.id} • {s.customer}</div><div className="text-xs text-muted">{s.due} • {formatCurrency(s.amount)}</div></div><Badge variant={s.status==='overdue'?'danger':s.status==='due'?'warn':'success'}>{s.status}</Badge></Link>)}</CardContent></Card>
        <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Journals • Period</CardTitle><Badge variant="default">Dec 2026 open</Badge></CardHeader><CardContent className="space-y-2"><div className="flex justify-between text-sm p-2.5 rounded-xl border"><span>Sales + VAT</span><span className="font-bold">{formatCurrency(1247500)}</span></div><div className="flex justify-between text-sm p-2.5 rounded-xl border"><span>Expenses</span><span className="font-bold">{formatCurrency(320000)}</span></div><div className="flex justify-between text-sm p-2.5 rounded-xl border bg-navy text-white"><span>Net operating</span><span className="font-bold">{formatCurrency(927500)}</span></div></CardContent></Card>
        <Card className="col-span-12 xl:col-span-3 p-4 bg-soft"><div className="text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2"><ShieldCheck size={12}/> Accounting integrity</div><div className="text-xs text-muted mt-2">Double-entry enforced. Immutable posted journal_lines. Reversals only via linked credit notes. All exports permission-checked, watermarkable and audit-logged.</div><Link to="/app/audit"><Button variant="ghost" size="sm" className="w-full mt-3">Audit log →</Button></Link></Card>
      </div>
    </DashboardShell>
  )
}
