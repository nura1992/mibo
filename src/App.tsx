import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import POS from './pages/POS'
import Products from './pages/Products'
import Inventory from './pages/Inventory'
import Procurement from './pages/Procurement'
import CRM from './pages/CRM'
import Finance from './pages/Finance'
import HR from './pages/HR'
import Commissions from './pages/Commissions'
import Bakery from './pages/Bakery'
import Logistics from './pages/Logistics'
import Returns from './pages/Returns'
import Branches from './pages/Branches'
import Analytics from './pages/Analytics'
import Audit from './pages/Audit'
import Offline from './pages/Offline'
import Platform from './pages/Platform'
import SettingsPage from './pages/SettingsPage'
import Login from './pages/Login'
import Onboarding from './pages/Onboarding'

export default function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  )
}
