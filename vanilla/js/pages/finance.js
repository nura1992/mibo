
import { formatCurrency } from '../utils.js'
export function renderFinance(){
  return `<div class="p-6 space-y-4">
    <h1 class="text-2xl font-black text-navy">Finance</h1>
    <p class="text-sm text-muted">Cash • receivables • payables • journals — ledger derived</p>
    <div class="grid md:grid-cols-3 gap-4">
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Cash on hand</div><div class="text-xl font-black">${formatCurrency(420000)}</div><div class="text-xs text-muted">Ikeja Till 01 • vault ₦3,250,000</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Receivables</div><div class="text-xl font-black">${formatCurrency(3420000)}</div><div class="text-xs text-muted">42 overdue • 60+ ₦1.2M</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Payables</div><div class="text-xl font-black">${formatCurrency(1860000)}</div><div class="text-xs text-muted">Emzor • Dangote</div></div>
    </div>
    <div class="p-4 bg-white border rounded-xl"><div class="font-bold">Cashbook (latest 3)</div><div class="mt-2 space-y-2 text-sm"><div class="flex justify-between p-2 bg-soft border rounded-lg"><span>Till 01 Cash • Sales</span><span class="font-bold text-emerald-600">+₦240,000</span></div><div class="flex justify-between p-2 bg-soft border rounded-lg"><span>Operating • Diesel</span><span class="font-bold text-red-600">-₦45,000</span></div></div></div>
  </div>`
}
