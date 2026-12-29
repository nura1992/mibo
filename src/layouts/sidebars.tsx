import {
  LayoutDashboard, LayoutGrid, ShoppingCart, Package, Boxes, Truck, Users, Wallet, UsersRound,
  ChefHat, MapPinned, RefreshCw, BarChart3, Settings, Building2, ShieldCheck, CreditCard,
  ClipboardCheck, Layers, Server, Store, Receipt, Tag, Percent, Sparkles, ArrowLeftRight,
  FileText, Landmark, Timer, UserCheck, Megaphone, Factory,
} from 'lucide-react'

export type SidebarItem = {
  icon: any
  label: string
  path: string
  desc?: string
  badge?: string
}
export type SidebarGroup = {
  title: string
  items: SidebarItem[]
  collapsible?: boolean
  defaultOpen?: boolean
}
export type SidebarConfig = {
  id: string
  dashboardPath: string
  dashboardLabel: string
  dashboardShort: string
  accent: string // tailwind bg
  accentSoft: string // bg soft
  icon: any
  heroDesc: string
  groups: SidebarGroup[]
}

// Helper: base item registry (so we keep icons consistent)
const R = {
  myDashboard: { icon: LayoutDashboard, label: 'My Dashboard', path: '/app', desc: 'Your home' },
  allDashboards: { icon: LayoutGrid, label: 'All Dashboards', path: '/app/dashboards', desc: 'Browse all views' },
  pos: { icon: ShoppingCart, label: 'POS Terminal', path: '/app/pos', desc: 'Sell • Till', badge: 'Live' },
  products: { icon: Package, label: 'Products', path: '/app/products', desc: 'SKU & variants' },
  inventory: { icon: Boxes, label: 'Inventory', path: '/app/inventory', desc: 'Batches • FEFO • valuation' },
  warehouseBins: { icon: ClipboardCheck, label: 'Warehouse Bins', path: '/app/inventory', desc: 'Bins • put-away' },
  procurement: { icon: Truck, label: 'Procurement', path: '/app/procurement', desc: 'PO • GRN • payables' },
  crm: { icon: Users, label: 'Customers & CRM', path: '/app/crm', desc: 'Debt • loyalty • credit' },
  finance: { icon: Wallet, label: 'Finance', path: '/app/finance', desc: 'Cash • receivables • journals' },
  hr: { icon: UsersRound, label: 'HR & Payroll', path: '/app/hr', desc: 'Staff • payroll' },
  commissions: { icon: CreditCard, label: 'Commissions', path: '/app/commissions', desc: 'Attribution • payout' },
  bakery: { icon: ChefHat, label: 'Bakery / Production', path: '/app/bakery', desc: 'BOM • WO • yield' },
  logistics: { icon: MapPinned, label: 'Logistics & Waybill', path: '/app/logistics', desc: 'Dispatch • POD' },
  returns: { icon: RefreshCw, label: 'Returns', path: '/app/returns', desc: 'Refund • credit note' },
  branches: { icon: Building2, label: 'Branches', path: '/app/branches', desc: 'Hierarchy • consolidated' },
  offline: { icon: Timer, label: 'Offline Queue', path: '/app/offline', desc: 'PWA queue', badge: '3' },
  analytics: { icon: BarChart3, label: 'Analytics', path: '/app/analytics', desc: 'KPIs & BI' },
  stockLedger: { icon: Layers, label: 'Stock Ledger', path: '/app/inventory', desc: 'Immutable ledger' },
  audit: { icon: ShieldCheck, label: 'Audit & Security', path: '/app/audit', desc: 'Logs • IDOR tests' },
  platform: { icon: Server, label: 'Platform', path: '/app/platform', desc: 'Tenants • plans • health' },
  settings: { icon: Settings, label: 'Settings', path: '/app/settings', desc: 'Profile • RBAC' },
}

export const sidebarConfigs: Record<string, SidebarConfig> = {
  'owner': {
    id: 'owner',
    dashboardPath: '/app/dashboards/owner',
    dashboardLabel: 'Owner — Consolidated',
    dashboardShort: 'Owner',
    accent: 'bg-navy',
    accentSoft: 'bg-navy/10',
    icon: LayoutDashboard,
    heroDesc: 'Group P&L, branches, approvals — full 360° oversight.',
    groups: [
      { title: 'Overview', items: [R.myDashboard, R.allDashboards, R.analytics] },
      { title: 'Store Operations', items: [R.pos, R.products, R.inventory, R.warehouseBins, R.procurement] },
      { title: 'Business', items: [R.crm, R.finance, R.hr, R.commissions, R.branches] },
      { title: 'Supply Chain', items: [R.bakery, R.logistics, R.returns, R.offline] },
      { title: 'Intelligence & Control', items: [R.stockLedger, R.audit, R.platform, R.settings] },
    ]
  },
  'owner-supermarket': {
    id: 'owner-supermarket',
    dashboardPath: '/app/dashboards/owner/supermarket-mall',
    dashboardLabel: 'Owner — Supermarket & Mall',
    dashboardShort: 'Owner Market',
    accent: 'bg-navy',
    accentSoft: 'bg-teal/10',
    icon: Building2,
    heroDesc: 'Supermarket portfolio — consolidated P&L, shrink, promo ROI.',
    groups: [
      { title: 'Portfolio', items: [R.myDashboard, R.allDashboards, R.analytics, R.branches] },
      { title: 'Sales & Customers', items: [R.pos, R.crm, R.returns] },
      { title: 'Merchandising', items: [R.products, R.inventory, R.warehouseBins, R.procurement] },
      { title: 'Operations', items: [R.logistics, R.offline, R.finance, R.hr] },
      { title: 'Control', items: [R.stockLedger, R.audit, R.settings] },
    ]
  },
  'manager-supermarket': {
    id: 'manager-supermarket',
    dashboardPath: '/app/dashboards/manager/supermarket-mall',
    dashboardLabel: 'Manager — Supermarket & Mall',
    dashboardShort: 'Manager Market',
    accent: 'bg-teal',
    accentSoft: 'bg-teal/10',
    icon: Store,
    heroDesc: 'Daily supermarket ops — tills, perishables, promos.',
    groups: [
      { title: 'Today', items: [R.myDashboard, R.allDashboards, R.pos, R.analytics] },
      { title: 'Store', items: [R.products, R.inventory, R.procurement, R.returns] },
      { title: 'People & Place', items: [R.crm, R.branches, R.offline] },
      { title: 'Control', items: [R.audit, R.settings] },
    ]
  },
  'manager-general': {
    id: 'manager-general',
    dashboardPath: '/app/dashboards/manager/general',
    dashboardLabel: 'Manager — General',
    dashboardShort: 'Manager',
    accent: 'bg-teal',
    accentSoft: 'bg-teal/10',
    icon: ShieldCheck,
    heroDesc: 'Branch sales, stock alerts & shift operations.',
    groups: [
      { title: 'Branch Today', items: [R.myDashboard, R.allDashboards, R.pos, R.analytics] },
      { title: 'Catalog & Stock', items: [R.products, R.inventory, R.procurement] },
      { title: 'Business', items: [R.crm, R.returns, R.branches, R.offline] },
      { title: 'Control', items: [R.audit, R.settings] },
    ]
  },
  'cashier': {
    id: 'cashier',
    dashboardPath: '/app/dashboards/cashier',
    dashboardLabel: 'Cashier — POS Shift',
    dashboardShort: 'Cashier',
    accent: 'bg-ink',
    accentSoft: 'bg-gray-100',
    icon: ShoppingCart,
    heroDesc: 'Fast checkout — sell, suspend, close shift.',
    groups: [
      { title: 'Workspace', items: [R.myDashboard, R.pos] },
      { title: 'Support', items: [R.settings, R.offline] },
    ]
  },
  'accountant': {
    id: 'accountant',
    dashboardPath: '/app/dashboards/accountant',
    dashboardLabel: 'Accountant — Finance',
    dashboardShort: 'Accountant',
    accent: 'bg-purple-600',
    accentSoft: 'bg-purple-50',
    icon: Wallet,
    heroDesc: 'Ledgers, receivables & reconciliation.',
    groups: [
      { title: 'Overview', items: [R.myDashboard, R.allDashboards, R.analytics] },
      { title: 'Finance', items: [R.finance, R.crm] },
      { title: 'Control', items: [R.audit, R.settings] },
    ]
  },
  'warehouse': {
    id: 'warehouse',
    dashboardPath: '/app/dashboards/warehouse',
    dashboardLabel: 'Warehouse — Dispatch',
    dashboardShort: 'Warehouse',
    accent: 'bg-amber-500',
    accentSoft: 'bg-amber-50',
    icon: Truck,
    heroDesc: 'Receipt to dispatch — bins, picks, waybills.',
    groups: [
      { title: 'Warehouse Ops', items: [R.myDashboard, R.allDashboards, R.warehouseBins, R.inventory] },
      { title: 'Supply', items: [R.procurement, R.logistics, R.branches, R.offline] },
      { title: 'Insights', items: [R.analytics, R.settings] },
    ]
  },
  'inventory': {
    id: 'inventory',
    dashboardPath: '/app/dashboards/inventory',
    dashboardLabel: 'Inventory — Catalogue',
    dashboardShort: 'Inventory',
    accent: 'bg-emerald-600',
    accentSoft: 'bg-emerald-50',
    icon: Package,
    heroDesc: 'Catalogue, batches & FEFO valuation.',
    groups: [
      { title: 'Catalog', items: [R.myDashboard, R.allDashboards, R.products, R.inventory] },
      { title: 'Warehouse', items: [R.warehouseBins, R.analytics] },
      { title: 'Manage', items: [R.settings] },
    ]
  },
  'marketer': {
    id: 'marketer',
    dashboardPath: '/app/dashboards/marketer',
    dashboardLabel: 'Marketer — Pipeline',
    dashboardShort: 'Marketer',
    accent: 'bg-blue-600',
    accentSoft: 'bg-blue-50',
    icon: Users,
    heroDesc: 'Assigned pipeline — leads, sales & commissions.',
    groups: [
      { title: 'Pipeline', items: [R.myDashboard, R.allDashboards, R.crm, R.commissions] },
      { title: 'Performance', items: [R.analytics, R.settings] },
    ]
  },
  'bakery': {
    id: 'bakery',
    dashboardPath: '/app/dashboards/bakery',
    dashboardLabel: 'Bakery — Production',
    dashboardShort: 'Bakery',
    accent: 'bg-orange-600',
    accentSoft: 'bg-orange-50',
    icon: ChefHat,
    heroDesc: 'BOM, work orders & outlet allocation.',
    groups: [
      { title: 'Production', items: [R.myDashboard, R.allDashboards, R.bakery, R.inventory] },
      { title: 'Storefront', items: [R.products, R.logistics, R.branches] },
      { title: 'Insights', items: [R.analytics, R.settings] },
    ]
  },
  'superadmin': {
    id: 'superadmin',
    dashboardPath: '/app/dashboards/platform',
    dashboardLabel: 'Platform — Super Admin',
    dashboardShort: 'Platform',
    accent: 'bg-danger',
    accentSoft: 'bg-red-50',
    icon: Server,
    heroDesc: 'Tenants, plans & health — no tenant data.',
    groups: [
      { title: 'Platform', items: [R.myDashboard, R.allDashboards, R.platform, R.audit, R.settings] },
    ]
  },
}

export function getSidebarConfig(accountId?: string, fallbackRole?: string): SidebarConfig {
  if (accountId && sidebarConfigs[accountId]) return sidebarConfigs[accountId]
  // fallback by role path heuristic
  if (fallbackRole) {
    const map: Record<string,string> = {
      'Owner': 'owner',
      'Manager': 'manager-general',
      'Cashier': 'cashier',
      'Accountant': 'accountant',
      'Warehouse Mgr': 'warehouse',
      'Inventory Mgr': 'inventory',
      'Marketer': 'marketer',
      'Bakery Manager': 'bakery',
      'Bakery Owner': 'bakery',
      'Bakery BDO': 'bakery',
      'Super Admin': 'superadmin',
    }
    const id = map[fallbackRole]
    if (id && sidebarConfigs[id]) return sidebarConfigs[id]
  }
  return sidebarConfigs['owner']
}
