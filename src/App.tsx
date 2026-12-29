import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import React, { Suspense, lazy } from 'react'
import { TableSkeleton, ChartSkeleton, KPISkeleton, Skeleton } from './components/Skeletons'
import { RoleProvider } from './context/RoleContext'
import { AuthProvider, useAuth } from './context/AuthContext'

const Landing = lazy(() => import('./pages/Landing'))
const AppLayout = lazy(() => import('./layouts/AppLayout'))
const Dashboard = lazy(() => import('./pages/Dashboard'))

// Separated dashboards — each role has its own view (blueprint §7)
const Hub = lazy(() => import('./pages/dashboards/Hub'))
const OwnerDashboard = lazy(() => import('./pages/dashboards/OwnerDashboard'))
const SupermarketMallOwner = lazy(() => import('./pages/dashboards/owner/SupermarketMallOwner'))
const ManagerDashboard = lazy(() => import('./pages/dashboards/ManagerDashboard'))
const ManagerHub = lazy(() => import('./pages/dashboards/manager/index'))
const SupermarketMallManager = lazy(() => import('./pages/dashboards/manager/SupermarketMallManager'))
const CashierDashboard = lazy(() => import('./pages/dashboards/CashierDashboard'))
const AccountantDashboard = lazy(() => import('./pages/dashboards/AccountantDashboard'))
const WarehouseDashboard = lazy(() => import('./pages/dashboards/WarehouseDashboard'))
const InventoryDashboard = lazy(() => import('./pages/dashboards/InventoryDashboard'))
const MarketerDashboard = lazy(() => import('./pages/dashboards/MarketerDashboard'))
const BakeryDashboard = lazy(() => import('./pages/dashboards/BakeryDashboard'))
const SuperAdminDashboard = lazy(() => import('./pages/dashboards/SuperAdminDashboard'))

const POS = lazy(() => import('./pages/POS'))
const Products = lazy(() => import('./pages/Products'))
const Inventory = lazy(() => import('./pages/Inventory'))
const Procurement = lazy(() => import('./pages/Procurement'))
const CRM = lazy(() => import('./pages/CRM'))
const Finance = lazy(() => import('./pages/Finance'))
const HR = lazy(() => import('./pages/HR'))
const Commissions = lazy(() => import('./pages/Commissions'))
const Bakery = lazy(() => import('./pages/Bakery'))
const Logistics = lazy(() => import('./pages/Logistics'))
const Returns = lazy(() => import('./pages/Returns'))
const Branches = lazy(() => import('./pages/Branches'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Audit = lazy(() => import('./pages/Audit'))
const Offline = lazy(() => import('./pages/Offline'))
const Platform = lazy(() => import('./pages/Platform'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const Login = lazy(() => import('./pages/Login'))
const Onboarding = lazy(() => import('./pages/Onboarding'))

function AppFallback() {
  return (
    <div className="min-h-screen bg-soft p-6 space-y-6">
      <div className="max-w-[1200px] mx-auto space-y-6">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <KPISkeleton />
        <ChartSkeleton />
        <TableSkeleton />
      </div>
    </div>
  )
}

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}
function ModuleGuard({ module, children }: { module: string, children: React.ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (!user.modules.includes(module) && user.role !== 'Owner' && !(user.role==='Super Admin' && module==='Platform')) {
    return (
      <div className="bg-white border rounded-2xl p-8 text-center space-y-3">
        <div className="w-12 h-12 bg-amber-50 text-amber rounded-xl flex items-center justify-center mx-auto">🔒</div>
        <h2 className="font-black text-navy">Module not in your dashboard</h2>
        <p className="text-sm text-muted max-w-[560px] mx-auto">You signed in as <b>{user.dashboardLabel}</b> ({user.role}). This module <b>{module}</b> is not assigned to this dashboard. Your sidebar shows only your modules — strict isolation, no mix-ups.</p>
        <div className="flex justify-center gap-2"><a href={user.dashboardPath} className="px-4 py-2 bg-navy text-white rounded-xl text-sm font-bold">Go to my dashboard</a><a href="/login" className="px-4 py-2 border rounded-xl text-sm">Sign out to switch</a></div>
        <div className="text-xs text-muted">Allowed modules: {user.modules.join(' • ')}</div>
      </div>
    )
  }
  return <>{children}</>
}
function DashboardGuard({ path, children }: { path: string, children: React.ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role === 'Owner') return <>{children}</>
  if (user.dashboardPath === path) return <>{children}</>
  if (path === '/app/dashboards' && user.role === 'Super Admin') return <>{children}</>
  // allow hub for viewing own only, but dashboard-specific still blocked
  if (path === '/app/dashboards') return <>{children}</>
  return (
    <div className="bg-white border rounded-2xl p-8 text-center space-y-4 max-w-[720px] mx-auto mt-6">
      <div className="w-12 h-12 bg-red-50 text-danger rounded-xl flex items-center justify-center mx-auto">🔒</div>
      <h2 className="font-black text-navy text-lg">Dashboard not assigned to your login</h2>
      <p className="text-sm text-muted max-w-[560px] mx-auto">You signed in as <b>{user.dashboardLabel}</b> ({user.email}). This dashboard <b>{path}</b> belongs to another role. Each login is isolated to its own dashboard and modules — no in-dashboard switching.</p>
      <div className="bg-soft border rounded-xl p-3 text-xs text-muted max-w-[560px] mx-auto">To use another dashboard, sign out and select its card at <b>/login</b> with its own email (password demo123). Strict per-dashboard isolation.</div>
      <div className="flex justify-center gap-2">
        <a href={user.dashboardPath} className="px-4 py-2 bg-navy text-white rounded-xl text-sm font-bold">Go to my dashboard</a>
        <a href="/login" className="px-4 py-2 border rounded-xl text-sm">Sign out & switch</a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
    <RoleProvider>
      <BrowserRouter>
        <Suspense fallback={<AppFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/app" element={<RequireAuth><AppLayout /></RequireAuth>}>
            <Route index element={<Dashboard />} />
            {/* Separated dashboards — isolated: only your dashboard is reachable, Owner sees all */}
            <Route path="dashboards" element={<Hub />} />
            <Route path="dashboards/owner" element={<DashboardGuard path="/app/dashboards/owner"><OwnerDashboard /></DashboardGuard>} />
            <Route path="dashboards/owner/supermarket-mall" element={<DashboardGuard path="/app/dashboards/owner/supermarket-mall"><SupermarketMallOwner /></DashboardGuard>} />
            <Route path="dashboards/owner/general" element={<DashboardGuard path="/app/dashboards/owner"><OwnerDashboard /></DashboardGuard>} />
            <Route path="dashboards/manager" element={<DashboardGuard path="/app/dashboards/manager"><ManagerHub /></DashboardGuard>} />
            <Route path="dashboards/manager/supermarket-mall" element={<DashboardGuard path="/app/dashboards/manager/supermarket-mall"><SupermarketMallManager /></DashboardGuard>} />
            <Route path="dashboards/manager/general" element={<DashboardGuard path="/app/dashboards/manager/general"><ManagerDashboard /></DashboardGuard>} />
            <Route path="dashboards/cashier" element={<DashboardGuard path="/app/dashboards/cashier"><CashierDashboard /></DashboardGuard>} />
            <Route path="dashboards/accountant" element={<DashboardGuard path="/app/dashboards/accountant"><AccountantDashboard /></DashboardGuard>} />
            <Route path="dashboards/warehouse" element={<DashboardGuard path="/app/dashboards/warehouse"><WarehouseDashboard /></DashboardGuard>} />
            <Route path="dashboards/inventory" element={<DashboardGuard path="/app/dashboards/inventory"><InventoryDashboard /></DashboardGuard>} />
            <Route path="dashboards/marketer" element={<DashboardGuard path="/app/dashboards/marketer"><MarketerDashboard /></DashboardGuard>} />
            <Route path="dashboards/bakery" element={<DashboardGuard path="/app/dashboards/bakery"><BakeryDashboard /></DashboardGuard>} />
            <Route path="dashboards/platform" element={<DashboardGuard path="/app/dashboards/platform"><SuperAdminDashboard /></DashboardGuard>} />

            <Route path="pos" element={<ModuleGuard module="POS Terminal"><POS /></ModuleGuard>} />
            <Route path="products" element={<ModuleGuard module="Products"><Products /></ModuleGuard>} />
            <Route path="inventory" element={<ModuleGuard module="Inventory"><Inventory /></ModuleGuard>} />
            <Route path="procurement" element={<ModuleGuard module="Procurement"><Procurement /></ModuleGuard>} />
            <Route path="crm" element={<ModuleGuard module="Customers & CRM"><CRM /></ModuleGuard>} />
            <Route path="finance" element={<ModuleGuard module="Finance"><Finance /></ModuleGuard>} />
            <Route path="hr" element={<ModuleGuard module="HR & Payroll"><HR /></ModuleGuard>} />
            <Route path="commissions" element={<ModuleGuard module="Commissions"><Commissions /></ModuleGuard>} />
            <Route path="bakery" element={<ModuleGuard module="Bakery / Production"><Bakery /></ModuleGuard>} />
            <Route path="logistics" element={<ModuleGuard module="Logistics & Waybill"><Logistics /></ModuleGuard>} />
            <Route path="returns" element={<ModuleGuard module="Returns"><Returns /></ModuleGuard>} />
            <Route path="branches" element={<ModuleGuard module="Branches"><Branches /></ModuleGuard>} />
            <Route path="offline" element={<Offline />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="audit" element={<Audit />} />
            <Route path="platform" element={<ModuleGuard module="Platform"><Platform /></ModuleGuard>} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </RoleProvider>
    </AuthProvider>
  )
}
