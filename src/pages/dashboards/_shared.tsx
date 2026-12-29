import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { formatCurrency } from '../../lib/utils'

export function ScopeBar({ role, branch, desc }: { role: string, branch: string, desc: string }) {
  return (
    <div className="bg-white border rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
      <span className="text-muted">Viewing <b className="text-navy">{branch}</b> as <b className="text-navy">{role}</b> — {desc}</span>
      <span className="flex items-center gap-2"><span className="w-2 h-2 bg-teal rounded-full animate-pulse"/> Live • Ledger-first</span>
    </div>
  )
}

export function DashboardShell({ role, branch, title, subtitle, children }: { role: string, branch: string, title: string, subtitle: string, children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-white bg-navy px-2.5 py-1 rounded-full">{role} DASHBOARD</div>
          <h1 className="text-[22px] font-black tracking-tight text-navy mt-2">{title}</h1>
          <p className="text-sm text-muted max-w-[760px]">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/app/dashboards"><Button variant="outline" size="sm">All dashboards</Button></Link>
          <Link to="/app/pos"><Button size="sm">New Sale → POS <span className="ml-1 text-xs opacity-70">F2</span></Button></Link>
        </div>
      </div>
      <ScopeBar role={role} branch={branch} desc="Widget respects permission + branch scope + industry pack + plan entitlements." />
      {children}
      <div className="text-xs text-muted flex flex-wrap gap-2">
        <span>Ledger-first • No silent rewrite of posted records</span><span>•</span><span>Audit-logged • Correlation ID on every request</span><span>•</span><span>Tenant-scoped</span>
      </div>
    </div>
  )
}

export function KpiLinkCard({ k, to }: { k: any, to: string }) {
  return (
    <Link to={to}>
      <Card className="hover:shadow-card-hover transition h-full">
        <CardHeader><CardTitle className="text-xs uppercase tracking-wide">{k.label}</CardTitle><Badge variant={k.trend==='up'?'success':'danger'}>{k.change}</Badge></CardHeader>
        <CardContent>
          <div className="text-[22px] font-black text-navy">{k.suffix? `${k.value}${k.suffix}` : formatCurrency(k.value as number)}</div>
          <div className="text-xs text-muted mt-1">{k.sub}</div>
        </CardContent>
      </Card>
    </Link>
  )
}
