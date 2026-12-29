import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import {
  LayoutDashboard, ShoppingCart, Package, Boxes, Truck, Users, Wallet, UsersRound,
  ChefHat, MapPinned, RefreshCw, BarChart3, Settings, Bell, Search, Menu, X,
  Building2, ShieldCheck, CreditCard, LogOut, ChevronDown, ChevronRight, Zap, Wifi, WifiOff,
  ClipboardCheck, Layers, Server, Download, AlertTriangle, Factory, Pill, Store, LayoutGrid
} from 'lucide-react'
import { cn } from '../lib/utils'
import PerfBadge from '../components/PerfBadge'
import { loadQueue, simulateSync, getLastSync } from '../lib/idempotency'
import { useRole, canAccess } from '../context/RoleContext'
import { useAuth } from '../context/AuthContext'
import { demoAccounts } from '../lib/demoAccounts'

const dashboardItems = [
  { label: 'All Dashboards', path: '/app/dashboards', icon: LayoutGrid, badge: '12 views' },
  { label: 'Owner — Consolidated', path: '/app/dashboards/owner', icon: LayoutDashboard },
  { label: 'Owner — Supermarket & Mall', path: '/app/dashboards/owner/supermarket-mall', icon: Building2, badge: 'New' },
  { label: 'Manager — Supermarket & Mall', path: '/app/dashboards/manager/supermarket-mall', icon: Store, badge: 'New' },
  { label: 'Manager — Industry Hub', path: '/app/dashboards/manager', icon: ShieldCheck },
  { label: 'Manager — General', path: '/app/dashboards/manager/general', icon: ShieldCheck },
  { label: 'Cashier — POS Shift', path: '/app/dashboards/cashier', icon: ShoppingCart },
  { label: 'Accountant — Finance', path: '/app/dashboards/accountant', icon: Wallet },
  { label: 'Warehouse — Dispatch', path: '/app/dashboards/warehouse', icon: Truck },
  { label: 'Inventory — Catalogue', path: '/app/dashboards/inventory', icon: Package },
  { label: 'Marketer — Pipeline', path: '/app/dashboards/marketer', icon: Users },
  { label: 'Bakery — Production', path: '/app/dashboards/bakery', icon: ChefHat },
  { label: 'Platform — Super Admin', path: '/app/dashboards/platform', icon: Server },
]

const navGroups = [
  {
    title: 'Dashboards',
    collapsible: true,
    defaultOpen: true,
    items: [
      { icon: LayoutDashboard, label: 'My Dashboard', path: '/app', desc: 'Auto by your role — universal shell' },
      { icon: LayoutGrid, label: 'All Dashboards', path: '/app/dashboards', desc: '9 separated views per blueprint §7' },
    ]
  },
  {
    title: 'Operations',
    items: [
      { icon: ShoppingCart, label: 'POS Terminal', path: '/app/pos', badge: 'Live', desc: 'Till, discounts, suspended' },
      { icon: Package, label: 'Products', path: '/app/products', desc: 'SKU, variants, barcodes' },
      { icon: Boxes, label: 'Inventory', path: '/app/inventory', desc: 'Ledger, batches, expiry FEFO' },
      { icon: Truck, label: 'Procurement', path: '/app/procurement', desc: 'PO, GRN, payables' },
      { icon: ClipboardCheck, label: 'Warehouse Bins', path: '/app/inventory', desc: 'Bins, put-away, picking' },
    ]
  },
  {
    title: 'Business',
    items: [
      { icon: Users, label: 'Customers & CRM', path: '/app/crm', desc: 'Debt, loyalty, credit' },
      { icon: Wallet, label: 'Finance', path: '/app/finance', desc: 'Cash, receivable, journals' },
      { icon: UsersRound, label: 'HR & Payroll', path: '/app/hr', desc: 'Staff, payroll, maker-checker' },
      { icon: CreditCard, label: 'Commissions', path: '/app/commissions', desc: 'Attribution, accrual, payout' },
    ]
  },
  {
    title: 'Supply Chain',
    items: [
      { icon: ChefHat, label: 'Bakery / Production', path: '/app/bakery', desc: 'BOM, WO, yield, wastage' },
      { icon: MapPinned, label: 'Logistics & Waybill', path: '/app/logistics', desc: 'Dispatch, waybill, POD' },
      { icon: RefreshCw, label: 'Returns', path: '/app/returns', desc: 'Refund, credit note, restock' },
      { icon: Building2, label: 'Branches', path: '/app/branches', desc: 'Hierarchy, consolidated' },
      { icon: Wifi, label: 'Offline Queue', path: '/app/offline', badge: '3', desc: 'PWA queue, idempotent sync' },
    ]
  },
  {
    title: 'Intelligence',
    items: [
      { icon: BarChart3, label: 'Analytics', path: '/app/analytics', desc: 'KPIs, BI, scheduled reports' },
      { icon: Layers, label: 'Stock Ledger', path: '/app/inventory', desc: 'Immutable ledger' },
      { icon: ShieldCheck, label: 'Audit & Security', path: '/app/audit', desc: 'Actor, branch, audit, IDOR tests' },
      { icon: Server, label: 'Platform', path: '/app/platform', desc: 'Tenants, plans, health, abuse' },
      { icon: Settings, label: 'Settings', path: '/app/settings', desc: 'Profile, RBAC, integrations' },
    ]
  },
]

function DashboardsNav({ loc, setMobileOpen }: { loc: any, setMobileOpen: (v:boolean)=>void }) {
  const { user } = useAuth()
  const [open, setOpen] = useState(true)
  const onDashboards = loc.pathname.startsWith('/app/dashboards')
  useEffect(()=> { if(onDashboards) setOpen(true) }, [onDashboards])
  const visibleDashboards = dashboardItems.filter(d=>{
    if(d.path==='/app/dashboards') return true
    if(!user) return true
    const map: Record<string,string> = {
      '/app/dashboards/owner': 'Dashboard',
      '/app/dashboards/owner/supermarket-mall': 'Dashboard',
      '/app/dashboards/manager/supermarket-mall': 'Dashboard',
      '/app/dashboards/manager': 'Dashboard',
      '/app/dashboards/manager/general': 'Dashboard',
      '/app/dashboards/cashier': 'POS Terminal',
      '/app/dashboards/accountant': 'Finance',
      '/app/dashboards/warehouse': 'Logistics & Waybill',
      '/app/dashboards/inventory': 'Inventory',
      '/app/dashboards/marketer': 'Commissions',
      '/app/dashboards/bakery': 'Bakery / Production',
      '/app/dashboards/platform': 'Platform',
    }
    const need = map[d.path] || 'Dashboard'
    if(user.role==='Owner') return true
    if(user.role==='Super Admin') return need==='Platform' || need==='Dashboard'
    return d.path===user.dashboardPath
  })
  return (
    <div>
      <button onClick={()=> setOpen(o=>!o)} className="w-full flex items-center justify-between px-3 mb-2 text-[10px] tracking-[0.14em] font-semibold text-white/50 uppercase hover:text-white/80">
        <span className="flex items-center gap-2"><LayoutGrid size={12}/> Dashboards • your access</span>
        {open ? <ChevronDown size={12}/> : <ChevronRight size={12}/>}
      </button>
      {open && (
        <div className="space-y-1">
          <NavLink to="/app/dashboards" onClick={()=>setMobileOpen(false)} className={({isActive})=> cn("flex items-center gap-3 px-3 py-2 rounded-xl text-sm", isActive ? "bg-white text-navy font-semibold" : "text-white/70 hover:bg-white/10 hover:text-white")}>
            <LayoutGrid size={16}/> <span className="flex-1">All Dashboards — Hub</span> <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full">{visibleDashboards.length-1 || 12}</span>
          </NavLink>
          {dashboardItems.map(item=>{
            const isActive = loc.pathname===item.path
            const isVisible = visibleDashboards.some(v=> v.path===item.path)
            if(!isVisible){
              return (
                <div key={item.path} className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/25 cursor-not-allowed">
                  <item.icon size={16} className="opacity-30"/> <span className="flex-1">{item.label}</span> <span className="text-[10px] bg-white/10 px-1 py-0.5 rounded-full">locked</span>
                </div>
              )
            }
            return (
              <NavLink key={item.path} to={item.path} onClick={()=>setMobileOpen(false)} className={cn("flex items-center gap-3 px-3 py-2 rounded-xl text-sm", isActive ? "bg-white text-navy font-semibold shadow-sm" : "text-white/75 hover:bg-white/10 hover:text-white")}>
                <item.icon size={16} className={cn(isActive ? "text-navy" : "text-white/60")}/> <span className="flex-1">{item.label}</span>{(item as any).badge && <span className="text-[10px] bg-teal text-white px-1.5 py-0.5 rounded-full font-bold">{(item as any).badge}</span>}
              </NavLink>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { role, branch, setBranch } = useRole()
  const { user, logout } = useAuth()
  const [offline, setOffline] = useState(!navigator.onLine)
  const [showNotifs, setShowNotifs] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstall, setShowInstall] = useState(false)
  const [queueCount, setQueueCount] = useState(()=> loadQueue().filter(q=> q.status==='pending'||q.status==='retrying').length)
  const [lastSync, setLastSync] = useState(()=> getLastSync())
  const loc = useLocation()
  const nav = useNavigate()

  useEffect(()=>{
    const goOnline = ()=> { setOffline(false); const r = simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length); setLastSync(getLastSync()); if(r.synced>0) console.log(`[MIBO sync] ${r.synced} synced`) }
    const goOffline = ()=> setOffline(true)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    const id = setInterval(()=> { setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length) }, 2000)
    const onBeforeInstall = (e:any)=> { e.preventDefault(); setDeferredPrompt(e); setShowInstall(true) }
    window.addEventListener('beforeinstallprompt', onBeforeInstall as any)
    return ()=> { window.removeEventListener('online', goOnline); window.removeEventListener('offline', goOffline); window.removeEventListener('beforeinstallprompt', onBeforeInstall as any); clearInterval(id) }
  },[])

  useEffect(()=>{
    const onK = (e: KeyboardEvent)=> {
      if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); setShowSearch(true)}
      if(e.key==='F2'){ e.preventDefault(); nav('/app/pos')}
      if(e.key==='F4'){ e.preventDefault(); const evt = new CustomEvent('mibo:suspend'); window.dispatchEvent(evt)}
      if(e.key==='Escape' && showSearch) setShowSearch(false)
      if((e.ctrlKey||e.metaKey) && ['1','2','3','4'].includes(e.key)) {
        const branches = ['Ikeja Mall • Till 01','Lekki Phase 1 • Till 02','Yaba Outlet • Till 01','Bakery Central • Production']
        const idx = parseInt(e.key)-1
        if(branches[idx]) { e.preventDefault(); setBranch(branches[idx]) }
      }
    }
    window.addEventListener('keydown', onK)
    return ()=> window.removeEventListener('keydown',onK)
  },[nav, showSearch, setBranch])

  return (
    <div className="min-h-screen bg-soft flex">
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={()=>setMobileOpen(false)} />}
      <aside className={cn("fixed lg:sticky top-0 left-0 z-40 h-screen w-[280px] bg-navy text-white flex flex-col transition-transform lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={()=>nav('/')}>
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden">
              <img src="/assets/primary-logo.png" alt="MIBO - Manab Intelligent Business Operations" className="w-10 h-10 object-contain rounded-xl" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight leading-none text-[15px]">MANAB-IBO</div>
              <div className="text-[10px] tracking-[0.14em] text-teal-400 font-semibold">INTELLIGENT OPERATIONS</div>
            </div>
          </div>
          <button onClick={()=>setMobileOpen(false)} className="lg:hidden p-1.5 hover:bg-white/10 rounded-lg" aria-label="Close menu"><X size={18}/></button>
        </div>

        <div className="px-4 py-4 space-y-2">
          <div className="bg-white/10 backdrop-blur rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs ${user ? (user.color || 'bg-teal') : 'bg-teal'}`}>{user ? user.initials : 'BM'}</div>
                <div>
                  <div className="text-xs font-semibold">{user ? user.tenant : 'Bulk Mart Ikeja'} • {user ? user.dashboardShort : 'No session'}</div>
                  <div className="text-[11px] text-white/60">{user ? user.branch : '4 branches • bulkmart.ng'} • {user ? user.role : 'Guest'}</div>
                </div>
              </div>
              <button onClick={()=>{ if(user) { logout(); nav('/login') } }} className="text-white/60 hover:text-white p-1" title="Sign out"><LogOut size={14}/></button>
            </div>
            {user && <div className="mt-2 flex flex-wrap gap-1">{user.modules.slice(0,4).map((m:string)=> <span key={m} className="text-[9px] bg-white/15 px-1.5 py-0.5 rounded-full">{m}</span>)}<span className="text-[9px] bg-white text-navy px-1.5 py-0.5 rounded-full font-bold">{user.modules.length} modules</span></div>}
          </div>
          {user && <div className="bg-white/10 rounded-xl px-3 py-2 border border-white/10"><div className="text-[10px] font-bold tracking-widest uppercase text-white/70">Signed in as</div><div className="text-xs font-bold text-white">{user.dashboardLabel}</div><div className="text-[11px] text-white/60">{user.email} • {user.plan}</div><div className="mt-2 flex gap-1"><button onClick={()=> nav(user.dashboardPath)} className="flex-1 bg-white text-navy text-xs font-bold px-2 py-1.5 rounded-lg">My dashboard</button><button onClick={()=> nav('/login')} className="px-2 py-1.5 bg-white/10 text-white border border-white/20 rounded-lg text-xs font-bold">Switch</button></div></div>}
          <div className="text-[11px] text-white/50 leading-3 px-1">Only your dashboard modules are visible — no mix-ups. Sign in via <a href="/login" className="text-teal-300 underline">/login picker</a>.</div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6">
          {/* Separated dashboards — strictly per-auth modules */}
          <DashboardsNav loc={loc} setMobileOpen={setMobileOpen} />

          {navGroups.filter(g=> g.title!=='Dashboards').map(group=>(
            <div key={group.title}>
              <div className="px-3 mb-2 text-[10px] tracking-[0.14em] font-semibold text-white/50 uppercase">{group.title}</div>
              <div className="space-y-1">
                {group.items.filter(it=> !user || user.modules.includes(it.label) || it.label==='Dashboard').map((item:any)=>{
                  const active = loc.pathname===item.path || (item.path!=='/app' && loc.pathname.startsWith(item.path))
                  // strict: hide if not in allowedModules
                  if(user && !user.modules.includes(item.label)){
                    return null
                  }
                  return (
                    <NavLink key={item.path+item.label} to={item.path} onClick={()=>setMobileOpen(false)} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all", active? "bg-white text-navy font-semibold shadow-sm" : "text-white/75 hover:bg-white/10 hover:text-white")}>
                      <item.icon size={18} className={cn(active? "text-navy": "text-white/70")} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && <span className="text-[10px] bg-teal text-white px-1.5 py-0.5 rounded-full font-bold" aria-label={`${item.badge} pending`}>{item.badge}</span>}
                    </NavLink>
                  )
                })}
                {group.items.filter(it=> !user || user.modules.includes(it.label)).length===0 && (
                  <div className="px-3 py-2 text-xs text-white/40 flex items-center gap-1"><ShieldCheck size={12}/> No access — least privilege</div>
                )}
              </div>
            </div>
          ))}
          {/* Also render original Dashboards group (My Dashboard + All Dashboards) */}
          {(() => {
            const dGroup = navGroups.find(g=> g.title==='Dashboards')
            if(!dGroup) return null
            return (
              <div>
                <div className="px-3 mb-2 text-[10px] tracking-[0.14em] font-semibold text-white/50 uppercase">{dGroup.title}</div>
                <div className="space-y-1">
                  {dGroup.items.map((item:any)=>{
                    const active = loc.pathname===item.path
                    return (
                      <NavLink key={item.path+item.label} to={item.path} onClick={()=>setMobileOpen(false)} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all", active? "bg-white text-navy font-semibold shadow-sm" : "text-white/75 hover:bg-white/10 hover:text-white")}>
                        <item.icon size={18} className={cn(active? "text-navy": "text-white/70")} />
                        <span className="flex-1">{item.label}</span>
                        {item.badge && <span className="text-[10px] bg-teal text-white px-1.5 py-0.5 rounded-full font-bold">{item.badge}</span>}
                      </NavLink>
                    )
                  })}
                </div>
              </div>
            )
          })()}
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          {showInstall && (
            <div className="bg-white text-navy rounded-xl p-3 flex items-center gap-2">
              <Download size={14} className="text-teal"/>
              <div className="flex-1 min-w-0"><div className="text-xs font-bold">Install MIBO PWA</div><div className="text-[11px] text-muted leading-none">Offline POS • 1 tap • auto-sync</div></div>
              <button onClick={async()=>{ if(deferredPrompt){ deferredPrompt.prompt(); await deferredPrompt.userChoice; setShowInstall(false); setDeferredPrompt(null) } }} className="px-2.5 py-1 bg-navy text-white rounded-lg text-xs font-bold">Install</button>
              <button onClick={()=>setShowInstall(false)} className="p-1 hover:bg-soft rounded-lg" aria-label="Dismiss"><X size={12}/></button>
            </div>
          )}
          <div className="flex items-center justify-between text-xs text-white/60 px-2">
            <span className="flex items-center gap-1"><Wifi size={10}/>{offline? "Offline":"Online"} • {queueCount} queued</span>
            <button onClick={()=>{ const r=simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length); setLastSync(getLastSync()) }} className={cn("px-2 py-1 rounded-full font-bold border text-xs", offline? "bg-amber-500 text-white border-amber-600" : "bg-white/10 text-white border-white/20")}>{offline? `${queueCount} queued`:`Synced${lastSync? ' • '+new Date(lastSync).toLocaleTimeString():''}`}</button>
          </div>
          <div className="bg-teal/20 border border-teal/30 rounded-xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-navy font-bold text-xs" aria-hidden>{user ? user.initials : 'TA'}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold leading-none">{user ? user.name : 'Tola Adeyemi'}</div>
              <div className="text-xs text-white/60 truncate">{user ? `${user.role} • ${user.branch}` : `${role} • ${branch}`}</div>
            </div>
            <LogOut size={16} className="text-white/60 cursor-pointer hover:text-white" onClick={()=>{ logout(); nav('/login') }} aria-label="Sign out" />
          </div>
          {user && <div className="text-[11px] text-white/50 px-1">Login: <b className="text-white/80">{user.email}</b> • <button onClick={()=> nav('/login')} className="underline">Switch dashboard</button></div>}
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-navy text-white px-3 py-1 rounded-lg text-sm z-50">Skip to content</a>
        <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] px-4 lg:px-6 py-3 flex items-center gap-3 lg:gap-6">
          <button onClick={()=>setMobileOpen(true)} className="lg:hidden p-2 hover:bg-soft rounded-lg" aria-label="Open menu"><Menu size={20}/></button>
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Building2 size={16} className="text-muted" aria-hidden />
              <span className="text-muted">Branch:</span>
              <select value={branch} onChange={e=>setBranch(e.target.value)} className="bg-soft border border-[#E5E7EB] rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink" aria-label="Branch selector">
                <option>Ikeja Mall • Till 01</option>
                <option>Lekki Phase 1 • Till 02</option>
                <option>Yaba Outlet • Till 01</option>
                <option>Bakery Central • Production</option>
              </select>
              <span className={cn("inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium", offline? "bg-amber-50 text-amber-700 border-amber-200":"bg-[#E6F7F4] text-teal-700 border-teal-100")}>
                {offline? <WifiOff size={12}/>: <Wifi size={12}/>} {offline? `${queueCount} queued • Offline`:`Synced${lastSync? ' • '+new Date(lastSync).toLocaleTimeString():''}`} • {branch}
              </span>
            </div>
          </div>

          <PerfBadge />
          <div className="flex-1 flex items-center justify-end gap-2 lg:gap-3">
            <button onClick={()=>setShowSearch(true)} className="hidden lg:flex items-center gap-2 flex-1 max-w-[420px] pl-9 pr-3 py-2.5 bg-soft border border-[#E5E7EB] rounded-xl text-sm text-muted hover:bg-white text-left relative">
              <Search size={16} className="absolute left-3 text-muted" />
              Search products, invoices, customers…
              <span className="ml-auto text-xs bg-white border px-1.5 py-0.5 rounded">⌘K</span>
            </button>
            <button onClick={()=>setShowSearch(true)} className="lg:hidden p-2 bg-soft border rounded-xl" aria-label="Search"><Search size={18}/></button>

            <div className="relative">
              <button onClick={()=>setShowNotifs(v=>!v)} className="relative p-2.5 bg-soft border border-[#E5E7EB] rounded-xl hover:bg-white transition" aria-label="Notifications, 4 new">
                <Bell size={18} className="text-ink" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-[11px] font-bold rounded-full flex items-center justify-center">4</span>
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-[380px] bg-white border rounded-2xl shadow-2xl overflow-hidden z-50">
                  <div className="p-4 border-b flex justify-between"><span className="font-bold text-navy">Notifications</span><span className="text-xs bg-danger text-white px-2 py-1 rounded-full">4 new</span></div>
                  <div className="max-h-[360px] overflow-auto divide-y">
                    {[
                      {t:'Expiring in 7d', d:'Pharmacy batch PH31-B02 • 18 units • Yaba', c:'bg-red-50 text-danger'},
                      {t:'PO needs approval', d:'PO-3021 • ₦450k • Bakery • by Seyi', c:'bg-amber-50 text-amber'},
                      {t:'Receivable overdue', d:'Bulk Mart • ₦312k • due today', c:'bg-amber-50 text-amber'},
                      {t:'Stock transferred', d:'ST-401 Ikeja→Lekki arrived • ledger posted', c:'bg-[#E6F7F4] text-teal'},
                    ].map(n=>(
                      <div key={n.t} className="p-3 flex gap-3 hover:bg-soft/50 cursor-pointer"><div className={`w-2 h-2 rounded-full mt-2 ${n.c}`}/><div><div className="text-sm font-semibold text-navy">{n.t}</div><div className="text-xs text-muted">{n.d}</div></div></div>
                    ))}
                  </div>
                  <div className="p-3 flex gap-2"><button className="flex-1 py-2 bg-navy text-white rounded-xl text-sm font-semibold">View all</button><button onClick={()=>setShowNotifs(false)} className="px-4 py-2 border rounded-xl text-sm">Close</button></div>
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2 pl-3 border-l">
              <Zap size={16} className="text-teal" />
              <span className="text-xs font-medium text-muted">Shift open • 06:42 • F2 → POS • Ctrl+1..4 branch</span>
            </div>
          </div>
        </header>

        {showSearch && (
          <div className="fixed inset-0 z-50 p-4 flex items-start justify-center pt-[12vh]">
            <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={()=>setShowSearch(false)}/>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] overflow-hidden">
              <div className="p-4 border-b flex items-center gap-3">
                <Search size={18} className="text-muted"/>
                <input autoFocus placeholder="Search products, invoices (INV-...), customers, suppliers, employees…" className="flex-1 outline-none text-sm" />
                <span className="text-xs bg-soft border px-2 py-1 rounded-lg">ESC</span>
              </div>
              <div className="p-2 max-h-[400px] overflow-auto">
                <div className="text-xs font-bold uppercase tracking-wide text-muted px-3 py-2">Quick actions</div>
                {[
                  {k:'G', label:'Go to POS — F2', action:()=>{setShowSearch(false); nav('/app/pos')}},
                  {k:'P', label:'New product', action:()=>{setShowSearch(false); nav('/app/products')}},
                  {k:'I', label:'Receive stock (GRN)', action:()=>{setShowSearch(false); nav('/app/inventory')}},
                  {k:'S', label:'Customer statement — Bulk Mart Ltd', action:()=>{setShowSearch(false); nav('/app/crm')}},
                ].map(r=>(
                  <button key={r.label} onClick={r.action} className="w-full text-left px-3 py-2.5 hover:bg-soft rounded-xl flex items-center gap-3 text-sm"><span className="w-6 h-6 bg-navy text-white rounded-lg flex items-center justify-center text-xs">{r.k}</span>{r.label}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        <main id="main" className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>

        <footer className="px-6 py-3 text-xs text-muted border-t bg-white flex items-center justify-between">
          <span>© 2026 Manab Technologies • MANAB-IBO v0.1.0 • Tenant-scoped • Audit-logged • Correlation ID on every request • <span className="hidden lg:inline">Ledger-first • RLS + composite FKs defence in depth</span></span>
          <span className="hidden md:inline">Role: <b>{role}</b> • Branch: <b>{branch}</b> • <a className="text-teal font-medium hover:underline" href="/docs/MANAB-IBO_Blueprint.pdf" target="_blank">Blueprint PDF</a> • <a className="text-teal font-medium hover:underline" href="/manifest.json" target="_blank">Manifest</a></span>
        </footer>
      </div>
    </div>
  )
}
