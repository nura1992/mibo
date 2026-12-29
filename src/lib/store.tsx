import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import {
  products as mockProducts,
  customers as mockCustomers,
  purchases as mockPurchases,
  employees as mockEmployees,
} from '../data/mock'
import {
  employeesExtended,
  payrollRuns as mockPayrollRuns,
  commissionRules as mockCommissionRules,
  commissionEntries as mockCommissionEntries,
  recipes as mockRecipes,
  productionOrders as mockOrders,
  stockBatches as mockBatches,
  stockTransfers as mockTransfers,
  suppliers as mockSuppliers,
  waybillsExtended as mockWaybills,
  returns as mockReturns,
  branches as mockBranches,
  auditLogs as mockAudit,
  paymentAttempts as mockPayments,
  cashbook as mockCashbook,
  leads as mockLeads,
  receivablesAging as mockReceivables,
} from '../data/mock-extended'
import { recentSales as mockRecentSales, alerts as mockAlerts } from '../data/mock'

type Toast = { id: string, title: string, desc?: string, variant?: 'success'|'info'|'warn'|'danger' }
type EntityMap = Record<string, any[]>

// Generic store with localStorage sync + audit trail
const STORAGE_KEY = 'mibo-store-v2'

function uid(prefix='id'){ return `${prefix}-${Math.random().toString(36).slice(2,8).toUpperCase()}-${Date.now().toString(36).slice(2,6)}` }

const defaults: EntityMap = {
  products: mockProducts,
  customers: mockCustomers,
  leads: mockLeads,
  suppliers: mockSuppliers,
  purchases: mockPurchases,
  employees: employeesExtended,
  branches: mockBranches,
  payrollRuns: mockPayrollRuns,
  commissionRules: mockCommissionRules,
  commissionEntries: mockCommissionEntries,
  recipes: mockRecipes,
  productionOrders: mockOrders,
  batches: mockBatches,
  transfers: mockTransfers,
  waybills: mockWaybills,
  returns: mockReturns,
  waybillsOld: mockWaybills,
  receivables: mockReceivables,
  payments: mockPayments,
  cashbook: mockCashbook,
  audit: mockAudit,
  recentSales: mockRecentSales,
  alerts: mockAlerts,
  branchesExt: [],
}

type Store = {
  data: EntityMap
  add: (entity: string, item: any)=> void
  update: (entity: string, idField: string, id: string, patch: any)=> void
  remove: (entity: string, idField: string, id: string)=> void
  approve: (entity: string, idField: string, id: string, status: string)=> void
  audit: (action: string, target: string, branch?: string)=> void
  toasts: Toast[]
  pushToast: (t: Omit<Toast,'id'>)=> void
  dismissToast: (id: string)=> void
}

const Ctx = createContext<Store| null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<EntityMap>(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if(raw){
        const parsed = JSON.parse(raw)
        // guard: parsed must be object; merge defaults for missing keys (migrations) and sanitize arrays
        if(parsed && typeof parsed === 'object' && !Array.isArray(parsed)){
          const merged: EntityMap = { ...defaults }
          for(const k of Object.keys(defaults)){
            const v = (parsed as any)[k]
            merged[k] = Array.isArray(v) ? v.filter(Boolean) : (v ?? defaults[k])
          }
          // carry over any new keys from persisted store (e.g. categories) safely
          for(const k of Object.keys(parsed as any)){
            if(!(k in merged)) (merged as any)[k] = (parsed as any)[k]
          }
          return merged
        }
      }
    }catch(e){
      console.warn('[mibo-store] corrupt cache — resetting to defaults', e)
      try{ localStorage.removeItem(STORAGE_KEY) }catch{}
    }
    return defaults
  })
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(()=>{
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) }catch{}
  },[data])

  const pushToast = (t: Omit<Toast,'id'>)=> {
    const id = uid('toast')
    setToasts(s=> [...s, { id, ...t }])
    setTimeout(()=> setToasts(s=> s.filter(x=> x.id!==id)), 3200)
  }
  const dismissToast = (id: string)=> setToasts(s=> s.filter(x=> x.id!==id))

  const add = (entity: string, item: any)=> {
    setData(d=> ({ ...d, [entity]: [item, ...(d[entity]||[])] }))
    pushToast({ title: 'Created', desc: `${entity} • ${item.id||item.name||'new'}`, variant: 'success' })
    auditLog(entity, item.id||item.name||'create', 'add')
  }
  const update = (entity: string, idField: string, id: string, patch: any)=> {
    setData(d=> ({ ...d, [entity]: (d[entity]||[]).map(x=> x[idField]===id ? { ...x, ...patch }: x)}))
    pushToast({ title: 'Updated', desc: `${entity} ${id}`, variant: 'info' })
    auditLog(entity, id, 'update')
  }
  const remove = (entity: string, idField: string, id: string)=> {
    setData(d=> ({ ...d, [entity]: (d[entity]||[]).filter(x=> x[idField]!==id)}))
    pushToast({ title: 'Deleted', desc: `${entity} ${id}`, variant: 'warn' })
    auditLog(entity, id, 'delete')
  }
  const approve = (entity: string, idField: string, id: string, status: string)=> {
    update(entity, idField, id, { status })
  }
  const audit = (action: string, target: string, branch='—')=>{
    setData(d=> ({ ...d, audit: [{ id: uid('AUD'), actor: 'You (Owner)', action, target, branch, time: new Date().toLocaleString(), device: 'Web', result: 'success', ip: '127.0.0.1'}, ...(d.audit||[])]} as any))
  }
  const auditLog = (entity: string, target: string, op: string)=> audit(`${entity}.${op}`, target)

  const value = useMemo(()=> ({ data, add, update, remove, approve, audit, toasts, pushToast, dismissToast }), [data, toasts])

  return <Ctx.Provider value={value as any}>{children}
    <div className="fixed bottom-4 right-4 z-[60] space-y-2 pointer-events-none">
      {toasts.map(t=>(
        <div key={t.id} className={`pointer-events-auto min-w-[300px] max-w-[420px] rounded-2xl border shadow-2xl p-4 flex gap-3 ${t.variant==='success'?'bg-[#E6F7F4] border-teal-100': t.variant==='danger'?'bg-red-50 border-red-200': t.variant==='warn'?'bg-amber-50 border-amber-200':'bg-white border-[#E5E7EB]'}`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${t.variant==='success'?'bg-teal text-white': t.variant==='danger'?'bg-danger text-white': 'bg-navy text-white'}`}>✓</div>
          <div className="flex-1 min-w-0"><div className="text-sm font-bold text-navy leading-none">{t.title}</div>{t.desc && <div className="text-xs text-muted mt-1 truncate">{t.desc}</div>}</div>
          <button onClick={()=> dismissToast(t.id)} className="text-muted hover:text-navy">×</button>
        </div>
      ))}
    </div>
  </Ctx.Provider>
}

export function useStore(){
  const v = useContext(Ctx)
  if(!v) throw new Error('useStore outside provider')
  return v
}
export function useToasts(){
  const { toasts, pushToast, dismissToast } = useStore()
  return { toasts, pushToast, dismissToast }
}
