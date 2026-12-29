import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import React, { Suspense, lazy } from 'react'
import { TableSkeleton, ChartSkeleton, KPISkeleton, Skeleton } from './components/Skeletons'
import { RoleProvider } from './context/RoleContext'

const Landing = lazy(() => import('./pages/Landing'))
const AppLayout = lazy(() => import('./layouts/AppLayout'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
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

export default function App() {
  return (
    <RoleProvider>
      <BrowserRouter>
        <Suspense fallback={<AppFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="pos" element={<POS />} />
            <Route path="products" element={<Products />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="procurement" element={<Procurement />} />
            <Route path="crm" element={<CRM />} />
            <Route path="finance" element={<Finance />} />
            <Route path="hr" element={<HR />} />
            <Route path="commissions" element={<Commissions />} />
            <Route path="bakery" element={<Bakery />} />
            <Route path="logistics" element={<Logistics />} />
            <Route path="returns" element={<Returns />} />
            <Route path="branches" element={<Branches />} />
            <Route path="offline" element={<Offline />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="audit" element={<Audit />} />
            <Route path="platform" element={<Platform />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </RoleProvider>
  )
}
