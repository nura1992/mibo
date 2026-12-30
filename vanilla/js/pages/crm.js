
import { customers } from '../data.js'
import { formatCurrency } from '../utils.js'
export function renderCRM(){
  return `<div class="p-6 space-y-4">
    <h1 class="text-2xl font-black text-navy">Customers & CRM</h1>
    <p class="text-sm text-muted">Debt aging • loyalty • credit limits — tenant-scoped</p>
    <div class="flex gap-2"><input id="crm-q" placeholder="Search customer, phone…" class="px-3 py-2 bg-white border rounded-xl text-sm flex-1" oninput="window.crmFilter(this.value)"><button class="px-4 py-2 bg-navy text-white rounded-xl text-sm">New Customer</button></div>
    <div class="overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-4 py-2 text-left">Customer</th><th class="px-4 py-2">Phone</th><th class="px-4 py-2 text-right">Balance</th><th class="px-4 py-2">Segment</th></tr></thead><tbody id="crm-tbody" class="divide-y">${customers.map(c=>`<tr><td class="px-4 py-2 font-semibold">${c.name}<div class="text-xs text-muted">${c.branch}</div></td><td class="px-4 py-2 text-center">${c.phone}</td><td class="px-4 py-2 text-right font-bold ${c.balance>0?'text-amber-600':''}">${formatCurrency(c.balance)}</td><td class="px-4 py-2 text-center"><span class="px-2 py-1 bg-soft border rounded-full text-xs">${c.segment}</span></td></tr>`).join('')}</tbody></table></div>
    <script>window.crmFilter=(q)=>{const rows=document.querySelectorAll('#crm-tbody tr'); rows.forEach(r=> r.style.display=r.textContent.toLowerCase().includes(q.toLowerCase())?'':'none')}</script>
  </div>`
}
