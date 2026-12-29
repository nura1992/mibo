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
import Login from './pages/Login'
import Onboarding from './pages/Onboarding'
import SettingsPage from './pages/SettingsPage'
import Generic from './pages/Generic'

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
          <Route path="hr" element={<Generic title="HR & Payroll" subtitle="Employees, shifts, attendance, leave, salary components, payroll runs — permission-restricted" bullets={['Employee records with branch scope','Shift & attendance','Leave requests + approval','Payroll approval flows + payslips','Audit log for every sensitive action','Least-privilege payroll access']} />} />
          <Route path="commissions" element={<Generic title="Commission & Sales Team" subtitle="Marketer profiles, rules by product/category/branch, accrual, payout, reversals" bullets={['Commission rules engine','Attribution per sale line','Accrual vs payout states','Reversal on returns','Statements & exports','Manager approval workflows']} />} />
          <Route path="bakery" element={<Generic title="Bakery & Production" subtitle="Recipes/BOM, production plan, work orders, yield, wastage, finished goods" bullets={['Recipe / BOM with costing','Production orders + ingredients issue','Yield / wastage capture','Quality checks','Outlet transfers + expiry','Production cost reconciliation']} />} />
          <Route path="logistics" element={<Generic title="Logistics & Waybill" subtitle="Dispatch, carriers, drivers, vehicles, waybill, POD, interstate consignment" bullets={['Waybill lifecycle','Driver/vehicle assignment','Proof of delivery','Interstate tracking','Branch transfer reconciliation','Delivery fee & status tracking']} />} />
          <Route path="returns" element={<Generic title="Returns & After-sales" subtitle="Customer/supplier returns, restock decision, refund, credit note, inspection" bullets={['Return window & reason codes','Inspection outcome','Refund/credit note linked to invoice','Stock + commission reversals','Approval & audit trail','Supplier return flow']} />} />
          <Route path="branches" element={<Generic title="Branches & Multi-branch" subtitle="Tenant → business units → branches → warehouses → tills → devices" bullets={['Branch hierarchy','Warehouse bins','Till/device registry','User branch-scoped roles','Consolidated owner reports','Inter-branch transfers + custody']} />} />
          <Route path="analytics" element={<Generic title="Analytics & Intelligence" subtitle="KPIs, margin, stock turn, expiry exposure, debt ageing, branch comparison" bullets={['Owner KPI definitions','Sales by item/cashier/branch','Stock turnover & valuation','Debt ageing & supplier lead time','Scheduled reports & alerts','Explainable assisted insights (approval-gated)']} />} />
          <Route path="audit" element={<Generic title="Audit & Security" subtitle="Actor, tenant, branch, action, target, timestamp, device, correlation ID, diff" bullets={['Immutable audit log','Anomaly alerts: mass export, privilege escalation','Payment webhook replay protection','IDOR/ BOLA cross-tenant tests','Session & device revocation','Export watermarking + permission checks']} />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
