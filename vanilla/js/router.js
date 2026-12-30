
import { renderDashboard } from './pages/dashboard.js'
import { renderPOS } from './pages/pos.js'
import { renderProducts } from './pages/products.js'
import { renderInventory } from './pages/inventory.js'
import { renderGeneric } from './pages/generic.js'
import { renderFinance } from './pages/finance.js'
import { renderCRM } from './pages/crm.js'
import { renderHR } from './pages/hr.js'

const routes={
  'dashboard': renderDashboard,
  'pos': renderPOS,
  'products': renderProducts,
  'inventory': renderInventory,
  'procurement': ()=>renderGeneric('Procurement','PO maker-checker, suppliers, GRN — bakery/warehouse flow.','procurement'),
  'crm': renderCRM,
  'finance': renderFinance,
  'hr': renderHR,
  'commissions': ()=>renderGeneric('Commissions','Leaderboard, rules (gross/margin/flat), accrual → payout.','commissions'),
  'bakery': ()=>renderGeneric('Bakery / Production','BOM, work orders, yield/wastage, QC.','bakery'),
  'logistics': ()=>renderGeneric('Logistics & Waybill','Waybills, fleet, POD custody.','logistics'),
  'returns': ()=>renderGeneric('Returns','Customer/supplier returns, quarantine/damaged.','returns'),
  'branches': ()=>renderGeneric('Branches','Hierarchy Tenant→Brand→Branch→Warehouse→Till — consolidated reports.','branches'),
  'offline': ()=>renderGeneric('Offline Queue','PWA queue, device policy 24h, idempotency — preserved.','offline'),
  'analytics': ()=>renderGeneric('Analytics','Gross vs net, channel, branch perf — KPIs.','analytics'),
  'audit': ()=>renderGeneric('Audit & Security','Actor • Tenant • Branch • Action • Correlation ID — immutable logs.','audit'),
  'platform': ()=>renderGeneric('Platform','Tenants, plans, health — super admin.','platform'),
  'settings': ()=>renderGeneric('Settings','Business, RBAC, integrations, offline, security.','settings'),
  'owner': ()=>renderGeneric('Owner — Consolidated','Group P&L, branch leaderboard, approvals, cash.','owner'),
  'owner-supermarket': ()=>renderGeneric('Owner — Supermarket & Mall','Portfolio sales, inventory valuation, shrink/waste.','owner-supermarket'),
  'manager-supermarket': ()=>renderGeneric('Manager — Supermarket & Mall','Hourly sales pulse, perishables FEFO, till close.','manager-supermarket'),
  'manager-general': ()=>renderGeneric('Manager — General','Branch sales, stock alerts, shifts.','manager-general'),
  'cashier': ()=>renderGeneric('Cashier — POS Shift','Fast checkout, suspend, close.','cashier'),
  'accountant': ()=>renderGeneric('Accountant — Finance','Ledgers, receivables, reconciliation.','accountant'),
  'warehouse': ()=>renderGeneric('Warehouse — Dispatch','Receipt to dispatch — bins, waybills.','warehouse'),
  'inventory-mgr': ()=>renderGeneric('Inventory — Catalogue','Catalogue, batches & FEFO.','inventory'),
}
export function resolveRoute(hash){
  const key=(hash||'#dashboard').replace('#','').replace('/','').toLowerCase()
  // normalize
  if(routes[key]) return routes[key]
  // aliases
  if(key==='app' || key==='') return routes['dashboard']
  if(key.startsWith('dashboards')) return routes['dashboard']
  return ()=>`<div class="p-6"><h1 class="text-xl font-black">Not found</h1><p class="text-muted">Unknown route: ${key} — <a href="#dashboard" class="text-teal underline">Go dashboard</a></p></div>`
}
