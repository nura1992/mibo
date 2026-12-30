import { stockBatches, stockTransfers } from '../data.js'
import { formatCurrency } from '../utils.js'

export function renderInventory(){
  // Attach tab handler globally once
  if (!window.invTab) {
    window.invTab = (n)=>{
      const tabs=document.querySelectorAll('.tab-btn')
      tabs.forEach((t,i)=>{ t.className=i===n?'tab-btn px-4 py-2 text-sm font-bold border-b-2 border-navy':'tab-btn px-4 py-2 text-sm text-muted' })
      const c=document.getElementById('inv-content')
      if(!c) return
      if(n===0){
        c.innerHTML = `
        <div class="grid lg:grid-cols-3 gap-4">
          <div class="lg:col-span-2 p-4 bg-white border rounded-xl"><div class="font-bold">Stock by branch</div><div class="mt-3 space-y-3">
            <div class="flex justify-between text-sm"><span>Ikeja Mall (MAIN-IKE)</span><span class="font-bold">${formatCurrency(4200000)}</span></div><div class="h-2 bg-soft rounded-full"><div class="h-full bg-navy rounded-full" style="width:50%"></div></div>
            <div class="flex justify-between text-sm"><span>Lekki Phase 1 (MAIN-LEK)</span><span class="font-bold">${formatCurrency(2800000)}</span></div><div class="h-2 bg-soft rounded-full"><div class="h-full bg-teal rounded-full" style="width:33%"></div></div>
          </div></div>
          <div class="p-4 bg-white border rounded-xl"><div class="text-xs font-bold uppercase text-muted">Expiry alerts</div><div class="mt-2 space-y-2">
            ${stockBatches.slice(0,2).map(b=>`<div class="p-2 border rounded-lg ${b.status==='critical'?'bg-red-50 border-red-200':'bg-amber-50 border-amber-200'}"><div class="text-sm font-bold">${b.product} • ${b.batch}</div><div class="text-xs text-muted">Exp ${b.expiry} • ${b.qty} units • ${b.location}</div></div>`).join('')}
          </div></div>
        </div>`
      }
      if(n===1){
        c.innerHTML=`<div class="overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-4 py-2 text-left">Time</th><th class="px-4 py-2">Product</th><th class="px-4 py-2 text-right">Qty</th><th class="px-4 py-2">Reason</th></tr></thead><tbody class="divide-y"><tr><td class="px-4 py-2 text-xs text-muted">14:22 Today</td><td class="px-4 py-2">Coca-Cola 50cl</td><td class="px-4 py-2 text-right font-bold text-red-600">-2</td><td class="px-4 py-2 text-xs">Sale INV-88421</td></tr><tr><td class="px-4 py-2 text-xs text-muted">11:05</td><td class="px-4 py-2">Flour 50kg</td><td class="px-4 py-2 text-right font-bold text-red-600">-50</td><td class="px-4 py-2 text-xs">Production WO-202</td></tr><tr><td class="px-4 py-2 text-xs text-muted">09:30</td><td class="px-4 py-2">Peak Milk 400g</td><td class="px-4 py-2 text-right font-bold text-emerald-600">+20</td><td class="px-4 py-2 text-xs">GRN GR-3020</td></tr></tbody></table></div>`
      }
      if(n===2){
        c.innerHTML=`<div class="overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-4 py-2 text-left">Batch</th><th class="px-4 py-2">Product</th><th class="px-4 py-2">Expiry</th><th class="px-4 py-2 text-right">Qty</th><th class="px-4 py-2 text-center">Status</th></tr></thead><tbody class="divide-y">${stockBatches.map(b=>`<tr><td class="px-4 py-2 mono font-bold">${b.batch}</td><td class="px-4 py-2">${b.product}</td><td class="px-4 py-2">${b.expiry}<div class="text-xs text-muted">${b.daysToExpiry}d</div></td><td class="px-4 py-2 text-right font-bold">${b.qty}</td><td class="px-4 py-2 text-center"><span class="px-2 py-1 rounded-full text-xs border ${b.status==='critical'?'bg-red-50 border-red-200 text-red-700':b.status==='expiring'?'bg-amber-50 border-amber-200':'bg-emerald-50 border-emerald-200'}">${b.status}</span></td></tr>`).join('')}</tbody></table></div>`
      }
      if(n===3){
        c.innerHTML=`<div class="overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-4 py-2 text-left">Transfer</th><th class="px-4 py-2">From → To</th><th class="px-4 py-2 text-right">Items</th><th class="px-4 py-2 text-center">Status</th></tr></thead><tbody class="divide-y">${stockTransfers.map(t=>`<tr><td class="px-4 py-2 mono">${t.id}<div class="text-xs text-muted">${t.eta}</div></td><td class="px-4 py-2 text-xs">${t.from} → ${t.to}</td><td class="px-4 py-2 text-right font-bold">${t.items}</td><td class="px-4 py-2 text-center">${t.status}</td></tr>`).join('')}</tbody></table></div>`
      }
      if(n===4){
        c.innerHTML=`<div class="p-4 bg-white border rounded-xl"><div class="font-bold">Stock count — SC-8821 • Ikeja Mall</div><div class="text-xs text-muted">142 lines • 18 discrepancies • approval required</div><div class="mt-3 overflow-auto"><table class="w-full text-sm"><thead class="bg-soft"><tr><th class="px-3 py-2 text-left">Product</th><th class="px-3 py-2 text-right">System</th><th class="px-3 py-2 text-right">Counted</th><th class="px-3 py-2 text-right">Diff</th></tr></thead><tbody class="divide-y"><tr><td class="px-3 py-2">Coca-Cola 50cl</td><td class="px-3 py-2 text-right">124</td><td class="px-3 py-2 text-right font-bold">122</td><td class="px-3 py-2 text-right text-red-600 font-bold">-2</td></tr></tbody></table></div></div>`
      }
    }
  }
  return `<div class="p-6 space-y-4">
    <div class="flex justify-between items-start"><div><h1 class="text-2xl font-black text-navy">Inventory & Warehouse</h1><p class="text-sm text-muted">Branch stock • Bins • Ledger • Batches/expiry • Transfers</p></div><div class="flex gap-2"><button class="px-3 py-2 bg-white border rounded-xl text-sm">Stock Count</button><button class="px-3 py-2 bg-white border rounded-xl text-sm">Transfer</button><button class="px-3 py-2 bg-navy text-white rounded-xl text-sm">Receive Stock (GRN)</button></div></div>
    <div class="grid md:grid-cols-4 gap-4">
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Stock on hand</div><div class="text-xl font-black">₦8.47M</div><div class="text-xs text-muted">FIFO • ledger derived</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Low stock</div><div class="text-xl font-black">12 SKUs</div><div class="text-xs text-muted">Reorder ready</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Expiring ≤7d</div><div class="text-xl font-black">8 batches</div><div class="text-xs text-muted">₦186k • FEFO</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">In-transit</div><div class="text-xl font-black">3 transfers</div><div class="text-xs text-muted">62 items • custody</div></div>
    </div>
    <div class="flex gap-2 border-b" id="inv-tabs"><button onclick="window.invTab(0)" class="tab-btn px-4 py-2 text-sm font-bold border-b-2 border-navy">Overview</button><button onclick="window.invTab(1)" class="tab-btn px-4 py-2 text-sm text-muted">Ledger</button><button onclick="window.invTab(2)" class="tab-btn px-4 py-2 text-sm text-muted">Batches & expiry</button><button onclick="window.invTab(3)" class="tab-btn px-4 py-2 text-sm text-muted">Transfers</button><button onclick="window.invTab(4)" class="tab-btn px-4 py-2 text-sm text-muted">Counts</button></div>
    <div id="inv-content">
      <div class="grid lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2 p-4 bg-white border rounded-xl"><div class="font-bold">Stock by branch</div><div class="mt-3 space-y-3">
          <div class="flex justify-between text-sm"><span>Ikeja Mall (MAIN-IKE)</span><span class="font-bold">${formatCurrency(4200000)}</span></div><div class="h-2 bg-soft rounded-full"><div class="h-full bg-navy rounded-full" style="width:50%"></div></div>
          <div class="flex justify-between text-sm"><span>Lekki Phase 1 (MAIN-LEK)</span><span class="font-bold">${formatCurrency(2800000)}</span></div><div class="h-2 bg-soft rounded-full"><div class="h-full bg-teal rounded-full" style="width:33%"></div></div>
        </div></div>
        <div class="p-4 bg-white border rounded-xl"><div class="text-xs font-bold uppercase text-muted">Expiry alerts</div><div class="mt-2 space-y-2">${stockBatches.slice(0,2).map(b=>`<div class="p-2 border rounded-lg ${b.status==='critical'?'bg-red-50 border-red-200':'bg-amber-50 border-amber-200'}"><div class="text-sm font-bold">${b.product} • ${b.batch}</div><div class="text-xs text-muted">Exp ${b.expiry} • ${b.qty} units • ${b.location}</div></div>`).join('')}</div></div>
      </div>
    </div>
  </div>`
}
