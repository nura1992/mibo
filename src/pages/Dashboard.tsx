import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../components/ui'
import { kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts } from '../data/mock'
import { formatCurrency } from '../lib/utils'
import { ArrowUpRight, ArrowDownRight, AlertTriangle, Clock, CheckCircle2, MoreHorizontal, TrendingUp, Users, Boxes, Wallet, ShieldCheck, Banknote, Eye, Factory, Pill, ShoppingBag, ClipboardCheck, Truck } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { KPISkeleton, ChartSkeleton, TableSkeleton, ErrorState } from '../components/Skeletons'
import { useRole } from '../context/RoleContext'

// Universal dashboard — one shell, widgets assembled from role permissions, branch scope, industry pack, plan entitlements (§7)
// Every widget links to filtered detail view and respects permission scope

const roleIntro: Record<string, { title: string, p: string }> = {
  'Owner': { title: 'Owner — Consolidated oversight', p: 'Gross/net/margin, cash, receivables/payables, inventory, branch comparison, approvals, risks, staff.' },
  'Super Admin': { title: 'Super Admin — Platform health', p: 'Tenants, plans, subscriptions, support, feature flags, health, abuse controls. No default tenant data.' },
  'Manager': { title: 'Manager — Branch operations', p: 'Branch sales, stock alerts, shifts, approvals within limits, returns, operational reports.' },
  'Cashier': { title: 'Cashier — POS & shift', p: 'POS, own shift, allowed discounts, receipts, suspended carts, shift close. No payroll or global reports.' },
  'Accountant': { title: 'Accountant — Invoices, reconciliation, journals', p: 'Receivables/payables, expenses, reconciliation, journals, period reports. No silent rewrite of posted.' },
  'Warehouse Mgr': { title: 'Warehouse — Receipt to dispatch', p: 'Goods receipt, put-away, picking, transfers, dispatch, waybill. Segregation of duties.' },
  'Inventory Mgr': { title: 'Inventory — Catalogue & counts', p: 'Catalogue, counts, batches/expiry, reorder thresholds, adjustments, valuation.' },
  'Marketer': { title: 'Marketer — Assigned pipeline', p: 'Assigned customers/leads, attributed sales, commission statements, follow-ups.' },
  'Bakery Owner': { title: 'Bakery Owner — Profitability', p: 'Outlet profitability, approvals, consolidated bakery KPIs.' },
  'Bakery Manager': { title: 'Bakery Manager — Production & outlets', p: 'Production, staffing, outlet operations, yields.' },
  'Bakery BDO': { title: 'Bakery BDO — Own tasks', p: 'Assigned production/sales/dispatch tasks per permission.' },
}

export default function Dashboard() {
  const { role, branch } = useRole()
  const dash = useAsync(()=> simulateFetch({ kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts }, { delay: 520 }), [])
  if (dash.isLoading) return <div className="space-y-5"><KPISkeleton/><div className="grid grid-cols-12 gap-6"><div className="col-span-12 xl:col-span-8"><ChartSkeleton/></div><div className="col-span-12 xl:col-span-4"><TableSkeleton rows={4} cols={2}/></div></div><TableSkeleton rows={4} cols={5}/></div>
  if (dash.isError) return <ErrorState title="Failed to load dashboard" desc={dash.error || 'Tenant-scoped ledger unavailable — retry preserves correlation ID.'} retry={dash.reload} correlationId={dash.correlationId} />
  const data = dash.data!
  const intro = roleIntro[role] || roleIntro['Owner']
  const isCashier = role==='Cashier'
  const isMarketer = role==='Marketer'
  const isWarehouse = role==='Warehouse Mgr'
  const isInventory = role==='Inventory Mgr'
  const isAccountant = role==='Accountant'
  const isBakery = role.startsWith('Bakery')
  const isSuper = role==='Super Admin'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted"><ShieldCheck size={12}/> Role: {role} • Branch: {branch} • Tenant: Bulk Mart Ikeja</div>
          <h1 className="text-[22px] font-black tracking-tight text-navy mt-1">Universal Dashboard</h1>
          <p className="text-sm text-muted">{intro.title} — {intro.p} <Link to="/app/settings" className="text-teal font-semibold hover:underline">RBAC §7</Link></p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/app/offline"><Button variant="outline" size="sm">Offline queue</Button></Link>
          <Link to="/app/pos"><Button size="sm">New Sale → POS <span className="ml-1 text-xs opacity-70">F2</span></Button></Link>
        </div>
      </div>

      {/* Permission scope bar — visible on every operational screen (§7, §15) */}
      <div className="bg-white border rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-muted">You are viewing <b className="text-navy">{branch}</b> as <b className="text-navy">{role}</b> — widgets below respect your permission scope, branch scope, industry pack & plan.</span>
        <span className="flex items-center gap-2"><span className="w-2 h-2 bg-teal rounded-full animate-pulse"/> Live • Ledger-first</span>
      </div>

      {/* Super Admin platform view */}
      {isSuper ? (
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-5"><div className="text-xs font-bold uppercase tracking-wide text-muted">Active tenants</div><div className="text-2xl font-black text-navy mt-1">342 <span className="text-sm font-normal text-muted">+8 this week</span></div><Link to="/app/platform" className="text-xs text-teal font-semibold hover:underline">Manage tenants →</Link></Card>
          <Card className="p-5"><div className="text-xs font-bold uppercase tracking-wide text-muted">Platform health</div><div className="text-2xl font-black text-teal mt-1">99.9% <span className="text-sm font-normal text-muted">uptime • 98.2% webhooks</span></div><Link to="/app/audit" className="text-xs text-teal font-semibold hover:underline">Support access audit →</Link></Card>
          <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70">Abuse controls</div><div className="text-lg font-bold mt-1">2 flagged • time-bound support only</div><div className="text-xs opacity-60 mt-1">No default tenant data access.</div></Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {(isCashier ? data.kpis.slice(0,1) : isAccountant ? data.kpis.slice(1,3) : isMarketer ? data.kpis.slice(0,2) : data.kpis).map((k:any)=>(
            <Link key={k.label} to={k.label.includes('Gross')? '/app/analytics' : k.label.includes('Inventory')? '/app/inventory' : '/app/finance'}>
              <Card className="hover:shadow-card-hover transition-shadow">
                <CardHeader>
                  <CardTitle>{k.label}</CardTitle>
                  <span className={`text-xs font-semibold flex items-center gap-1 ${k.trend==='up'? 'text-teal':'text-danger'}`}>
                    {k.trend==='up'? <ArrowUpRight size={14}/>: <ArrowDownRight size={14}/>} {k.change}
                  </span>
                </CardHeader>
                <CardContent>
                  <div className="text-[22px] font-black text-navy tracking-tight">{k.suffix ? `${k.value}${k.suffix}` : formatCurrency(k.value as number)}</div>
                  <div className="text-xs text-muted mt-1">{k.sub}</div>
                  <div className="mt-3 h-1 bg-soft rounded-full overflow-hidden"><div className="h-full bg-teal w-[68%] rounded-full"/></div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-8">
          <CardHeader>
            <CardTitle>{isMarketer? 'Attributed sales trend' : isWarehouse? 'Dispatch vs receipt trend' : 'Sales & Margin Trend • Last 7 days'}</CardTitle>
            <div className="flex items-center gap-2">
              <Link to="/app/analytics"><Badge variant="info">Branch: All → filter</Badge></Link>
              <Link to="/app/analytics" className="p-1.5 hover:bg-soft rounded-lg"><MoreHorizontal size={16}/></Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.salesTrend}>
                  <defs>
                    <linearGradient id="sales" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10243A" stopOpacity={0.15}/><stop offset="95%" stopColor="#10243A" stopOpacity={0}/></linearGradient>
                    <linearGradient id="margin" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.22}/><stop offset="95%" stopColor="#0F9D8A" stopOpacity={0}/></linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/>
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=>`₦${(v/1000)}k`}/>
                  <Tooltip contentStyle={{borderRadius:12, border:'1px solid #E5E7EB'}} formatter={(v:any)=>formatCurrency(v as number)} />
                  <Area type="monotone" dataKey="sales" stroke="#10243A" strokeWidth={2.5} fill="url(#sales)" />
                  <Area type="monotone" dataKey="margin" stroke="#0F9D8A" strokeWidth={2.5} fill="url(#margin)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-6 text-xs">
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-navy"/> Gross Sales</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-teal"/> Gross Margin</span>
              <Link to="/app/analytics" className="ml-auto text-teal font-semibold hover:underline">Tap any point to drill into transactions →</Link>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-12 xl:col-span-4">
          <CardHeader>
            <CardTitle>{isAccountant? 'Reconciliation alerts' : isWarehouse? 'Dock alerts' : 'Actionable Alerts'}</CardTitle>
            <Link to="/app/audit"><Badge variant="danger">4 urgent →</Badge></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {(isCashier? data.alerts.slice(1,3) : data.alerts).map((a:any)=>(
              <Link key={a.title} to={a.title.includes('expiring')? '/app/inventory' : a.title.includes('Purchase')? '/app/procurement' : '/app/finance'} className="flex gap-3 p-3 rounded-xl border bg-soft/50 hover:bg-white transition">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${a.priority==='high'? 'bg-red-50 text-danger': 'bg-amber-50 text-amber'}`}><AlertTriangle size={16}/></div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-navy leading-none">{a.title}</div>
                  <div className="text-xs text-muted mt-1">{a.desc}</div>
                </div>
                <ArrowUpRight size={14} className="text-muted mt-1 shrink-0"/>
              </Link>
            ))}
            <Link to="/app/audit"><Button variant="ghost" className="w-full mt-2">View all alerts →</Button></Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-5">
          <CardHeader>
            <CardTitle>{isMarketer? 'My attributed sales' : isWarehouse? 'In-transit waybills' : 'Branch Performance'}</CardTitle>
            <Link to="/app/analytics" className="text-xs text-muted flex items-center gap-1"><TrendingUp size={12}/> Today vs yesterday →</Link>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.branchPerformance} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="branch" type="category" axisLine={false} tickLine={false} width={110} tick={{fontSize:12, fill:'#17212B', fontWeight:600}}/>
                  <Tooltip formatter={(v:any)=>formatCurrency(v)} />
                  <Bar dataKey="sales" fill="#10243A" radius={[0,8,8,0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 divide-y">
              {data.branchPerformance.map((b:any)=>(
                <Link key={b.branch} to={`/app/branches?filter=${b.branch}`} className="flex items-center justify-between py-2.5 text-sm hover:bg-soft px-2 rounded-lg">
                  <span className="font-medium text-navy">{b.branch}</span>
                  <span className="flex items-center gap-2">
                    <span className="font-bold">{formatCurrency(b.sales)}</span>
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${b.growth>0? 'bg-[#E6F7F4] text-teal':'bg-red-50 text-danger'}`}>{b.growth>0? '+':''}{b.growth}%</span>
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-12 xl:col-span-4">
          <CardHeader>
            <CardTitle>{isAccountant? 'Recent invoices' : isWarehouse? 'Recent receipts' : 'Recent Activity'}</CardTitle>
            <Link to="/app/finance" className="text-xs font-semibold text-teal hover:underline">View all →</Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.recentSales.map((s:any)=>(
              <Link key={s.id} to={s.status==='paid'? '/app/finance' : '/app/crm'} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-soft transition">
                <div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{s.customer.slice(0,2).toUpperCase()}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-navy leading-none">{s.id} • {s.customer}</div>
                  <div className="text-xs text-muted">{s.branch} • {s.cashier} • {s.time} • branch-scoped</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-navy">{formatCurrency(s.amount)}</div>
                  <Badge variant={s.status==='paid'?'success':'warn'} className="text-[10px] py-0.5">{s.status}</Badge>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-12 xl:col-span-3">
          <CardHeader>
            <CardTitle>{isInventory? 'Batch expiry watch' : isWarehouse? 'Pending put-away' : 'Low Stock'}</CardTitle>
            <Link to={isInventory||isWarehouse? '/app/inventory' : '/app/inventory'}><Badge variant="warn">12 items →</Badge></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.lowStock.map((i:any)=>(
              <Link key={i.sku} to="/app/inventory" className="flex items-center gap-3 hover:bg-soft p-1.5 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center">{i.image}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-navy truncate">{i.name}</div>
                  <div className="text-xs text-muted">{i.branch} • {i.sku} • FEFO</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-danger">{i.onHand} left</div>
                  <div className="text-xs text-muted">reorder {i.reorder}</div>
                </div>
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t">
              <div className="flex items-center justify-between">
                <Link to="/app/procurement" className="text-xs font-semibold uppercase tracking-wide text-muted flex items-center gap-1"><Clock size={12}/> Approvals queue</Link>
                <span className="text-xs bg-navy text-white px-2 py-1 rounded-full font-bold">3 pending</span>
              </div>
              <div className="mt-3 space-y-2">
                <Link to="/app/procurement" className="p-2.5 rounded-xl border bg-amber-50 flex items-center justify-between text-sm hover:shadow-sm">
                  <span>PO-3021 • ₦450k</span> <CheckCircle2 size={16} className="text-amber"/>
                </Link>
                <Link to="/app/crm" className="p-2.5 rounded-xl border flex items-center justify-between text-sm hover:bg-soft"><span>Discount • 18% • Bulk Mart</span> <Eye size={12}/></Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Role-specific footer strips — blueprint §7 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {isCashier? (
          <>
            <Link to="/app/pos" className="bg-navy text-white rounded-2xl p-5 flex items-center gap-4 hover:shadow-lg"><div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><ShoppingBag size={18}/></div><div><div className="text-sm opacity-80">Shift sales (you)</div><div className="text-xl font-black">₦92,400</div></div></Link>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center text-teal"><ClipboardCheck size={18}/></div><div><div className="text-sm text-muted">Suspended carts</div><div className="text-xl font-black text-navy">1</div></div></div>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber"><Banknote size={18}/></div><div><div className="text-sm text-muted">Allowed discount</div><div className="text-xl font-black text-navy">12% max</div></div></div>
            <div className="bg-soft border rounded-2xl p-4 text-xs text-muted"><b className="text-navy">No access:</b> payroll, global reports, unrestricted customers — least privilege enforced.</div>
          </>
        ) : isMarketer? (
          <>
            <Link to="/app/commissions" className="bg-teal text-white rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><TrendingUp size={18}/></div><div><div className="text-sm opacity-90">Your commissions</div><div className="text-xl font-black">₦52,400</div></div></Link>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center text-teal"><Users size={18}/></div><div><div className="text-sm text-muted">Assigned leads</div><div className="text-xl font-black text-navy">18</div></div></div>
            <div className="bg-white border rounded-2xl p-5"><div className="text-sm text-muted">Follow-ups due</div><div className="text-xl font-black text-navy">7</div></div>
            <div className="bg-white border rounded-2xl p-5"><div className="text-sm text-muted">Attribution</div><div className="text-xs font-bold text-navy">Ngozi Eze — Lekki Phase 1 • 3% wholesale</div></div>
          </>
        ) : isWarehouse? (
          <>
            <div className="bg-navy text-white rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><Truck size={18}/></div><div><div className="text-sm opacity-80">In-transit</div><div className="text-xl font-black">3 waybills</div></div></div>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center text-teal"><Boxes size={18}/></div><div><div className="text-sm text-muted">Put-away pending</div><div className="text-xl font-black text-navy">6</div></div></div>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber"><AlertTriangle size={18}/></div><div><div className="text-sm text-muted">Discrepancy</div><div className="text-xl font-black text-navy">1</div></div></div>
            <div className="bg-amber-50 border rounded-2xl p-4 text-xs text-amber-800"><b>No self-approval:</b> high-value adjustments require separate approver — segregation of duties.</div>
          </>
        ) : (
          <>
            <div className="bg-navy text-white rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><Users size={18}/></div><div><div className="text-sm opacity-80">Active customers</div><div className="text-xl font-black">1,342</div></div></div>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center text-teal"><Boxes size={18}/></div><div><div className="text-sm text-muted">Pending transfers</div><div className="text-xl font-black text-navy">7</div></div></div>
            <div className="bg-white border rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber"><Wallet size={18}/></div><div><div className="text-sm text-muted">Overdue debt</div><div className="text-xl font-black text-navy">₦1.2M</div></div></div>
            <div className="bg-teal text-white rounded-2xl p-5 flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><TrendingUp size={18}/></div><div><div className="text-sm opacity-90">Today profit</div><div className="text-xl font-black">₦236k</div></div></div>
          </>
        )}
      </div>

      {/* Industry pack hint */}
      <div className="bg-white border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-2"><Factory size={14} className="text-muted"/> Industry pack: <b className="text-navy">Retail / Supermarket</b> • Bakery, Pharmacy, Boutique configs available — one core, different rules/labels</span>
        <span className="flex items-center gap-2"><Pill size={12} className="text-teal"/> FEFO • <Factory size={12} className="text-amber"/> BOM • <ShoppingBag size={12} className="text-purple-500"/> Variants</span>
      </div>
    </div>
  )
}
