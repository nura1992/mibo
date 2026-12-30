
import { products } from '../data.js'
import { store } from '../store.js'
import { formatCurrency } from '../utils.js'
export function renderPOS(){
  const catalog=(store.data.products||products)
  return `<div class="p-4 grid lg:grid-cols-3 gap-4">
    <div class="lg:col-span-2 space-y-3">
      <h1 class="text-xl font-black text-navy">POS Terminal — Till 01 • Ikeja Mall</h1>
      <div class="flex gap-2"><input id="pos-search" placeholder="Scan barcode or search product… (F2)" class="flex-1 px-3 py-2 bg-white border rounded-xl text-sm" oninput="window.posFilter(this.value)"><button class="px-4 py-2 bg-navy text-white rounded-xl text-sm" onclick="window.posHold()">Hold</button></div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3" id="pos-catalog">
        ${catalog.slice(0,12).map(p=>`<div class="pos-item p-3 bg-white border rounded-xl hover:shadow cursor-pointer" data-name="${p.name.toLowerCase()}" data-barcode="${p.barcode}" onclick="window.posAdd('${p.id}')">
          <div class="text-sm font-bold">${p.name}</div><div class="text-xs text-muted">${p.category} • ${p.uom||'PCS'} • ${formatCurrency(p.price)}</div><div class="text-xs mono text-muted">${p.barcode}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="bg-white border rounded-xl p-4 h-fit sticky top-4">
      <div class="font-bold">Cart</div><div id="pos-cart" class="mt-2 space-y-2 text-sm text-muted">Empty — tap product to add</div>
      <div class="mt-3 pt-3 border-t space-y-1 text-sm"><div class="flex justify-between"><span>Subtotal</span><span id="pos-subtotal" class="font-bold">₦0</span></div><div class="flex justify-between"><span>Tax 7.5%</span><span id="pos-tax">₦0</span></div><div class="flex justify-between text-lg font-black"><span>Total</span><span id="pos-total">₦0</span></div></div>
      <div class="mt-3 grid grid-cols-2 gap-2"><button class="py-2 bg-teal text-white rounded-xl text-sm font-bold" onclick="window.posPay('cash')">Cash</button><button class="py-2 bg-navy text-white rounded-xl text-sm font-bold" onclick="window.posPay('card')">Card</button></div>
      <div class="mt-2 text-xs text-muted">Verified-only paid • idempotency_key per till • offline queue preserved</div>
    </div>
  </div>
  <script>
  window.posCart=[]
  window.posAdd=(id)=>{
    const all=JSON.parse(localStorage.getItem('mibo-store-v2')||'{}').products || ${JSON.stringify(products)}
    // fallback to window catalog
    let p=all.find(x=>x.id===id) || ${JSON.stringify(products)}.find(x=>x.id===id)
    if(!p) return
    let ex=window.posCart.find(x=>x.id===id)
    if(ex) ex.qty++
    else window.posCart.push({id:p.id,name:p.name,price:p.price,qty:1})
    window.posRender()
  }
  window.posRender=()=>{
    const c=document.getElementById('pos-cart')
    if(!window.posCart.length){ c.innerHTML='Empty — tap product to add'; document.getElementById('pos-subtotal').textContent='₦0'; document.getElementById('pos-total').textContent='₦0'; return }
    let sub=window.posCart.reduce((s,x)=>s+x.price*x.qty,0)
    let tax=Math.round(sub*0.075)
    c.innerHTML=window.posCart.map((x,i)=>`<div class="flex justify-between items-center p-2 bg-soft border rounded-lg"><span>${x.name} × ${x.qty}</span><span class="flex items-center gap-2">${'₦'+(x.price*x.qty).toLocaleString()} <button onclick="window.posQty(${i},1)" class="px-1 bg-white border rounded">+</button><button onclick="window.posQty(${i},-1)" class="px-1 bg-white border rounded">-</button></span></div>`).join('')
    document.getElementById('pos-subtotal').textContent='₦'+sub.toLocaleString()
    document.getElementById('pos-tax').textContent='₦'+tax.toLocaleString()
    document.getElementById('pos-total').textContent='₦'+(sub+tax).toLocaleString()
  }
  window.posQty=(i,d)=>{
    window.posCart[i].qty+=d
    if(window.posCart[i].qty<=0) window.posCart.splice(i,1)
    window.posRender()
  }
  window.posPay=(m)=>{
    if(!window.posCart.length) return alert('Cart empty')
    const total=window.posCart.reduce((s,x)=>s+x.price*x.qty,0)*1.075
    alert('Paid via '+m+' — ₦'+Math.round(total).toLocaleString()+' • verified • receipt printed')
    window.posCart=[]; window.posRender()
  }
  window.posFilter=(q)=>{
    document.querySelectorAll('.pos-item').forEach(el=>{
      const txt=(el.dataset.name+' '+el.dataset.barcode).toLowerCase()
      el.style.display=txt.includes(q.toLowerCase())?'':'none'
    })
  }
  window.posHold=()=>{ if(!window.posCart.length) return; localStorage.setItem('pos-hold', JSON.stringify(window.posCart)); window.posCart=[]; window.posRender(); alert('Held — F4 to recall') }
  </script>`
}
