
import { kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts } from '../data.js'
import { formatCurrency } from '../utils.js'
export function renderDashboard(){
  return `<div class="p-6 space-y-6">
    <div class="flex justify-between items-start"><div><h1 class="text-2xl font-black text-navy">Dashboard</h1><p class="text-sm text-muted">Ledger-first • tenant-isolated • offline-capable</p></div><div class="flex gap-2"><span class="px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-xs">● Online</span><span class="px-3 py-1 bg-soft border rounded-full text-xs">Ikeja Mall • All branches</span></div></div>
    <div class="grid md:grid-cols-4 gap-4">
      ${kpis.map(k=>`<div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">${k.label}</div><div class="text-xl font-black text-navy">${k.suffix? k.value+k.suffix : formatCurrency(k.value)} <span class="text-xs ${k.trend==='up'?'text-emerald-600':'text-red-600'}">${k.change}</span></div><div class="text-xs text-muted">${k.sub}</div></div>`).join('')}
    </div>
    <div class="grid lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2 p-4 bg-white border rounded-xl">
        <div class="font-bold text-navy">Sales vs Margin (7 days)</div>
        <div class="mt-4 flex items-end gap-2 h-40">
          ${salesTrend.map(s=>`<div class="flex-1 flex flex-col items-center gap-1"><div class="w-full bg-navy rounded-t" style="height:${s.sales/15000}px"></div><div class="w-full bg-teal rounded-t" style="height:${s.margin/8000}px"></div><div class="text-xs text-muted">${s.name}</div></div>`).join('')}
        </div>
        <div class="text-xs text-muted mt-2">Total ${formatCurrency(5924500)} • Margin avg 18.2%</div>
      </div>
      <div class="space-y-4">
        <div class="p-4 bg-white border rounded-xl"><div class="font-bold text-navy text-sm">Branch performance</div><div class="mt-2 space-y-2">${branchPerformance.map(b=>`<div class="flex justify-between text-sm"><span>${b.branch}</span><span class="font-bold">${formatCurrency(b.sales)} <span class="text-xs ${b.growth>0?'text-emerald-600':'text-red-600'}">${b.growth}%</span></span></div>`).join('')}</div></div>
        <div class="p-4 bg-white border rounded-xl"><div class="font-bold text-navy text-sm">Low stock</div><div class="mt-2 space-y-2">${lowStock.map(l=>`<div class="flex justify-between items-center p-2 bg-soft border rounded-lg"><span>${l.image} ${l.name}</span><span class="text-xs font-bold text-red-600">${l.onHand}/${l.reorder}</span></div>`).join('')}</div></div>
      </div>
    </div>
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-white border rounded-xl"><div class="font-bold">Recent sales</div><div class="mt-2 divide-y">${recentSales.map(r=>`<div class="flex justify-between py-2 text-sm"><span>${r.id} • ${r.customer}</span><span class="font-bold">${formatCurrency(r.amount)} • ${r.status}</span></div>`).join('')}</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="font-bold">Alerts</div><div class="mt-2 space-y-2">${alerts.map(a=>`<div class="p-2 border rounded-lg ${a.priority==='high'?'bg-red-50 border-red-200':'bg-amber-50 border-amber-200'}"><div class="text-sm font-semibold">${a.title}</div><div class="text-xs text-muted">${a.desc}</div></div>`).join('')}</div></div>
    </div>
  </div>`
}
