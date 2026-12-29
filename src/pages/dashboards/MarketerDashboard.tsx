import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { formatCurrency } from '../../lib/utils'
import { TrendingUp, Users, Target, PhoneCall, Award } from 'lucide-react'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'
import { FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer } from 'recharts'

export default function MarketerDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({
    leads: [{name:'Leads', value:42},{name:'Qualified', value:28},{name:'Won', value:14}],
    customers: [{id:'C-001', name:'Bulk Mart Ltd', phone:'0803 123 4567', segment:'Wholesale', balance:342000},{id:'C-004', name:'PharmCare Yaba', phone:'0802 444 5566', segment:'Pharmacy', balance:87500}],
  }, { delay: 420 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Marketer dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  return (
    <DashboardShell role="Marketer" branch={branch} title="Marketer — Assigned Pipeline & Commissions" subtitle="Only your assigned customers/leads, attributed sales, commission statements and follow-ups. No access to unrelated payroll or full finance — least privilege per §7.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 bg-teal text-white"><div className="text-xs opacity-80 uppercase tracking-wide font-bold">Attributed sales • month</div><div className="text-2xl font-black mt-1">₦1.24M</div><div className="text-xs opacity-70">14 won • 3% wholesale rule</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Commission • accrued</div><div className="text-2xl font-black text-navy mt-1">₦52,400</div><div className="text-xs text-muted">Approved ₦38k • Paid ₦14k</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Assigned leads</div><div className="text-2xl font-black text-navy mt-1">18</div><div className="text-xs text-muted">7 follow-ups due today</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Conversion</div><div className="text-2xl font-black text-navy mt-1">33%</div><div className="text-xs text-muted">Leads → qualified → won</div></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Pipeline funnel • Yours only</CardTitle><Badge variant="default">Assigned</Badge></CardHeader><CardContent><div className="h-[220px]"><ResponsiveContainer width="100%" height="100%"><FunnelChart><Tooltip/><Funnel data={data.leads} dataKey="value" nameKey="name" isAnimationActive><LabelList position="center" fill="#fff" stroke="none" dataKey="name"/></Funnel></FunnelChart></ResponsiveContainer></div><div className="text-xs text-muted mt-2">Leads 42 → Qualified 28 → Won 14 — attribution locked to you. Return reversals apply.</div></CardContent></Card>
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Assigned customers/leads</CardTitle><Link to="/app/crm"><Badge variant="info">CRM →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.customers.map((c:any)=><Link key={c.id} to="/app/crm" className="flex items-center gap-3 p-3 rounded-xl border hover:bg-soft"><div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{c.name.slice(0,2).toUpperCase()}</div><div className="flex-1"><div className="text-sm font-semibold text-navy">{c.name} • {c.segment}</div><div className="text-xs text-muted">{c.phone} • Receivable {formatCurrency(c.balance)}</div></div><Badge variant={c.balance>100000?'warn':'success'}>{c.balance>100000?'needs follow-up':'ok'}</Badge></Link>)}
          <div className="grid grid-cols-2 gap-2 mt-2"><Link to="/app/commissions"><Button size="sm" className="w-full"><Award size={14}/> Commission statement</Button></Link><Link to="/app/crm"><Button variant="outline" size="sm" className="w-full"><PhoneCall size={14}/> Log activity</Button></Link></div>
        </CardContent></Card>
      </div>
      <Card className="p-4 bg-soft"><div className="text-xs font-bold uppercase tracking-wide text-muted">Commission rules apply</div><div className="text-xs text-muted mt-1">Gross / margin / flat rules; accrual → approved → paid; return reversals create linked reversal entries. View full statement in Commissions with payout history.</div></Card>
    </DashboardShell>
  )
}
