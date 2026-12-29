import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '../../components/ui'
import { LayoutDashboard, ShieldCheck, ShoppingBag, Boxes, Wallet, Truck, Package, Users, ChefHat, Server, Eye, Lock, Store, Building2, KeyRound } from 'lucide-react'
import { useRole } from '../../context/RoleContext'
import { useAuth } from '../../context/AuthContext'
import { demoAccounts } from '../../lib/demoAccounts'

const dashboards = [
  { path: '/app/dashboards/owner', title: 'Business Owner', desc: 'Consolidated KPIs, branch compare, approvals, risks', icon: LayoutDashboard, color: 'bg-navy text-white', roles: ['Owner'], plan: 'All plans' },
  { path: '/app/dashboards/owner/supermarket-mall', title: 'Owner — Supermarket & Mall', desc: 'Consolidated P&L • portfolio stores • shrink/waste • promo ROI • manager kudos', icon: Building2, color: 'bg-navy text-white', roles: ['Owner'], plan: 'Industry • Supermarket' },
  { path: '/app/dashboards/manager/supermarket-mall', title: 'Supermarket & Mall Manager', desc: 'Tills & SCO • perishables FEFO • waste/shrink • promos • grocery velocity', icon: Store, color: 'bg-navy text-white', roles: ['Manager','Owner'], plan: 'Industry • Supermarket' },
  { path: '/app/dashboards/manager', title: 'Manager — Industry Hub', desc: 'All target businesses • Supermarket, Pharmacy, Boutique, Bakery, Wholesale...', icon: ShieldCheck, color: 'bg-teal text-white', roles: ['Manager','Owner'], plan: 'Growth+' },
  { path: '/app/dashboards/manager/general', title: 'Branch Manager (General)', desc: 'Branch sales, stock alerts, staff shifts, approvals', icon: ShieldCheck, color: 'bg-teal-600 text-white', roles: ['Manager','Owner'], plan: 'Growth+' },
  { path: '/app/dashboards/cashier', title: 'Cashier', desc: 'POS, own shift, allowed discounts, suspended carts', icon: ShoppingBag, color: 'bg-ink text-white', roles: ['Cashier','Manager','Owner'], plan: 'All plans' },
  { path: '/app/dashboards/accountant', title: 'Accountant', desc: 'Invoices, receivables/payables, reconciliation, journals', icon: Wallet, color: 'bg-purple-600 text-white', roles: ['Accountant','Owner'], plan: 'Growth+' },
  { path: '/app/dashboards/warehouse', title: 'Warehouse Manager', desc: 'Receipt, put-away, picking, transfers, dispatch', icon: Truck, color: 'bg-amber-500 text-white', roles: ['Warehouse Mgr','Owner'], plan: 'Growth+' },
  { path: '/app/dashboards/inventory', title: 'Inventory Manager', desc: 'Catalogue, counts, batches/expiry FEFO, valuation', icon: Package, color: 'bg-[#0F9D8A] text-white', roles: ['Inventory Mgr','Owner'], plan: 'Growth+' },
  { path: '/app/dashboards/marketer', title: 'Marketer', desc: 'Assigned customers/leads, attributed sales, commissions', icon: Users, color: 'bg-blue-600 text-white', roles: ['Marketer','Owner'], plan: 'Scale' },
  { path: '/app/dashboards/bakery', title: 'Bakery — Production', desc: 'BOM, work orders, yield/wastage, QC, outlet allocation', icon: ChefHat, color: 'bg-orange-600 text-white', roles: ['Bakery Owner','Bakery Manager','Bakery BDO','Owner'], plan: 'Industry pack' },
  { path: '/app/dashboards/platform', title: 'Platform Super Admin', desc: 'Tenants, plans, subscriptions, health, abuse', icon: Server, color: 'bg-danger text-white', roles: ['Super Admin'], plan: 'Platform only' },
]

export default function Hub() {
  const { role, branch } = useRole()
  const { user } = useAuth()
  const visible = (()=> {
    if(!user) return dashboards
    if(user.role==='Owner') return dashboards.filter(d=> d.roles.includes('Owner') || d.roles.includes(user.role))
    // strict isolation: only your dashboard
    return dashboards.filter(d=> d.path===user.dashboardPath)
  })()
  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted border px-3 py-1 rounded-full bg-white"><LayoutDashboard size={12}/> Dashboards • Separated per blueprint §7</div>
        <h1 className="text-[24px] font-black tracking-tight text-navy mt-2">Dashboards</h1>
        <p className="text-sm text-muted max-w-[780px]">Isolation enforced: you see <b>only your dashboard and its modules</b>. No in-dashboard switching — sign out and pick another card at <Link to="/login" className="text-teal font-bold underline">/login</Link> (password demo123) to use another role.</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="bg-navy text-white px-2.5 py-1 rounded-full font-bold">You: {user ? `${user.dashboardLabel} • ${user.role}` : role}</span>
          <span className="bg-white border px-2.5 py-1 rounded-full">Branch: {branch}</span>
          <span className="bg-white border px-2.5 py-1 rounded-full">Tenant: Bulk Mart Ikeja • bulkmart.ng</span>
          {user && <span className="bg-teal text-white px-2.5 py-1 rounded-full font-bold">{user.modules.length} modules • {user.email}</span>}
          <span className="text-muted">•</span><span className="text-muted">Isolated • no cross-dashboard nav</span>
        </div>
      </div>

      {user && (
        <div className="bg-white border-2 border-navy rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${user.color}`}><KeyRound size={16}/></div>
          <div>
            <div className="text-sm font-black text-navy">Your dashboard: {user.dashboardLabel}</div>
            <div className="text-xs text-muted">{user.description} • Modules: {user.modules.join(' • ')}</div>
          </div>
          <Link to={user.dashboardPath} className="ml-auto px-4 py-2 bg-navy text-white rounded-xl text-sm font-bold">Open my dashboard →</Link>
        </div>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-xs text-amber-800 flex items-center gap-2"><Lock size={12}/> Strict isolation: sidebar = only your assigned modules. No switching inside dashboard — sign out to choose another at <b>/login</b>. ModuleGuard blocks other routes.</div>

      {visible.length===1 && user && <div className="bg-white border rounded-xl px-4 py-3 text-xs text-muted">Showing only <b>{user.dashboardLabel}</b> — your isolated dashboard. To try another role, sign out and sign in with its dedicated login at /login.</div>}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visible.map(d=> {
          const isMine = user ? user.dashboardPath===d.path : false
          const locked = false // isolation: other dashboards not shown; Owner sees all as allowed
          // for display, if no user, show role-based hint
          const acc = demoAccounts.find(a=> a.dashboardPath===d.path)
          return (
            <Link key={d.path} to={d.path} className={`group rounded-2xl border bg-white p-5 hover:shadow-card-hover transition flex flex-col gap-3 ${locked ? 'opacity-55' : ''} ${isMine ? 'ring-2 ring-navy' : ''}`}>
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${d.color}`}><d.icon size={18}/></div>
                {isMine ? <Badge variant="success">Your dashboard</Badge> : locked ? <Badge variant="default">Locked — switch login</Badge> : <Badge variant="success">Open →</Badge>}
              </div>
              <div>
                <div className="font-black text-navy flex items-center gap-2">{d.title} {isMine && <span className="text-[10px] bg-navy text-white px-1.5 py-0.5 rounded-full">YOU</span>}</div>
                <div className="text-xs text-muted mt-1 leading-relaxed">{d.desc}</div>
              </div>
              {acc && <div className="flex flex-wrap gap-1"><span className="text-[10px] bg-soft border px-2 py-0.5 rounded-full font-bold text-navy">{acc.email}</span><span className="text-[10px] bg-soft border px-2 py-0.5 rounded-full text-muted">demo123</span><span className="text-[10px] bg-navy text-white px-2 py-0.5 rounded-full">{acc.modules.length} modules</span></div>}
              {acc && <div className="flex flex-wrap gap-1">{acc.features.slice(0,2).map(f=> <span key={f} className="text-[10px] bg-soft px-2 py-0.5 rounded-full text-muted">{f}</span>)}</div>}
              <div className="mt-auto flex items-center gap-2 text-xs">
                <span className="bg-soft border px-2 py-1 rounded-full text-muted">{d.roles.join(' / ')}</span>
                <span className="text-muted">{d.plan}</span>
              </div>
              <div className="text-xs text-teal font-semibold group-hover:underline flex items-center gap-1"><Eye size={12}/> {locked ? 'View (will show locked state)' : 'View dashboard'}</div>
            </Link>
          )
        })}
      </div>

      <Card className="p-4"><CardHeader className="p-0 pb-2"><CardTitle>How dashboard-scoped auth works</CardTitle><Badge variant="info">Blueprint §7 + §15</Badge></CardHeader><CardContent className="text-xs text-muted leading-relaxed p-0 space-y-1">
        <div>• <b>One login → one isolated dashboard</b>. No cross-dashboard links inside — sidebar = only your assigned modules.</div>
        <div>• <b>ModuleGuard + DashboardGuard</b> block any direct URL to another dashboard/module — you see a locked screen with Sign out guidance.</div>
        <div>• Switch only by signing out and picking another login at <Link to="/login" className="text-teal underline">/login</Link>. Owner role is the exception (group oversight).</div>
      </CardContent></Card>
    </div>
  )
}
