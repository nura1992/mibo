import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect, useMemo } from 'react'
import {
  LayoutDashboard, ShoppingCart, Package, Boxes, Truck, Users, Wallet, UsersRound,
  ChefHat, MapPinned, RefreshCw, BarChart3, Settings, Bell, Search, Menu, X,
  Building2, ShieldCheck, CreditCard, LogOut, ChevronDown, ChevronRight, Zap, Wifi, WifiOff,
  ClipboardCheck, Layers, Server, Download, Store, LayoutGrid, PanelLeftClose, PanelLeftOpen, ChevronsUpDown,
  MoreHorizontal, ArrowRight, Sparkles, KeyRound, LogIn
} from 'lucide-react'
import { cn } from '../lib/utils'
import PerfBadge from '../components/PerfBadge'
import { loadQueue, simulateSync, getLastSync } from '../lib/idempotency'
import { useRole } from '../context/RoleContext'
import { useAuth } from '../context/AuthContext'
import { sidebarConfigs, getSidebarConfig } from './sidebars'

// Still keep a thin list for Owners who can switch
const switchDashboardItems = [
  { label: 'Owner — Consolidated', path: '/app/dashboards/owner' },
  { label: 'Owner — Supermarket & Mall', path: '/app/dashboards/owner/supermarket-mall' },
  { label: 'Manager — Supermarket', path: '/app/dashboards/manager/supermarket-mall' },
  { label: 'Cashier — POS', path: '/app/dashboards/cashier' },
  { label: 'Accountant', path: '/app/dashboards/accountant' },
  { label: 'Warehouse', path: '/app/dashboards/warehouse' },
  { label: 'Inventory', path: '/app/dashboards/inventory' },
  { label: 'Marketer', path: '/app/dashboards/marketer' },
  { label: 'Bakery', path: '/app/dashboards/bakery' },
  { label: 'Platform', path: '/app/dashboards/platform' },
]

export default function AppLayout() {
  const { role, branch, setBranch } = useRole()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(()=> {
    try { return localStorage.getItem('mibo-sidebar-collapsed')==='1' } catch { return false }
  })
  const [offline, setOffline] = useState(!navigator.onLine)
  const [showNotifs, setShowNotifs] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [showSwitch, setShowSwitch] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstall, setShowInstall] = useState(false)
  const [queueCount, setQueueCount] = useState(()=> loadQueue().filter(q=> q.status==='pending'||q.status==='retrying').length)
  const [lastSync, setLastSync] = useState(()=> getLastSync())
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({})
  const loc = useLocation()
  const nav = useNavigate()

  const sidebar = useMemo(()=> getSidebarConfig(user?.id, role), [user?.id, role])

  // persist collapsed
  useEffect(()=> {
    try { localStorage.setItem('mibo-sidebar-collapsed', collapsed ? '1' : '0') } catch {}
  }, [collapsed])

  // default open groups based on config (all open initially)
  useEffect(()=> {
    const init: Record<string, boolean> = {}
    sidebar.groups.forEach(g=> init[g.title]= true)
    setOpenGroups(init)
  }, [sidebar.id])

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

  // auto close mobile on route change
  useEffect(()=> { setMobileOpen(false) }, [loc.pathname])

  const toggleGroup = (title: string) => setOpenGroups(s=> ({...s, [title]: !s[title]}))

  const SidebarContent = ({ isMobile }: { isMobile?: boolean }) => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-3 py-4 border-b border-white/10 flex items-center gap-3 shrink-0">
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden shrink-0">
          <img src="/assets/primary-logo.png" alt="MIBO" className="w-9 h-9 object-contain" />
        </div>
        {!collapsed && !isMobile && (
          <div className="flex-1 min-w-0">
            <div className="font-extrabold tracking-tight leading-none text-[13px]">MANAB-IBO</div>
            <div className="text-[10px] tracking-[0.12em] text-white/60 font-semibold truncate">{sidebar.dashboardShort.toUpperCase()} • {user?.plan || 'Workspace'}</div>
          </div>
        )}
        {isMobile ? (
          <button onClick={()=>setMobileOpen(false)} className="ml-auto p-2 hover:bg-white/10 rounded-xl" aria-label="Close"><X size={18}/></button>
        ) : (
          <button onClick={()=>setCollapsed(c=>!c)} className="ml-auto hidden lg:flex p-2 hover:bg-white/10 rounded-xl text-white/70" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {collapsed ? <PanelLeftOpen size={16}/> : <PanelLeftClose size={16}/>}
          </button>
        )}
        {isMobile && !collapsed && (
          <div className="flex-1 min-w-0">
            <div className="font-extrabold tracking-tight leading-none text-[13px]">MANAB-IBO</div>
            <div className="text-[10px] tracking-[0.12em] text-white/60 font-semibold">{sidebar.dashboardShort}</div>
          </div>
        )}
      </div>

      {/* Dashboard Hero — dedicated per sidebar */}
      <div className="px-3 py-3 shrink-0">
        <div className={cn("rounded-2xl p-3 border border-white/10 relative overflow-hidden", sidebar.accentSoft.replace('bg-', 'bg-').replace('/10','/15'), "bg-white/5")}>
          <div className={cn("absolute inset-0 opacity-[0.08]", sidebar.accent)} />
          <div className="relative flex items-start gap-3">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0", sidebar.accent)}>
              <sidebar.icon size={16}/>
            </div>
            {(!collapsed || isMobile) && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-black leading-tight">{sidebar.dashboardLabel}</div>
                <div className="text-[11px] leading-snug text-white/60 line-clamp-2 mt-0.5">{sidebar.heroDesc}</div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="text-[10px] bg-white text-navy px-2 py-1 rounded-full font-bold">{user?.modules.length || 0} modules</span>
                  <span className={cn("text-[10px] px-2 py-1 rounded-full font-bold text-white", sidebar.accent)}>{user?.role || role}</span>
                </div>
              </div>
            )}
          </div>
          {(!collapsed || isMobile) && user && (
            <div className="relative mt-3 flex gap-1.5">
              <button onClick={()=> nav(user.dashboardPath)} className="flex-1 bg-white text-navy text-xs font-bold px-2.5 py-2 rounded-xl flex items-center justify-center gap-1 hover:bg-soft">
                <Sparkles size={12}/> Open
              </button>
              <button onClick={()=> setShowSwitch(v=>!v)} className="px-2.5 py-2 bg-white/10 border border-white/15 text-white rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-white/15">
                <ChevronsUpDown size={12}/> Switch {showSwitch ? <ChevronDown size={12}/> : <ChevronRight size={12}/>}
              </button>
            </div>
          )}
          {/* Switch dropdown */}
          {showSwitch && (!collapsed || isMobile) && (
            <div className="relative mt-2 bg-white text-navy rounded-xl border shadow-xl overflow-hidden">
              <div className="px-3 py-2 text-[10px] font-bold tracking-widest uppercase text-muted border-b bg-soft/50">Switch dashboard</div>
              <div className="max-h-[220px] overflow-auto p-1">
                {switchDashboardItems.map(it=>(
                  <button key={it.path} onClick={()=> { setShowSwitch(false); nav(it.path)}} className={cn("w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-soft flex items-center justify-between", user?.dashboardPath===it.path && "bg-navy text-white hover:bg-navy")}>
                    <span className="font-medium truncate">{it.label}</span>
                    {user?.dashboardPath===it.path ? <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full">current</span> : <ArrowRight size={12} className="text-muted"/>}
                  </button>
                ))}
              </div>
              <div className="p-2 border-t bg-soft/30">
                <button onClick={()=> nav('/login')} className="w-full py-2 bg-navy text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1"><LogIn size={12}/> Go to login picker →</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tenant mini */}
      {(!collapsed || isMobile) && (
        <div className="px-3 pb-2">
          <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 flex items-center gap-2.5">
            <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-[11px]", user?.color || 'bg-teal')}>{user?.initials || 'BM'}</div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate leading-none">{user?.tenant || 'Bulk Mart Ikeja'}</div>
              <div className="text-[11px] text-white/50 truncate">{user?.branch || branch} • bulkmart.ng</div>
            </div>
            <div className={cn("w-2 h-2 rounded-full", offline ? 'bg-amber-400' : 'bg-emerald-400')} title={offline? 'Offline' : 'Online'} />
          </div>
        </div>
      )}

      {/* Nav */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-5 scrollbar-thin scrollbar-thumb-white/10">
        {sidebar.groups.map(group=>{
          const isOpen = openGroups[group.title] ?? true
          return (
            <div key={group.title}>
              {(!collapsed || isMobile) ? (
                <button onClick={()=> toggleGroup(group.title)} className="w-full flex items-center justify-between px-2.5 mb-1.5 text-[10px] tracking-[0.14em] font-semibold text-white/40 uppercase hover:text-white/70">
                  <span>{group.title}</span>
                  {group.items.length>3 && (isOpen ? <ChevronDown size={12}/> : <ChevronRight size={12}/>)}
                </button>
              ) : (
                <div className="px-1 mb-1 h-px bg-white/10" />
              )}
              {(isOpen || collapsed && !isMobile) && (
                <div className="space-y-1">
                  {group.items.map(item=>{
                    // strict filter: if user missing module, still show but dim? But sidebar is already per-dashboard filtered, so all items are allowed.
                    // Extra guard: if user exists and label not in user.modules and label !== 'Dashboard'/'All Dashboards', skip
                    const labelForCheck = item.label === 'My Dashboard' || item.label === 'All Dashboards' ? 'Dashboard' : item.label
                    if(user && labelForCheck !== 'Dashboard' && !user.modules.includes(labelForCheck)) return null
                    const active = loc.pathname===item.path || (item.path !== '/app' && item.path !== '/app/dashboards' && loc.pathname.startsWith(item.path))
                    const collapsedOnly = collapsed && !isMobile
                    return (
                      <NavLink
                        key={item.path+item.label}
                        to={item.path}
                        title={collapsedOnly ? item.label : undefined}
                        className={cn(
                          "group flex items-center gap-3 rounded-xl text-sm transition-all relative",
                          collapsedOnly ? "justify-center p-2.5" : "px-3 py-2.5",
                          active ? "bg-white text-navy font-semibold shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        {active && !collapsedOnly && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-teal rounded-r-full" />}
                        <item.icon size={18} className={cn("shrink-0", active ? "text-navy" : collapsedOnly ? "text-white/80" : "text-white/60 group-hover:text-white")} />
                        {!collapsedOnly && (
                          <>
                            <span className="flex-1 truncate">{item.label}</span>
                            {item.badge && <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-bold", active ? "bg-teal text-white" : "bg-white/15 text-white")}>{item.badge}</span>}
                          </>
                        )}
                      </NavLink>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}

        {/* Mobile extra: link to all dashboards */}
        {(!collapsed || isMobile) && (
          <div className="pt-2 border-t border-white/10">
            <div className="px-2.5 mb-1.5 text-[10px] tracking-[0.14em] font-semibold text-white/30 uppercase">Quick</div>
            <button onClick={()=> nav('/app/dashboards')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/70 hover:bg-white/10 hover:text-white">
              <LayoutGrid size={18}/> <span className="flex-1 text-left">All Dashboards — Hub</span> <ArrowRight size={14} className="opacity-40"/>
            </button>
            <button onClick={()=> nav('/login')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/70 hover:bg-white/10 hover:text-white">
              <KeyRound size={18}/> <span className="flex-1 text-left">Login picker</span> <LogIn size={14} className="opacity-40"/>
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-white/10 space-y-2 shrink-0 bg-navy/50">
        {showInstall && (!collapsed || isMobile) && (
          <div className="bg-white text-navy rounded-xl p-3 flex items-center gap-2">
            <Download size={14} className="text-teal"/>
            <div className="flex-1 min-w-0"><div className="text-xs font-bold">Install MIBO PWA</div><div className="text-[11px] text-muted leading-none">Offline POS • 1 tap • auto-sync</div></div>
            <button onClick={async()=>{ if(deferredPrompt){ deferredPrompt.prompt(); await deferredPrompt.userChoice; setShowInstall(false); setDeferredPrompt(null) } }} className="px-2.5 py-1 bg-navy text-white rounded-lg text-xs font-bold">Install</button>
            <button onClick={()=>setShowInstall(false)} className="p-1 hover:bg-soft rounded-lg"><X size={12}/></button>
          </div>
        )}
        {(!collapsed || isMobile) && (
          <div className="flex items-center justify-between text-xs text-white/50 px-1">
            <span className="flex items-center gap-1.5"><Wifi size={12} className={offline ? 'text-amber-400' : 'text-emerald-400'}/>{offline? `${queueCount} queued` : 'Online'} • {queueCount} queued</span>
            <button onClick={()=>{ const r=simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length); setLastSync(getLastSync()) }} className={cn("px-2 py-1 rounded-full font-bold border text-[11px]", offline? "bg-amber-500 text-white border-amber-600" : "bg-white/10 text-white border-white/15")}>
              {offline? 'Sync' : `Synced ${lastSync? '• '+new Date(lastSync).toLocaleTimeString() : ''}`}
            </button>
          </div>
        )}
        <div className={cn("flex items-center gap-3 rounded-xl p-2.5", collapsed && !isMobile ? "justify-center bg-white/5" : "bg-white/5 border border-white/10")}>
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-navy font-bold text-xs shrink-0">{user ? user.initials : 'TA'}</div>
          {(!collapsed || isMobile) && (
            <>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold leading-none truncate">{user ? user.name : 'Tola Adeyemi'}</div>
                <div className="text-xs text-white/60 truncate">{user ? `${user.role} • ${user.branch.split('•')[0]}` : `${role} • ${branch}`}</div>
              </div>
              <button onClick={()=>{ logout(); nav('/login') }} className="p-2 hover:bg-white/10 rounded-xl text-white/60 hover:text-white" aria-label="Sign out">
                <LogOut size={16}/>
              </button>
            </>
          )}
        </div>
        {(!collapsed || isMobile) && user && (
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] text-white/40 truncate">{user.email}</span>
            <button onClick={()=> nav('/login')} className="text-[11px] text-white/70 underline hover:text-white">Switch</button>
          </div>
        )}
        {collapsed && !isMobile && (
          <button onClick={()=>{ logout(); nav('/login') }} className="w-full p-2 hover:bg-white/10 rounded-xl text-white/50 flex justify-center" title="Sign out"><LogOut size={16}/></button>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-soft flex">
      {/* Desktop sidebar */}
      <aside className={cn(
        "hidden lg:flex sticky top-0 h-screen flex-col bg-navy text-white shrink-0 transition-all duration-200 z-30",
        collapsed ? "w-[72px]" : "w-[268px]"
      )}>
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-40 lg:hidden" onClick={()=>setMobileOpen(false)} />}
      <aside className={cn(
        "fixed lg:hidden top-0 left-0 z-50 h-screen w-[300px] bg-navy text-white flex flex-col transition-transform duration-200",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <SidebarContent isMobile />
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-navy text-white px-3 py-1 rounded-lg text-sm z-50">Skip to content</a>

        {/* Topbar — responsive per dashboard */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] px-3 lg:px-5 py-2.5 flex items-center gap-2 lg:gap-4">
          <button onClick={()=>setMobileOpen(true)} className="lg:hidden p-2.5 hover:bg-soft rounded-xl border" aria-label="Open menu"><Menu size={18}/></button>
          <button onClick={()=>setCollapsed(c=>!c)} className="hidden lg:flex p-2 hover:bg-soft rounded-xl border" aria-label="Toggle sidebar">{collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}</button>

          <div className="hidden md:flex items-center gap-2 text-sm min-w-0">
            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0", sidebar.accent)}>
              <sidebar.icon size={16}/>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-black leading-none truncate">{sidebar.dashboardLabel}</div>
              <div className="text-[11px] text-muted truncate hidden xl:block">{user?.branch || branch} • {user?.modules.length} modules</div>
            </div>
            <span className="hidden lg:inline-flex ml-2 text-[11px] bg-soft border px-2 py-1 rounded-full font-bold text-navy">{user?.dashboardShort || role}</span>
          </div>

          {/* Branch selector — hide for Cashier/Marketer minimal */}
          <div className="hidden xl:flex items-center gap-2">
            {(sidebar.id !== 'cashier' && sidebar.id !== 'marketer') && (
              <>
                <span className="text-xs text-muted">Branch:</span>
                <select value={branch} onChange={e=>setBranch(e.target.value)} className="bg-soft border border-[#E5E7EB] rounded-xl px-2.5 py-1.5 text-sm font-medium text-ink max-w-[180px]" aria-label="Branch selector">
                  <option>Ikeja Mall • Till 01</option>
                  <option>Lekki Phase 1 • Till 02</option>
                  <option>Yaba Outlet • Till 01</option>
                  <option>Bakery Central • Production</option>
                </select>
              </>
            )}
            <span className={cn("hidden lg:inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium", offline? "bg-amber-50 text-amber-700 border-amber-200":"bg-[#E6F7F4] text-teal-700 border-teal-100")}>
              {offline? <WifiOff size={12}/>: <Wifi size={12}/>} {offline? `${queueCount} queued • Offline`:`Synced${lastSync? ' • '+new Date(lastSync).toLocaleTimeString():''}`}
            </span>
          </div>

          <PerfBadge />

          <div className="flex-1 flex items-center justify-end gap-1.5 lg:gap-2">
            <button onClick={()=>setShowSearch(true)} className="hidden lg:flex items-center gap-2 flex-1 max-w-[360px] pl-9 pr-3 py-2 bg-soft border border-[#E5E7EB] rounded-xl text-sm text-muted hover:bg-white text-left relative">
              <Search size={16} className="absolute left-3 text-muted" />
              Search {sidebar.dashboardShort}…
              <span className="ml-auto text-xs bg-white border px-1.5 py-0.5 rounded">⌘K</span>
            </button>
            <button onClick={()=>setShowSearch(true)} className="lg:hidden p-2.5 bg-soft border rounded-xl" aria-label="Search"><Search size={18}/></button>

            <div className="relative">
              <button onClick={()=>setShowNotifs(v=>!v)} className="relative p-2.5 bg-soft border border-[#E5E7EB] rounded-xl hover:bg-white transition" aria-label="Notifications, 4 new">
                <Bell size={18} className="text-ink" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-[11px] font-bold rounded-full flex items-center justify-center">4</span>
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-[92vw] max-w-[380px] bg-white border rounded-2xl shadow-2xl overflow-hidden z-50">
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

            <div className="hidden md:flex items-center gap-2 pl-2 border-l">
              <Zap size={16} className="text-teal" />
              <span className="text-xs font-medium text-muted hidden xl:inline">Shift open • F2 → POS • Ctrl+1..4 branch</span>
              <span className="text-xs font-medium text-muted xl:hidden">F2 POS</span>
            </div>
          </div>
        </header>

        {showSearch && (
          <div className="fixed inset-0 z-50 p-4 flex items-start justify-center pt-[10vh]">
            <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={()=>setShowSearch(false)}/>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] overflow-hidden">
              <div className="p-4 border-b flex items-center gap-3">
                <Search size={18} className="text-muted"/>
                <input autoFocus placeholder={`Search ${sidebar.dashboardLabel} — products, invoices, customers…`} className="flex-1 outline-none text-sm" />
                <span className="text-xs bg-soft border px-2 py-1 rounded-lg">ESC</span>
              </div>
              <div className="p-2 max-h-[400px] overflow-auto">
                <div className="text-xs font-bold uppercase tracking-wide text-muted px-3 py-2">Quick actions — {sidebar.dashboardShort}</div>
                {[
                  {k:'G', label:'Go to POS — F2', action:()=>{setShowSearch(false); nav('/app/pos')}},
                  {k:'P', label:'View products', action:()=>{setShowSearch(false); nav('/app/products')}},
                  {k:'I', label:'Inventory ledger', action:()=>{setShowSearch(false); nav('/app/inventory')}},
                  {k:'D', label:'Go to my dashboard', action:()=>{setShowSearch(false); nav(user?.dashboardPath || '/app')}},
                ].map(r=>(
                  <button key={r.label} onClick={r.action} className="w-full text-left px-3 py-2.5 hover:bg-soft rounded-xl flex items-center gap-3 text-sm"><span className="w-6 h-6 bg-navy text-white rounded-lg flex items-center justify-center text-xs">{r.k}</span>{r.label}</button>
                ))}
                {sidebar.id!=='cashier' && (
                  <div className="mt-2 p-2 bg-soft rounded-xl text-xs text-muted">Only modules in <b>{sidebar.dashboardLabel}</b> are searchable. Current modules: {user?.modules.join(' • ')}</div>
                )}
              </div>
            </div>
          </div>
        )}

        <main id="main" className="flex-1 p-3 lg:p-6 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>

        <footer className="px-3 lg:px-6 py-3 text-xs text-muted border-t bg-white flex flex-col lg:flex-row gap-2 lg:items-center justify-between">
          <span className="leading-tight">© 2026 Manab • MANAB-IBO v0.1.0 • Tenant-scoped • Audit-logged • <span className="hidden lg:inline">Ledger-first • RLS</span> • <span className={cn("px-1.5 py-0.5 rounded-full font-bold text-white text-[10px]", sidebar.accent)}>{sidebar.dashboardShort}</span> sidebar</span>
          <span className="hidden md:flex items-center gap-2">Role: <b>{role}</b> • Branch: <b className="truncate max-w-[160px]">{branch}</b> • <a className="text-teal font-medium hover:underline" href="/docs/MANAB-IBO_Blueprint.pdf" target="_blank">Blueprint</a></span>
        </footer>
      </div>
    </div>
  )
}
