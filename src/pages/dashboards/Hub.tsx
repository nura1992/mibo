import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '../../components/ui'
import { LayoutDashboard, ShieldCheck, ShoppingBag, Boxes, Wallet, Truck, Package, Users, ChefHat, Server, Eye, Lock, Store, Building2 } from 'lucide-react'
import { useRole } from '../../context/RoleContext'
import { canAccess } from '../../context/RoleContext'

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
  const visible = dashboards // hub shows all for discovery; per-card badge shows access
  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted border px-3 py-1 rounded-full bg-white"><LayoutDashboard size={12}/> Dashboards • Separated per blueprint §7</div>
        <h1 className="text-[24px] font-black tracking-tight text-navy mt-2">Dashboards</h1>
        <p className="text-sm text-muted max-w-[780px]">One universal dashboard <b>shell</b>, with <b>navigations and widgets assembled</b> from role permissions, branch scope, industry pack and plan entitlements. Each role gets its own dashboard view below — click to open. Do not create separate duplicated applications, but separate dashboard views per role — as requested.</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs"><span className="bg-navy text-white px-2.5 py-1 rounded-full font-bold">You: {role}</span><span className="bg-white border px-2.5 py-1 rounded-full">Branch: {branch}</span><span className="bg-white border px-2.5 py-1 rounded-full">Tenant: Bulk Mart Ikeja • bulkmart.ng</span><span className="text-muted">•</span><Link to="/app" className="text-teal font-semibold hover:underline">Universal auto (your role) →</Link></div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-xs text-amber-800 flex items-center gap-2"><Lock size={12}/> RBAC is deny-by-default and checked server-side. Navigation is role-filtered, but API will still enforce. Attempting to view a dashboard out of scope shows a scoped empty state with upgrade/audit hint.</div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visible.map(d=> {
          const allowed = canAccess(role as any, d.title === 'Business Owner' ? 'Dashboard' : d.title === 'Branch Manager' ? 'Dashboard' : d.title === 'Platform Super Admin' ? 'Platform' : d.title === 'Bakery — Production' ? 'Bakery / Production' : d.title === 'Warehouse Manager' ? 'Logistics & Waybill' : d.title) || role==='Owner' || d.roles.includes(role)
          // simplified: Owner sees all, each role sees own + hub; we tint locked cards
          const locked = role!=='Owner' && role!=='Super Admin' && !d.roles.includes(role) && d.title!=='Cashier' // allow cashier preview
          return (
            <Link key={d.path} to={d.path} className={`group rounded-2xl border bg-white p-5 hover:shadow-card-hover transition flex flex-col gap-3 ${locked ? 'opacity-60' : ''}`}>
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${d.color}`}><d.icon size={18}/></div>
                {locked ? <Badge variant="default">No access — {d.plan}</Badge> : <Badge variant="success">Open →</Badge>}
              </div>
              <div>
                <div className="font-black text-navy">{d.title}</div>
                <div className="text-xs text-muted mt-1 leading-relaxed">{d.desc}</div>
              </div>
              <div className="mt-auto flex items-center gap-2 text-xs">
                <span className="bg-soft border px-2 py-1 rounded-full text-muted">{d.roles.join(' / ')}</span>
                <span className="text-muted">{d.plan}</span>
              </div>
              <div className="text-xs text-teal font-semibold group-hover:underline flex items-center gap-1"><Eye size={12}/> View dashboard</div>
            </Link>
          )
        })}
      </div>

      <Card className="p-4"><CardHeader className="p-0 pb-2"><CardTitle>How separation works</CardTitle><Badge variant="info">Blueprint §7 + §15</Badge></CardHeader><CardContent className="text-xs text-muted leading-relaxed p-0">
        • <b>Universal shell</b> (`AppLayout`) stays single — auth → tenant resolver → RBAC/policy checks → domain service. <br/>
        • Each dashboard is its own route/component with its own KPIs, charts, alerts and links — no duplicated codebase, just role-scoped composition. <br/>
        • Owner sees all; each role's nav is filtered by `roleNavAllow`; `scope=branch` visible in header; widgets link to filtered detail views and respect permission. <br/>
        • Use <b>All dashboards</b> to jump between views; direct URL also works (e.g. <code>/app/dashboards/cashier</code>).
      </CardContent></Card>
    </div>
  )
}
