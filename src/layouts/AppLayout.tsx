import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import {
  LayoutDashboard, ShoppingCart, Package, Boxes, Truck, Users, Wallet, UsersRound,
  ChefHat, MapPinned, RefreshCw, BarChart3, Settings, Bell, Search, Menu, X,
  Building2, ShieldCheck, CreditCard, LogOut, ChevronDown, Zap, Wifi, WifiOff,
  WifiIcon, ClipboardCheck, Layers, BellRing, Server, Download, AlertTriangle
} from 'lucide-react'
import { cn } from '../lib/utils'
import PerfBadge from '../components/PerfBadge'
import { loadQueue, simulateSync, getLastSync } from '../lib/idempotency'

const navGroups = [
  {
    title: 'Operations',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/app' },
      { icon: ShoppingCart, label: 'POS Terminal', path: '/app/pos', badge: 'Live' },
      { icon: Package, label: 'Products', path: '/app/products' },
      { icon: Boxes, label: 'Inventory', path: '/app/inventory' },
      { icon: Truck, label: 'Procurement', path: '/app/procurement' },
      { icon: ClipboardCheck, label: 'Warehouse Bins', path: '/app/inventory' },
    ]
  },
  {
    title: 'Business',
    items: [
      { icon: Users, label: 'Customers & CRM', path: '/app/crm' },
      { icon: Wallet, label: 'Finance', path: '/app/finance' },
      { icon: UsersRound, label: 'HR & Payroll', path: '/app/hr' },
      { icon: CreditCard, label: 'Commissions', path: '/app/commissions' },
    ]
  },
  {
    title: 'Supply Chain',
    items: [
      { icon: ChefHat, label: 'Bakery / Production', path: '/app/bakery' },
      { icon: MapPinned, label: 'Logistics & Waybill', path: '/app/logistics' },
      { icon: RefreshCw, label: 'Returns', path: '/app/returns' },
      { icon: Building2, label: 'Branches', path: '/app/branches' },
      { icon: Wifi, label: 'Offline Queue', path: '/app/offline', badge: '3' },
    ]
  },
  {
    title: 'Intelligence',
    items: [
      { icon: BarChart3, label: 'Analytics', path: '/app/analytics' },
      { icon: Layers, label: 'Stock Ledger', path: '/app/inventory' },
      { icon: ShieldCheck, label: 'Audit & Security', path: '/app/audit' },
      { icon: Server, label: 'Platform', path: '/app/platform', adminOnly: true },
      { icon: Settings, label: 'Settings', path: '/app/settings' },
    ]
  },
]

const roles = ['Owner','Manager','Cashier','Accountant','Warehouse Mgr','Inventory Mgr','Marketer']

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [branch, setBranch] = useState('Ikeja Mall • Till 01')
  const [role, setRole] = useState('Owner')
  const [offline, setOffline] = useState(!navigator.onLine)
  const [showNotifs, setShowNotifs] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstall, setShowInstall] = useState(false)
  const [queueCount, setQueueCount] = useState(()=> loadQueue().filter(q=> q.status==='pending'||q.status==='retrying').length)
  const [lastSync, setLastSync] = useState(()=> getLastSync())
  const loc = useLocation()
  const nav = useNavigate()

  // Offline + PWA + queue sync
  useEffect(()=>{
    const goOnline = ()=> { setOffline(false); const r = simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length); setLastSync(getLastSync()); if(r.synced>0) console.log(`[MIBO sync] ${r.synced} synced`) }
    const goOffline = ()=> setOffline(true)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    const id = setInterval(()=> { setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length) }, 2000)
    // PWA install prompt
    const onBeforeInstall = (e:any)=> { e.preventDefault(); setDeferredPrompt(e); setShowInstall(true) }
    window.addEventListener('beforeinstallprompt', onBeforeInstall as any)
    return ()=> { window.removeEventListener('online', goOnline); window.removeEventListener('offline', goOffline); window.removeEventListener('beforeinstallprompt', onBeforeInstall as any); clearInterval(id) }
  },[])

  // Keyboard E2E — POS focus, suspend, search, branch switch
  useEffect(()=>{
    const onK = (e: KeyboardEvent)=> {
      if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); setShowSearch(true)}
      if(e.key==='F2'){ e.preventDefault(); nav('/app/pos')}
      if(e.key==='F4'){ e.preventDefault(); // suspend
        const evt = new CustomEvent('mibo:suspend'); window.dispatchEvent(evt)
      }
      if(e.key==='Escape' && showSearch) setShowSearch(false)
      // Branch switch: Ctrl+1..4
      if((e.ctrlKey||e.metaKey) && ['1','2','3','4'].includes(e.key)) {
        const branches = ['Ikeja Mall • Till 01','Lekki Phase 1 • Till 02','Yaba Outlet • Till 01','Bakery Central • Production']
        const idx = parseInt(e.key)-1
        if(branches[idx]) { e.preventDefault(); setBranch(branches[idx]) }
      }
    }
    window.addEventListener('keydown', onK)
    return ()=> window.removeEventListener('keydown',onK)
  },[nav, showSearch])

  return (
    <div className="min-h-screen bg-soft flex">
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={()=>setMobileOpen(false)} />}
      {/* Sidebar */}
      <aside className={cn("fixed lg:sticky top-0 left-0 z-40 h-screen w-[280px] bg-navy text-white flex flex-col transition-transform lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={()=>nav('/')}>
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden">
              <img src="/assets/primary-logo.png" alt="MIBO" className="w-10 h-10 object-contain rounded-xl" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight leading-none text-[15px]">MANAB-IBO</div>
              <div className="text-[10px] tracking-[0.14em] text-teal-400 font-semibold">INTELLIGENT OPERATIONS</div>
            </div>
          </div>
          <button onClick={()=>setMobileOpen(false)} className="lg:hidden p-1.5 hover:bg-white/10 rounded-lg"><X size={18}/></button>
        </div>

        <div className="px-4 py-4 space-y-2">
          <div className="bg-white/10 backdrop-blur rounded-xl p-3 flex items-center justify-between border border-white/10 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center text-white font-bold text-xs">BM</div>
              <div>
                <div className="text-xs font-semibold">Bulk Mart Ikeja</div>
                <div className="text-[11px] text-white/60">Pro Plan • 4 branches</div>
              </div>
            </div>
            <ChevronDown size={14} className="text-white/60" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-widest uppercase font-semibold text-white/60">Role view:</span>
            <select value={role} onChange={e=>setRole(e.target.value)} className="flex-1 bg-white text-navy rounded-lg px-2 py-1 text-xs font-bold">
              {roles.map(r=><option key={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6">
          {navGroups.map(group=>(
            <div key={group.title}>
              <div className="px-3 mb-2 text-[10px] tracking-[0.14em] font-semibold text-white/50 uppercase">{group.title}</div>
              <div className="space-y-1">
                {group.items.filter(it=> !(it as any).adminOnly || role==='Owner').map((item:any)=>{
                  const active = loc.pathname===item.path || (item.path!=='/app' && loc.pathname.startsWith(item.path))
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
          ))}
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          {showInstall && (
            <div className="bg-white text-navy rounded-xl p-3 flex items-center gap-2">
              <Download size={14} className="text-teal"/>
              <div className="flex-1 min-w-0"><div className="text-xs font-bold">Install MIBO PWA</div><div className="text-[11px] text-muted leading-none">Offline POS • 1 tap • auto-sync</div></div>
              <button onClick={async()=>{ if(deferredPrompt){ deferredPrompt.prompt(); const r = await deferredPrompt.userChoice; setShowInstall(false); setDeferredPrompt(null) } }} className="px-2.5 py-1 bg-navy text-white rounded-lg text-xs font-bold">Install</button>
              <button onClick={()=>setShowInstall(false)} className="p-1 hover:bg-soft rounded-lg"><X size={12}/></button>
            </div>
          )}
          <div className="flex items-center justify-between text-xs text-white/60 px-2">
            <span className="flex items-center gap-1"><Wifi size={10}/>{offline? "Offline":"Online"} • {queueCount} queued</span>
            <button onClick={()=>{ const r=simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length); setLastSync(getLastSync()) }} className={cn("px-2 py-1 rounded-full font-bold border text-xs", offline? "bg-amber-500 text-white border-amber-600" : "bg-white/10 text-white border-white/20")}>{offline? `${queueCount} queued`:`Synced ${lastSync? new Date(lastSync).toLocaleTimeString(): ''}`}</button>
          </div>
          <div className="bg-teal/20 border border-teal/30 rounded-xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-navy font-bold text-xs">TA</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold leading-none">Tola Adeyemi</div>
              <div className="text-xs text-white/60">{role} • Ikeja Mall</div>
            </div>
            <LogOut size={16} className="text-white/60 cursor-pointer hover:text-white" onClick={()=>nav('/login')} />
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] px-4 lg:px-6 py-3 flex items-center gap-3 lg:gap-6">
          <button onClick={()=>setMobileOpen(true)} className="lg:hidden p-2 hover:bg-soft rounded-lg"><Menu size={20}/></button>
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Building2 size={16} className="text-muted" />
              <span className="text-muted">Branch:</span>
              <select value={branch} onChange={e=>setBranch(e.target.value)} className="bg-soft border border-[#E5E7EB] rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink">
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
            <button onClick={()=>setShowSearch(true)} className="lg:hidden p-2 bg-soft border rounded-xl"><Search size={18}/></button>

            <div className="relative">
              <button onClick={()=>setShowNotifs(v=>!v)} className="relative p-2.5 bg-soft border border-[#E5E7EB] rounded-xl hover:bg-white transition">
                <Bell size={18} className="text-ink" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-[11px] font-bold rounded-full flex items-center justify-center">4</span>
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-[380px] bg-white border rounded-2xl shadow-2xl overflow-hidden z-50">
                  <div className="p-4 border-b flex justify-between"><span className="font-bold text-navy">Notifications</span><span className="text-xs bg-danger text-white px-2 py-1 rounded-full">4 new</span></div>
                  <div className="max-h-[360px] overflow-auto divide-y">
                    {[
                      {t:'Expiring in 7d', d:'Pharmacy batch PH31-B02 • 18 units', c:'bg-red-50 text-danger'},
                      {t:'PO needs approval', d:'PO-3021 • ₦450k • Bakery • by Seyi', c:'bg-amber-50 text-amber'},
                      {t:'Receivable overdue', d:'Bulk Mart • ₦312k • due today', c:'bg-amber-50 text-amber'},
                      {t:'Stock transferred', d:'ST-401 Ikeja→Lekki arrived', c:'bg-[#E6F7F4] text-teal'},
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
              <span className="text-xs font-medium text-muted">Shift open • 06:42 • F2 → POS</span>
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

        <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>

        <footer className="px-6 py-3 text-xs text-muted border-t bg-white flex items-center justify-between">
          <span>© 2026 Manab Technologies • MANAB-IBO v0.1.0 • Tenant-scoped • Audit-logged • Correlation ID on every request</span>
          <span className="hidden md:inline">Role: <b>{role}</b> • Branch: <b>{branch}</b> • <a className="text-teal font-medium hover:underline" href="/docs/MANAB-IBO_Blueprint.pdf" target="_blank">Blueprint PDF</a></span>
        </footer>
      </div>
    </div>
  )
}
