import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard, ShoppingCart, Package, Boxes, Truck, Users, Wallet, UsersRound,
  ChefHat, MapPinned, RefreshCw, BarChart3, Settings, Bell, Search, Menu, X,
  Building2, ShieldCheck, CreditCard, LogOut, ChevronDown, Zap, Wifi, WifiOff
} from 'lucide-react'
import { cn } from '../lib/utils'

const navGroups = [
  {
    title: 'Operations',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/app' },
      { icon: ShoppingCart, label: 'POS Terminal', path: '/app/pos', badge: 'Live' },
      { icon: Package, label: 'Products', path: '/app/products' },
      { icon: Boxes, label: 'Inventory', path: '/app/inventory' },
      { icon: Truck, label: 'Procurement', path: '/app/procurement' },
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
    ]
  },
  {
    title: 'Intelligence',
    items: [
      { icon: BarChart3, label: 'Analytics', path: '/app/analytics' },
      { icon: ShieldCheck, label: 'Audit & Security', path: '/app/audit' },
      { icon: Settings, label: 'Settings', path: '/app/settings' },
    ]
  },
]

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [branch, setBranch] = useState('Ikeja Mall • Till 01')
  const [offline] = useState(false)
  const loc = useLocation()

  return (
    <div className="min-h-screen bg-soft flex">
      {/* Mobile overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={()=>setMobileOpen(false)} />}

      {/* Sidebar */}
      <aside className={cn("fixed lg:sticky top-0 left-0 z-40 h-screen w-[280px] bg-navy text-white flex flex-col transition-transform lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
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

        {/* Tenant switcher */}
        <div className="px-4 py-4">
          <div className="bg-white/10 backdrop-blur rounded-xl p-3 flex items-center justify-between border border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center text-white font-bold text-xs">BM</div>
              <div>
                <div className="text-xs font-semibold">Bulk Mart Ikeja</div>
                <div className="text-[11px] text-white/60">Pro Plan • 4 branches</div>
              </div>
            </div>
            <ChevronDown size={14} className="text-white/60" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6 scrollbar-thin">
          {navGroups.map(group=>(
            <div key={group.title}>
              <div className="px-3 mb-2 text-[10px] tracking-[0.14em] font-semibold text-white/50 uppercase">{group.title}</div>
              <div className="space-y-1">
                {group.items.map(item=>{
                  const active = loc.pathname===item.path || (item.path!=='/app' && loc.pathname.startsWith(item.path))
                  return (
                    <NavLink key={item.path} to={item.path} onClick={()=>setMobileOpen(false)} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all", active? "bg-white text-navy font-semibold shadow-sm" : "text-white/75 hover:bg-white/10 hover:text-white")}>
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

        <div className="p-4 border-t border-white/10">
          <div className="bg-teal/20 border border-teal/30 rounded-xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-navy font-bold text-xs">TA</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold leading-none">Tola Adeyemi</div>
              <div className="text-xs text-white/60">Cashier • Ikeja Mall</div>
            </div>
            <LogOut size={16} className="text-white/60" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#E5E7EB] px-4 lg:px-6 py-3 flex items-center gap-3 lg:gap-6">
          <button onClick={()=>setMobileOpen(true)} className="lg:hidden p-2 hover:bg-soft rounded-lg"><Menu size={20}/></button>

          {/* Branch context - must be visible everywhere */}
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
                {offline? <WifiOff size={12}/>: <Wifi size={12}/>} {offline? "Offline • 3 queued":"Online • Synced"}
              </span>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-end gap-2 lg:gap-3">
            <div className="hidden lg:flex items-center gap-2 relative flex-1 max-w-[420px]">
              <Search size={16} className="absolute left-3 text-muted" />
              <input placeholder="Search products, invoices, customers… (⌘K)" className="w-full pl-9 pr-3 py-2.5 bg-soft border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal" />
            </div>
            <button className="relative p-2.5 bg-soft border border-[#E5E7EB] rounded-xl hover:bg-white transition">
              <Bell size={18} className="text-ink" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-[11px] font-bold rounded-full flex items-center justify-center">4</span>
            </button>
            <div className="hidden md:flex items-center gap-2 pl-3 border-l">
              <Zap size={16} className="text-teal" />
              <span className="text-xs font-medium text-muted">Shift open • 06:42</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>

        <footer className="px-6 py-3 text-xs text-muted border-t bg-white flex items-center justify-between">
          <span>© 2026 Manab Technologies • MANAB-IBO v0.1.0 • Tenant-scoped • Audit-logged</span>
          <span className="hidden md:inline">Need help? <a className="text-teal font-medium hover:underline" href="#">Support</a> • <a className="text-teal font-medium hover:underline" href="#">Docs</a></span>
        </footer>
      </div>
    </div>
  )
}
