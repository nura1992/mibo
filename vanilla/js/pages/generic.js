
import { formatCurrency } from '../utils.js'
import { branches, stockBatches, stockTransfers, auditLogs, waybills, purchases, branches as br } from '../data.js'
export function renderGeneric(title, desc, key){
  const extras={
    'procurement': `<div class="grid md:grid-cols-3 gap-4 mt-4">
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Pending approval</div><div class="text-xl font-black">₦450,000</div><div class="text-xs text-muted">PO-3021 • Bakery Central</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Suppliers</div><div class="text-xl font-black">4 active</div><div class="text-xs text-muted">98% on-time Emzor</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Last GRN</div><div class="text-xl font-black">GR-3020</div><div class="text-xs text-muted">Peak Milk 42 units → ledger</div></div>
    </div>
    <div class="mt-4 overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-4 py-2 text-left">PO</th><th class="px-4 py-2">Supplier</th><th class="px-4 py-2 text-right">Amount</th><th class="px-4 py-2 text-center">Status</th></tr></thead><tbody class="divide-y">${purchases.map(p=>`<tr><td class="px-4 py-2 mono font-bold">${p.id}</td><td class="px-4 py-2">${p.supplier}</td><td class="px-4 py-2 text-right">${formatCurrency(p.amount)}</td><td class="px-4 py-2 text-center"><span class="px-2 py-1 bg-amber-50 border rounded-full text-xs">${p.status}</span></td></tr>`).join('')}</tbody></table></div>`,
    'logistics': `<div class="mt-4 grid gap-3">${waybills.map(w=>`<div class="p-4 bg-white border rounded-xl flex justify-between items-center"><div><div class="font-bold">${w.id} • ${w.route}</div><div class="text-xs text-muted">${w.driver} • ${w.vehicle} • ${w.items} items</div></div><span class="px-2 py-1 rounded-full text-xs ${w.status==='delivered'?'bg-emerald-50 border-emerald-200':'bg-amber-50 border-amber-200'} border">${w.status}</span></div>`).join('')}</div>`,
    'branches': `<div class="mt-4 grid md:grid-cols-2 gap-4">${branches.map(b=>`<div class="p-4 bg-white border rounded-xl"><div class="font-bold">${b.name} (${b.code})</div><div class="text-xs text-muted">${b.address} • Mgr ${b.manager} • ${b.staff} staff • ${b.tills} tills</div><div class="text-sm font-black mt-1">${formatCurrency(b.salesToday)} today</div></div>`).join('')}</div>`,
    'audit': `<div class="mt-4 overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-3 py-2 text-left">Time</th><th class="px-3 py-2">Actor</th><th class="px-3 py-2">Action</th><th class="px-3 py-2">Target</th></tr></thead><tbody class="divide-y">${auditLogs.map(a=>`<tr><td class="px-3 py-2 text-xs text-muted">${a.time}</td><td class="px-3 py-2">${a.actor}</td><td class="px-3 py-2 mono text-xs">${a.action}</td><td class="px-3 py-2">${a.target}</td></tr>`).join('')}</tbody></table></div>`,
    'offline': `<div class="mt-4 p-4 bg-white border rounded-xl"><div class="text-sm">PWA offline queue — localSeq + idempotency_key preserved. Sync on reconnect.</div><div class="text-xs text-muted mt-2">3 pending • 1 synced • never overwrite posted ledger.</div></div>`,
  }
  return `<div class="p-6 space-y-4">
    <h1 class="text-2xl font-black text-navy">${title}</h1>
    <p class="text-sm text-muted">${desc}</p>
    <div class="p-3 bg-soft border rounded-xl text-xs text-muted">HTML • JS • CSS — no build, XAMPP-ready. Tenant-scoped, ledger-first, offline-capable.</div>
    ${extras[key]||`<div class="grid md:grid-cols-3 gap-4 mt-4"><div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Module</div><div class="font-bold">${title}</div><div class="text-xs text-muted">Live • vanilla JS</div></div><div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Entries</div><div class="font-bold">42</div><div class="text-xs text-muted">Demo data</div></div><div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Status</div><div class="font-bold text-emerald-600">OK</div><div class="text-xs text-muted">No React needed</div></div></div>`}
  </div>`
}
