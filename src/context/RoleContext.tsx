import React, { createContext, useContext, useState } from 'react'

export type RoleKey = 'Owner'|'Manager'|'Cashier'|'Accountant'|'Warehouse Mgr'|'Inventory Mgr'|'Marketer'|'Bakery Owner'|'Bakery Manager'|'Bakery BDO'|'Super Admin'

export const roleLabels: RoleKey[] = ['Owner','Manager','Cashier','Accountant','Warehouse Mgr','Inventory Mgr','Marketer','Bakery Owner','Bakery Manager','Bakery BDO','Super Admin']

export const rolePermissions: Record<RoleKey, string[]> = {
  'Owner': ['*'],
  'Super Admin': ['platform.*','tenant.manage','plan.manage','support.access','health.view','abuse.control'],
  'Manager': ['dashboard.branch','sale.*','inventory.view','inventory.alert','staff.shift.view','approval.branch','return.*','report.operational'],
  'Cashier': ['pos.sell','shift.own','discount.own','receipt.view','cart.suspend','shift.close'],
  'Accountant': ['invoice.*','expense.*','receivable.*','payable.*','reconciliation.*','journal.*','report.finance','period.view'],
  'Warehouse Mgr': ['goods.receipt','putaway','picking','transfer.*','dispatch','waybill.create'],
  'Inventory Mgr': ['catalog.*','stock.count','batch.view','expiry.view','reorder.view','stock.adjustment','valuation.report'],
  'Marketer': ['customer.assigned','lead.assigned','sale.attributed','commission.own','activity.own'],
  'Bakery Owner': ['bakery.profit','bakery.approval','report.branch'],
  'Bakery Manager': ['bakery.production','bakery.staff','outlet.operations'],
  'Bakery BDO': ['bakery.production.own','sale.assigned','dispatch.assigned'],
}

export const roleNavAllow: Record<RoleKey, string[]> = {
  'Owner': ['Dashboard','POS Terminal','Products','Inventory','Procurement','Warehouse Bins','Customers & CRM','Finance','HR & Payroll','Commissions','Bakery / Production','Logistics & Waybill','Returns','Branches','Offline Queue','Analytics','Stock Ledger','Audit & Security','Platform','Settings'],
  'Manager': ['Dashboard','POS Terminal','Products','Inventory','Procurement','Customers & CRM','Returns','Branches','Offline Queue','Analytics','Audit & Security','Settings'],
  'Cashier': ['Dashboard','POS Terminal'],
  'Accountant': ['Dashboard','Customers & CRM','Finance','Analytics','Audit & Security','Settings'],
  'Warehouse Mgr': ['Dashboard','Inventory','Procurement','Warehouse Bins','Logistics & Waybill','Branches','Offline Queue'],
  'Inventory Mgr': ['Dashboard','Products','Inventory','Warehouse Bins','Analytics','Settings'],
  'Marketer': ['Dashboard','Customers & CRM','Commissions','Analytics'],
  'Bakery Owner': ['Dashboard','Products','Inventory','Bakery / Production','Logistics & Waybill','Branches','Analytics','Settings'],
  'Bakery Manager': ['Dashboard','Inventory','Bakery / Production','Branches','Offline Queue'],
  'Bakery BDO': ['Dashboard','Bakery / Production','Logistics & Waybill'],
  'Super Admin': ['Dashboard','Platform','Audit & Security','Settings'],
}

const ctx = createContext<{ role: RoleKey, setRole: (r:RoleKey)=>void, branch: string, setBranch: (b:string)=>void } | null>(null)

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<RoleKey>(()=>{
    try { const v = localStorage.getItem('mibo-auth-v1'); if(v) return JSON.parse(v).role as RoleKey } catch{}
    return 'Owner'
  })
  const [branch, setBranch] = useState(()=>{
    try { const v = localStorage.getItem('mibo-auth-v1'); if(v) return JSON.parse(v).branch as string } catch{}
    return 'Ikeja Mall • Till 01'
  })

  // sync from AuthContext login events
  React.useEffect(()=>{
    const h = (e:any)=> { if(e.detail?.role) setRole(e.detail.role); if(e.detail?.branch) setBranch(e.detail.branch) }
    window.addEventListener('mibo:auth' as any, h)
    return ()=> window.removeEventListener('mibo:auth' as any, h)
  },[])

  return <ctx.Provider value={{ role, setRole, branch, setBranch }}>{children}</ctx.Provider>
}

export function useRole() {
  const v = useContext(ctx)
  if(!v) throw new Error('useRole outside provider')
  return v
}

export function canAccess(role: RoleKey, label: string): boolean {
  const allow = roleNavAllow[role] || []
  return allow.includes(label) || role==='Owner' // Owner sees all
}

export function isDenied(role: RoleKey, permission: string): boolean {
  const perms = rolePermissions[role] || []
  if(perms.includes('*')) return false
  return !perms.some(p=> permission.startsWith(p.replace('.*','')))
}
