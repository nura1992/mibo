import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { ShieldCheck, Server, AlertTriangle, Users, TrendingUp, Lock } from 'lucide-react'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function SuperAdminDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({ health: { uptime: '99.95%', webhooks:'98.2%', tenants:342 } }, { delay: 380 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Platform dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data=d.data!
  return (
    <DashboardShell role="Super Admin" branch={branch} title="Platform Super Admin — SaaS Health & Tenants" subtitle="You manage tenants, plans, subscriptions, platform support, feature flags, service health and abuse controls. You do NOT have default unrestricted access to tenant business records — support access is time-bound, reason-coded and audit-logged.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Active tenants</div><div className="text-2xl font-black text-navy mt-1">342 <span className="text-sm font-normal text-teal">+8 this week</span></div><div className="text-xs text-muted">MRR ₦4.2M • Churn 2.1%</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Uptime</div><div className="text-2xl font-black text-navy mt-1">{data.health.uptime}</div><div className="text-xs text-muted">Webhooks {data.health.webhooks} • API p95 180ms</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Abuse / grace</div><div className="text-2xl font-black text-navy mt-1">2 flagged</div><div className="text-xs text-muted">1 grace period • 1 restricted</div></Card>
        <Card className="p-5 bg-navy text-white flex items-center gap-3"><Lock size={18} className="opacity-60"/><div><div className="text-xs opacity-70">Support audit</div><div className="text-sm font-bold">12 time-bound accesses • 0 violations</div></div></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Tenants • Plans • Subscriptions</CardTitle><Link to="/app/platform"><Badge variant="info">Platform →</Badge></Link></CardHeader><CardContent className="space-y-2">
          {[
            ['Bulk Mart Ikeja','Pro • 4 branches • ₦45k/mo','active'],
            ['PharmCare Yaba','Growth • 1 branch • ₦18k/mo','grace'],
            ['Lekki Boutique','Starter • 1 branch • ₦9k/mo','active'],
          ].map(([name, plan, status])=><Link key={name} to="/app/platform" className="flex items-center justify-between p-3 rounded-xl border hover:bg-soft"><div><div className="text-sm font-semibold text-navy">{name}</div><div className="text-xs text-muted">{plan}</div></div><Badge variant={status==='active'?'success':'warn'}>{status}</Badge></Link>)}
          <Link to="/app/platform"><Button size="sm" className="w-full mt-2">Manage plans & feature flags</Button></Link>
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Service health</CardTitle><Badge variant="success">Healthy</Badge></CardHeader><CardContent className="space-y-2">
          <div className="flex items-center justify-between p-2.5 rounded-xl border"><span className="text-sm flex items-center gap-2"><Server size={14}/> API</span><span className="text-xs font-bold text-teal">99.95%</span></div>
          <div className="flex items-center justify-between p-2.5 rounded-xl border"><span className="text-sm flex items-center gap-2"><ShieldCheck size={14}/> Webhooks</span><span className="text-xs font-bold text-teal">98.2%</span></div>
          <div className="flex items-center justify-between p-2.5 rounded-xl border"><span className="text-sm flex items-center gap-2"><AlertTriangle size={14}/> Abuse queue</span><span className="text-xs font-bold text-amber">2 pending</span></div>
          <Link to="/app/audit"><Button variant="outline" size="sm" className="w-full">Audit: support access log</Button></Link>
        </CardContent></Card>
      </div>
    </DashboardShell>
  )
}
