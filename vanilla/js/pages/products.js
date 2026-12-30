
import { store } from '../store.js'
import { formatCurrency } from '../utils.js'

const CATEGORY_CONFIGS=[
  {label:'Beverages',group:'Food & Grocery',uoms:['PCS','Carton'],extras:[],hint:'Bottles/cans — PCS or carton'},
  {label:'Groceries',group:'Food & Grocery',uoms:['PCS','Carton','KG'],extras:[],hint:'General staples — PCS/Carton/KG'},
  {label:'Dairy',group:'Food & Grocery',uoms:['PCS','Carton','KG'],extras:['expiryDate'],hint:'Perishable — needs expiry'},
  {label:'Bakery',group:'Food & Grocery',uoms:['PCS','Carton'],extras:['expiryDate'],hint:'Baked daily — expiry 1-3 days'},
  {label:'Fresh Produce',group:'Food & Grocery',uoms:['KG','PCS','Carton'],extras:['expiryDate','weightKg'],hint:'Per KG + expiry'},
  {label:'Food — Perishables',group:'Food & Grocery',uoms:['KG','PCS','Carton'],extras:['expiryDate'],hint:'Food with shelf life — expiry required'},
  {label:'Grains & Staples — Per KG',group:'Food & Grocery',uoms:['KG','Carton','PCS'],extras:['weightKg'],hint:'Rice, beans, garri — sold per kilo'},
  {label:'Butchery — Per KG',group:'Food & Grocery',uoms:['KG','PCS'],extras:['expiryDate','weightKg'],hint:'Meat — KG + expiry'},
  {label:'Fashion - Men Materials',group:'Fashion',uoms:['Yards','Set','PCS','Carton'],extras:['yards'],hint:'Ankara, senator, lace — per yards or set'},
  {label:'Fashion - Women Materials',group:'Fashion',uoms:['Yards','Set','PCS'],extras:['yards'],hint:'Ankara, lace, chiffon — per yards/set'},
  {label:'Fashion - Shoes',group:'Fashion',uoms:['Pair','PCS','Carton'],extras:['shoeSize'],hint:'Sneakers, heels — requires shoe size'},
  {label:'Fashion - Ready-to-Wear (Set of Cloth)',group:'Fashion',uoms:['Set','PCS'],extras:['setOfCloth'],hint:'3-piece sets, complete outfits'},
  {label:'Fashion - Kids Wear',group:'Fashion',uoms:['Set','PCS','Carton'],extras:['setOfCloth'],hint:'Kids sets & separates'},
  {label:'Fashion - Accessories',group:'Fashion',uoms:['PCS','Set'],extras:[],hint:'Bags, caps, belts'},
  {label:'Fashion',group:'Fashion',uoms:['PCS','Yards','Set','Pair','Carton'],extras:[],hint:'General fashion'},
  {label:'Pharmacy',group:'Health',uoms:['PCS','Box','Carton','Bottle'],extras:['expiryDate'],hint:'Drugs — expiry + batch'},
  {label:'Pharmacy - OTC',group:'Health',uoms:['PCS','Box'],extras:['expiryDate'],hint:'Over-the-counter — expiry'},
  {label:'Pharmacy - Prescription',group:'Health',uoms:['PCS','Box'],extras:['expiryDate'],hint:'Prescription — expiry + Rx flag'},
  {label:'Household',group:'General',uoms:['PCS','Carton'],extras:[],hint:'Home & care'},
  {label:'Electronics',group:'General',uoms:['PCS','Carton'],extras:[],hint:'Devices & accessories'},
]
function getCfg(name){ return CATEGORY_CONFIGS.find(c=>c.label===name) }
const SHOE_SIZES=['EU 36','EU 37','EU 38','EU 39','EU 40','EU 41','EU 42','EU 43','EU 44','EU 45','EU 46','EU 47','EU 48','US 6','US 7','US 8','US 9','US 10','US 11','US 12','UK 5','UK 6','UK 7','UK 8','UK 9']

export function renderProducts(){
  const s=store.data
  const products=s.products||[]
  const categories=s.categories||[]
  return `<div class="p-6 space-y-4">
    <div class="flex flex-wrap justify-between gap-3">
      <div><h1 class="text-2xl font-black text-navy">Product Catalogue</h1><p class="text-sm text-muted">SKU • Variants • Categories • Units • Barcodes • Price lists — tenant-scoped</p></div>
      <div class="flex gap-2"><button onclick="window.openImport()" class="px-3 py-2 bg-white border rounded-xl text-sm">📤 Import CSV</button><button onclick="window.openCat()" class="px-3 py-2 bg-white border rounded-xl text-sm">📁 Create Category</button><button onclick="window.openNew()" class="px-3 py-2 bg-navy text-white rounded-xl text-sm">＋ New Product</button></div>
    </div>
    <div class="grid md:grid-cols-4 gap-4">
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Active SKUs</div><div class="text-xl font-black">${products.length.toLocaleString()}</div><div class="text-xs text-muted">${products.filter(p=>p.status==='low').length} low stock • 8 expiring</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Valuation (FIFO)</div><div class="text-xl font-black">₦8.47M</div><div class="text-xs text-muted">Derived from ledger</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Categories</div><div class="text-xl font-black">${categories.length}</div><div class="text-xs text-muted">${[...new Set(categories.map(c=>c.group))].join(' • ')}</div></div>
      <div class="p-4 bg-white border rounded-xl"><div class="text-xs text-muted">Barcodes</div><div class="text-xl font-black">1,340</div><div class="text-xs text-muted">QR + EAN13 • yards/KG</div></div>
    </div>
    <div class="flex gap-2 border-b">
      <button onclick="window.prodTab(0)" id="pt-0" class="px-4 py-2 text-sm font-bold border-b-2 border-navy">All products</button>
      <button onclick="window.prodTab(1)" id="pt-1" class="px-4 py-2 text-sm text-muted">Categories</button>
      <button onclick="window.prodTab(2)" id="pt-2" class="px-4 py-2 text-sm text-muted">Price lists</button>
      <button onclick="window.prodTab(3)" id="pt-3" class="px-4 py-2 text-sm text-muted">Supplier mapping</button>
    </div>
    <div id="prod-content">
      <div class="flex gap-2 mb-3"><input id="prod-q" placeholder="Search by name, SKU, barcode…" class="flex-1 px-3 py-2 bg-white border rounded-xl text-sm" oninput="window.prodSearch(this.value)"><select id="prod-cat" class="px-3 py-2 bg-white border rounded-xl text-sm" onchange="window.prodSearch(document.getElementById('prod-q').value)"><option value="">All categories</option>${categories.map(c=>`<option>${c.name}</option>`).join('')}</select><select class="px-3 py-2 bg-white border rounded-xl text-sm"><option>All statuses</option><option>Active</option><option>Low</option></select></div>
      <div class="overflow-auto bg-white border rounded-xl"><table class="w-full text-sm"><thead class="bg-soft text-xs uppercase"><tr><th class="px-4 py-2 text-left">Product</th><th class="px-4 py-2">Category</th><th class="px-4 py-2 text-right">Cost / Price</th><th class="px-4 py-2 text-right">Stock</th><th class="px-4 py-2">Barcode</th><th class="px-4 py-2 text-center">Status</th></tr></thead><tbody id="prod-tbody" class="divide-y">${products.map(p=>`<tr class="hover:bg-soft/50"><td class="px-4 py-2"><div class="font-semibold flex items-center gap-2">📦 ${p.name} ${p.expiryDate?`<span class="text-[10px] bg-amber-50 border border-amber-200 px-1 py-0.5 rounded-full">exp ${p.expiryDate}</span>`:''}</div><div class="text-xs text-muted mono">${p.id} • UOM ${p.uom||'PCS'} ${p.uom==='Carton'?`• ${p.cartons||0}×${p.pcsPerCarton||12}`:p.uom==='Yards'?`• ${p.yards||p.stock} yards`:p.uom==='KG'?`• ${p.weightKg||p.stock} kg`:p.shoeSize?`• ${p.shoeSize}`:''}</div></td><td class="px-4 py-2"><span class="px-2 py-1 bg-soft border rounded-full text-xs">${p.category}</span></td><td class="px-4 py-2 text-right"><div class="font-bold">${formatCurrency(p.price)}</div><div class="text-xs text-muted">${formatCurrency(p.cost)} cost • ${p.price?Math.round((1-p.cost/p.price)*100):0}% margin</div></td><td class="px-4 py-2 text-right"><span class="font-bold ${p.status==='low'?'text-red-600':'text-navy'}">${p.stock} ${p.uom==='Yards'?'yds':p.uom==='KG'?'kg':p.uom==='Pair'?'pairs':''}</span><div class="text-xs text-muted">reorder ${p.reorderLevel||20}</div></td><td class="px-4 py-2 mono text-xs">${p.barcode}<div class="text-muted">EAN13 • scannable</div></td><td class="px-4 py-2 text-center"><span class="px-2 py-1 rounded-full text-xs border ${p.status==='low'?'bg-red-50 border-red-200 text-red-700':p.expiryDate && new Date(p.expiryDate)<new Date()?'bg-red-50 border-red-200 text-red-700':'bg-emerald-50 border-emerald-200 text-emerald-700'}">${p.expiryDate && new Date(p.expiryDate)<new Date()?'expired':p.status}</span></td></tr>`).join('')}</tbody></table></div>
      <div class="p-3 text-xs text-muted border-t bg-white border rounded-b-xl">Showing ${products.length} SKUs • Tenant-scoped (tenant_id, sku) • RLS — defence in depth</div>
    </div>
    <!-- Modals -->
    <div id="modal-new" class="fixed inset-0 hidden z-50"><div class="absolute inset-0 modal-backdrop" onclick="window.closeNew()"></div><div class="absolute inset-0 flex items-center justify-center p-4"><div class="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-auto"><div class="p-4 border-b flex justify-between items-center"><div class="font-bold">New Product — catalogue</div><button onclick="window.closeNew()" class="px-3 py-1 bg-soft border rounded-xl">×</button></div><div class="p-4 space-y-3">
      <div id="cat-hint" class="p-2 bg-soft border rounded-xl text-xs"></div>
      <div class="grid md:grid-cols-2 gap-3">
        <div class="md:col-span-2"><label class="text-xs font-bold">Product name *</label><input id="np-name" placeholder="Ankara Men 6 yards / Amoxicillin 500mg / Tomatoes Per KG" class="w-full px-3 py-2 border rounded-xl text-sm"></div>
        <div><label class="text-xs font-bold">Category *</label><select id="np-category" class="w-full px-3 py-2 border rounded-xl text-sm" onchange="window.npCategoryChange()">${['Fashion','Food & Grocery','Health','General'].map(g=>`<optgroup label="${g}">${CATEGORY_CONFIGS.filter(c=>c.group===g).map(c=>`<option value="${c.label}">${c.label}</option>`).join('')}</optgroup>`).join('')}</select></div>
        <div><label class="text-xs font-bold">Supplier</label><input id="np-supplier" value="Dangote Mills" class="w-full px-3 py-2 border rounded-xl text-sm"></div>
        <div><label class="text-xs font-bold">Selling price (₦) *</label><input id="np-price" type="number" placeholder="15000" class="w-full px-3 py-2 border rounded-xl text-sm"></div>
        <div><label class="text-xs font-bold">Cost price (₦) *</label><input id="np-cost" type="number" placeholder="11000" class="w-full px-3 py-2 border rounded-xl text-sm"></div>
        <div><label class="text-xs font-bold">Stock unit *</label><select id="np-uom" class="w-full px-3 py-2 border rounded-xl text-sm" onchange="window.npUomChange()"></select></div>
        <div><label class="text-xs font-bold">Reorder level</label><input id="np-reorder" type="number" value="20" class="w-full px-3 py-2 border rounded-xl text-sm"></div>
      </div>
      <div id="np-stock-area"></div>
      <div id="np-extras"></div>
      <div><label class="text-xs font-bold">Barcode — scan or type</label><div class="flex gap-2"><input id="np-barcode" placeholder="5449000000996" class="flex-1 px-3 py-2 border rounded-xl text-sm"><button onclick="window.npScan()" class="px-3 py-2 bg-white border rounded-xl text-sm">📷 Scan (demo)</button></div></div>
      <div><label class="text-xs font-bold">Description</label><input id="np-desc" placeholder="Fabric: Ankara 6 yards per set" class="w-full px-3 py-2 border rounded-xl text-sm"></div>
      <div id="np-error" class="hidden p-2 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700"></div>
      <div class="flex justify-end gap-2"><button onclick="window.closeNew()" class="px-4 py-2 bg-white border rounded-xl text-sm">Cancel</button><button onclick="window.createProduct()" class="px-4 py-2 bg-navy text-white rounded-xl text-sm">Create product</button></div>
    </div></div></div></div>

    <div id="modal-cat" class="fixed inset-0 hidden z-50"><div class="absolute inset-0 modal-backdrop" onclick="window.closeCat()"></div><div class="absolute inset-0 flex items-center justify-center p-4"><div class="bg-white rounded-2xl w-full max-w-lg"><div class="p-4 border-b flex justify-between"><div class="font-bold">Create Category — with supports</div><button onclick="window.closeCat()" class="px-3 py-1 bg-soft border rounded-xl">×</button></div><div class="p-4 space-y-3"><input id="cat-name" placeholder="Fashion - Shoes / Grains Per KG" class="w-full px-3 py-2 border rounded-xl text-sm"><div class="grid grid-cols-2 gap-2"><select id="cat-group" class="px-3 py-2 border rounded-xl text-sm"><option>Food & Grocery</option><option>Fashion</option><option>Health</option><option>General</option></select><input id="cat-uoms" placeholder="Yards,Set,Pair or KG,PCS" value="PCS,Carton" class="px-3 py-2 border rounded-xl text-sm"></div><input id="cat-extras" placeholder="shoeSize, expiryDate, yards" class="w-full px-3 py-2 border rounded-xl text-sm"><input id="cat-desc" placeholder="Description" class="w-full px-3 py-2 border rounded-xl text-sm"><div id="cat-error" class="hidden p-2 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700"></div><button onclick="window.doCreateCat()" class="w-full py-2 bg-navy text-white rounded-xl text-sm">Create category</button></div></div></div></div>

    <div id="modal-import" class="fixed inset-0 hidden z-50"><div class="absolute inset-0 modal-backdrop" onclick="window.closeImport()"></div><div class="absolute inset-0 flex items-center justify-center p-4"><div class="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-auto"><div class="p-4 border-b flex justify-between"><div class="font-bold">Import Products — CSV</div><button onclick="window.closeImport()" class="px-3 py-1 bg-soft border rounded-xl">×</button></div><div class="p-4 space-y-3">
      <div class="flex gap-2"><button onclick="window.downloadSample()" class="px-3 py-2 bg-white border rounded-xl text-sm">⬇️ Download sample</button><label class="px-3 py-2 bg-navy text-white rounded-xl text-sm cursor-pointer"><input type="file" accept=".csv" class="hidden" onchange="window.handleCSV(event)"> Choose CSV file</label></div>
      <div class="p-2 bg-soft border rounded-xl text-xs text-muted">Expected: name, category, price, cost, stock, uom, cartons, pcsPerCarton, yards, setCount, setItems, shoeSize, weightKg, expiryDate, barcode, supplier, reorderLevel</div>
      <div id="csv-summary" class="flex gap-2 text-xs"></div>
      <div id="csv-filters" class="hidden p-3 bg-soft border rounded-xl space-y-2"><div class="flex gap-2"><input id="csv-q" placeholder="Filter by name, barcode…" class="flex-1 px-3 py-2 bg-white border rounded-xl text-sm" oninput="window.csvApply()"><select id="csv-cat" class="px-2 py-2 bg-white border rounded-xl text-sm" onchange="window.csvApply()"><option value="All">All categories</option></select><select id="csv-uom" class="px-2 py-2 bg-white border rounded-xl text-sm" onchange="window.csvApply()"><option value="All">All UOMs</option></select><select id="csv-issue" class="px-2 py-2 bg-white border rounded-xl text-sm" onchange="window.csvApply()"><option value="All">All rows</option><option value="Valid">✓ Valid only</option><option value="Missing price">Missing price</option><option value="Missing expiry/size">Missing expiry/size</option><option value="Duplicate barcode">Duplicate barcode</option></select></div><div class="flex gap-2"><button onclick="window.csvSelectFiltered(true)" class="px-3 py-1 bg-white border rounded-xl text-xs">Select filtered</button><button onclick="window.csvSelectFiltered(false)" class="px-3 py-1 bg-white border rounded-xl text-xs">Deselect filtered</button><button onclick="window.csvSelectAll(true)" class="px-3 py-1 bg-white border rounded-xl text-xs">Select all</button><span id="csv-filter-info" class="text-xs text-muted ml-auto"></span></div></div>
      <div class="border rounded-xl overflow-hidden"><div class="px-3 py-2 bg-soft border-b flex justify-between"><span class="text-sm font-bold" id="csv-head">Preview • 0 rows</span><button onclick="window.csvClear()" class="px-2 py-1 bg-white border rounded-xl text-xs">Clear</button></div><div class="overflow-auto max-h-[300px]"><table class="w-full text-xs"><thead class="bg-soft sticky top-0"><tr><th class="px-2 py-2"><input type="checkbox" id="csv-check-all" onchange="window.csvToggleAll(this.checked)"></th><th class="px-2 py-2 text-left">Name</th><th class="px-2 py-2">Category</th><th class="px-2 py-2 text-right">Price</th><th class="px-2 py-2 text-right">Stock</th><th class="px-2 py-2">UOM</th><th class="px-2 py-2">Issue</th></tr></thead><tbody id="csv-tbody"></tbody></table></div></div>
      <div class="flex justify-end gap-2"><button onclick="window.closeImport()" class="px-4 py-2 bg-white border rounded-xl text-sm">Close</button><button onclick="window.confirmImport()" id="csv-import-btn" class="px-4 py-2 bg-navy text-white rounded-xl text-sm">Import selected (0)</button></div>
    </div></div></div></div>
  </div>`
}


// --- handlers (global) ---
window.prodTab=(n)=>{
  document.querySelectorAll('[id^="pt-"]').forEach((b,i)=>{ b.className=i===n?'px-4 py-2 text-sm font-bold border-b-2 border-navy':'px-4 py-2 text-sm text-muted' })
  const c=document.getElementById('prod-content')
  if(n===0) location.hash='#products'
  if(n===1){
    const cats=store.data.categories||[]
    c.innerHTML=`<div class="space-y-4">
      <div class="flex justify-between"><h3 class="font-black">Categories • ${cats.length} • grouped</h3><button onclick="window.openCat()" class="px-3 py-2 bg-navy text-white rounded-xl text-sm">＋ Create Category</button></div>
      ${['Fashion','Food & Grocery','Health','General'].map(g=>{
        const list=cats.filter(x=>x.group===g)
        if(!list.length) return ''
        return `<div class="space-y-2"><div class="text-xs font-bold uppercase tracking-widest text-muted">${g} • ${list.length}</div><div class="grid md:grid-cols-3 gap-3">${list.map(cc=>{
          const cfg=CATEGORY_CONFIGS.find(x=>x.label===cc.name)
          return `<div class="p-4 bg-white border rounded-xl border-l-4" style="border-left-color:${g==='Fashion'?'#8B5CF6':g==='Health'?'#0F9D8A':g==='Food & Grocery'?'#F59E0B':'#64748B'}"><div class="font-semibold">${cc.name}</div><div class="text-xs text-muted">${cc.description||cfg?.hint||''}</div><div class="flex flex-wrap gap-1 mt-2">${(cfg?.uoms||[]).map(u=>`<span class="text-[10px] bg-soft border px-1.5 py-0.5 rounded-full">${u}</span>`).join('')}${(cfg?.extras||[]).map(e=>`<span class="text-[10px] bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full">${e}</span>`).join('')}</div><div class="text-xs text-muted mt-2">${cc.count} SKUs</div></div>`
        }).join('')}</div></div>`
      }).join('')}
    </div>`
  }
  if(n===2) c.innerHTML=`<div class="p-4 bg-white border rounded-xl"><div class="font-bold">Price levels — branch & customer tier aware</div><table class="w-full text-sm mt-3"><thead class="bg-soft"><tr><th class="px-3 py-2 text-left">List</th><th class="px-3 py-2">Applies to</th><th class="px-3 py-2 text-right">Adjustment</th></tr></thead><tbody class="divide-y"><tr><td class="px-3 py-2">Retail</td><td class="px-3 py-2 text-xs">Default</td><td class="px-3 py-2 text-right">—</td></tr><tr><td class="px-3 py-2">Wholesale B</td><td class="px-3 py-2 text-xs">Bulk Mart Ltd + 12</td><td class="px-3 py-2 text-right font-bold text-teal">-10%</td></tr></tbody></table></div>`
  if(n===3) c.innerHTML=`<div class="p-4 bg-white border rounded-xl"><div class="font-bold">Supplier mapping</div><div class="text-xs text-muted">Each product can be sourced from multiple suppliers.</div><table class="w-full text-sm mt-3"><thead class="bg-soft"><tr><th class="px-3 py-2 text-left">Product</th><th class="px-3 py-2">Supplier</th><th class="px-3 py-2 text-right">Cost</th></tr></thead><tbody class="divide-y"><tr><td class="px-3 py-2">Flour 50kg</td><td class="px-3 py-2">Dangote Flour Mills</td><td class="px-3 py-2 text-right">₦32,000</td></tr></tbody></table></div>`
}
window.prodSearch=(q)=>{
  const cat=document.getElementById('prod-cat')?.value||''
  const rows=document.querySelectorAll('#prod-tbody tr')
  rows.forEach(r=>{
    const txt=r.textContent.toLowerCase()
    const okQ=!q || txt.includes(q.toLowerCase())
    const okC=!cat || r.textContent.includes(cat)
    r.style.display=(okQ && okC)?'':'none'
  })
}
window.openNew=()=>{
  document.getElementById('modal-new').classList.remove('hidden')
  window.npCategoryChange()
}
window.closeNew=()=> document.getElementById('modal-new').classList.add('hidden')
window.openCat=()=> document.getElementById('modal-cat').classList.remove('hidden')
window.closeCat=()=> document.getElementById('modal-cat').classList.add('hidden')
window.openImport=()=> document.getElementById('modal-import').classList.remove('hidden')
window.closeImport=()=> document.getElementById('modal-import').classList.add('hidden')

// New Product logic
window.npCategoryChange=()=>{
  const cat=document.getElementById('np-category').value
  const cfg=getCfg(cat)||{group:'General',uoms:['PCS','Carton'],extras:[],hint:''}
  document.getElementById('cat-hint').innerHTML=`<span class="px-2 py-1 rounded-full text-white text-xs font-bold ${cfg.group==='Fashion'?'bg-purple-600':cfg.group==='Health'?'bg-teal':cfg.group==='Food & Grocery'?'bg-amber-500':'bg-navy'}">${cfg.group}</span> <span class="text-muted">${cfg.hint}</span> <span class="ml-2">${cfg.uoms.map(u=>`<span class="bg-white border px-1.5 py-0.5 rounded-full text-xs">${u}</span>`).join('')}</span>`
  const uomSel=document.getElementById('np-uom')
  uomSel.innerHTML=cfg.uoms.map(u=>`<option value="${u}">${u} ${u==='Yards'?'— per yards':u==='Set'?'— set':u==='KG'?'— per KG':u==='Pair'?'— pair':''}</option>`).join('')
  window.npUomChange()
}
window.npUomChange=()=>{
  const uom=document.getElementById('np-uom').value
  const cat=document.getElementById('np-category').value
  const cfg=getCfg(cat)||{extras:[]}
  const area=document.getElementById('np-stock-area')
  const extras=document.getElementById('np-extras')
  let html=''
  if(uom==='PCS') html=`<div class="grid grid-cols-2 gap-3 p-3 bg-soft border rounded-xl"><div class="col-span-2 text-xs font-bold uppercase text-muted">Number in stock — PCS</div><div><label class="text-xs font-bold">Number of PCS *</label><input id="np-stock" type="number" placeholder="48" class="w-full px-3 py-2 border rounded-xl text-sm"></div><div class="flex items-end"><div class="w-full p-2 bg-white border rounded-xl text-center"><div class="text-xs text-muted">Total</div><div class="font-black" id="np-total-preview">0 pcs</div></div></div></div>`
  else if(uom==='Carton') html=`<div class="grid grid-cols-3 gap-3 p-3 bg-soft border rounded-xl"><div class="col-span-3 text-xs font-bold uppercase text-muted">Number in stock — Carton</div><div><label class="text-xs font-bold">Cartons *</label><input id="np-cartons" type="number" placeholder="10" class="w-full px-3 py-2 border rounded-xl text-sm"></div><div><label class="text-xs font-bold">PCS per carton *</label><select id="np-pcs" class="w-full px-3 py-2 border rounded-xl text-sm">${Array.from({length:99},(_,i)=>i+2).map(n=>`<option value="${n}">${n} pcs / carton</option>`).join('')}<option value="custom">Custom</option></select></div><div id="np-custom-wrap" class="hidden"><label class="text-xs font-bold">Custom pcs</label><input id="np-pcs-custom" type="number" placeholder="27" class="w-full px-3 py-2 border rounded-xl text-sm"></div></div>`
  else if(uom==='Yards') html=`<div class="grid grid-cols-2 gap-3 p-3 bg-purple-50 border border-purple-200 rounded-xl"><div class="col-span-2 text-xs font-bold uppercase text-purple-700">Fashion — per yards</div><div><label class="text-xs font-bold">Yards in stock *</label><input id="np-yards" type="number" placeholder="60" class="w-full px-3 py-2 border rounded-xl text-sm"></div><div><label class="text-xs font-bold">Yards per piece</label><select class="w-full px-3 py-2 border rounded-xl text-sm"><option>6 yards — full bale</option><option>4 yards — per set</option></select></div></div>`
  else if(uom==='Set') html=`<div class="grid grid-cols-3 gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-xl"><div class="col-span-3 text-xs font-bold uppercase text-indigo-700">Set of cloth</div><div><label class="text-xs font-bold">Number of sets *</label><input id="np-setcount" type="number" placeholder="15" class="w-full px-3 py-2 border rounded-xl text-sm"></div><div><label class="text-xs font-bold">Items per set</label><select id="np-setitems" class="w-full px-3 py-2 border rounded-xl text-sm"><option value="2">2 pcs — top + wrapper</option><option value="3" selected>3 pcs — complete</option><option value="4">4 pcs — family set</option></select></div><div class="flex items-end"><div class="w-full p-2 bg-white border rounded-xl text-center"><div class="text-xs text-muted">Total pcs</div><div class="font-black" id="np-total-preview">0 pcs</div></div></div></div>`
  else if(uom==='KG') html=`<div class="grid grid-cols-2 gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl"><div class="col-span-2 text-xs font-bold text-amber-700">Per KG / Kilo</div><div><label class="text-xs font-bold">Weight (KG) *</label><input id="np-weight" type="number" step="0.01" placeholder="25.5" class="w-full px-3 py-2 border rounded-xl text-sm"></div><div class="flex items-end"><div class="w-full p-2 bg-white border rounded-xl text-center"><div class="text-xs text-muted">Total</div><div class="font-black" id="np-total-preview">0 kg</div></div></div></div>`
  else if(uom==='Pair') html=`<div class="p-3 bg-soft border rounded-xl"><div class="text-xs font-bold">Pair — shoe collection</div><div class="text-xs text-muted">Use shoe size selector below. Stock = pairs.</div></div>`
  area.innerHTML=html
  // extras
  let ex=''
  if(cat==='Fashion - Shoes'){
    ex+=`<div class="p-3 bg-purple-50 border border-purple-200 rounded-xl"><div class="text-xs font-bold text-purple-700">Shoe size *</div><div class="grid grid-cols-2 gap-3 mt-2"><div><label class="text-xs font-bold">Size *</label><select id="np-shoesize" class="w-full px-3 py-2 border rounded-xl text-sm"><option value="">Select size</option>${SHOE_SIZES.map(s=>`<option>${s}</option>`).join('')}<option value="custom">Custom</option></select></div><div><label class="text-xs font-bold">Pairs in stock *</label><input id="np-stock" type="number" placeholder="12" class="w-full px-3 py-2 border rounded-xl text-sm"></div></div></div>`
  }
  if(cfg.extras.includes('expiryDate')){
    ex+=`<div class="p-3 bg-amber-50 border border-amber-200 rounded-xl"><div class="text-xs font-bold text-amber-700">Expiry date * — ${cfg.group}</div><div class="grid grid-cols-2 gap-3 mt-2"><div><label class="text-xs font-bold">Expiry date *</label><input id="np-expiry" type="date" class="w-full px-3 py-2 border rounded-xl text-sm"></div><div class="flex items-end"><label class="flex items-center gap-2 text-sm p-2 bg-white border rounded-xl w-full"><input type="checkbox" id="np-rx"> Requires prescription</label></div></div><div class="text-xs text-muted mt-1">FEFO • 30-day warning • Expired blocks POS</div></div>`
  }
  extras.innerHTML=ex
  // bind pcs custom toggle
  setTimeout(()=>{
    const sel=document.getElementById('np-pcs')
    if(sel) sel.addEventListener('change',()=>{
      const wrap=document.getElementById('np-custom-wrap')
      if(wrap) wrap.classList.toggle('hidden', sel.value!=='custom')
    })
  },0)
}
window.createProduct=()=>{
  const name=document.getElementById('np-name').value.trim()
  const category=document.getElementById('np-category').value
  const price=Number(document.getElementById('np-price').value)
  const cost=Number(document.getElementById('np-cost').value)
  const uom=document.getElementById('np-uom').value
  const supplier=document.getElementById('np-supplier').value
  const barcode=document.getElementById('np-barcode').value || String(Math.floor(1000000000000+Math.random()*900000000000))
  const cfg=getCfg(category)||{extras:[]}
  const errEl=document.getElementById('np-error')
  function err(m){ errEl.textContent=m; errEl.classList.remove('hidden'); }
  if(!name||!price||!cost){ err('Name, price and cost are required.'); return }
  let stock=0, cartons=0, pcsPerCarton=12, yards, setCount, setItems, weightKg, shoeSize, expiryDate
  if(uom==='PCS') stock=Number(document.getElementById('np-stock')?.value||0)
  else if(uom==='Carton'){ cartons=Number(document.getElementById('np-cartons')?.value||0); let p=document.getElementById('np-pcs')?.value; if(p==='custom') pcsPerCarton=Number(document.getElementById('np-pcs-custom')?.value||0); else pcsPerCarton=Number(p||12); if(!pcsPerCarton||pcsPerCarton<2){ err('PCS per carton must be at least 2'); return } stock=cartons*pcsPerCarton }
  else if(uom==='Yards'){ yards=Number(document.getElementById('np-yards')?.value||0); stock=yards }
  else if(uom==='Set'){ setCount=Number(document.getElementById('np-setcount')?.value||0); setItems=Number(document.getElementById('np-setitems')?.value||3); stock=setCount*setItems }
  else if(uom==='KG'){ weightKg=Number(document.getElementById('np-weight')?.value||0); stock=weightKg }
  else if(uom==='Pair'){ stock=Number(document.getElementById('np-stock')?.value||0); shoeSize=document.getElementById('np-shoesize')?.value }
  if(category==='Fashion - Shoes' && !shoeSize){ err('Shoe size is required for Fashion - Shoes.'); return }
  if(cfg.extras.includes('expiryDate')){ expiryDate=document.getElementById('np-expiry')?.value; if(!expiryDate){ err('Expiry date is required for this category (Pharmacy / Food perishables).'); return } }
  const id='PR-'+Math.floor(10000+Math.random()*90000)
  const prod={id,name,category,price,cost,stock,barcode,status:stock<20?'low':'active',supplier,uom,cartons,pcsPerCarton,yards,setCount,setItems,shoeSize,weightKg,expiryDate,reorderLevel:20}
  store.add('products', prod)
  // bump category count
  let cats=store.data.categories
  let found=cats.find(c=>c.name===category)
  if(found) found.count++
  else cats.unshift({id:'cat-'+Date.now(),name:category,group:cfg.group,count:1,status:'active',description:cfg.hint})
  localStorage.setItem('mibo-store-v2', JSON.stringify(store.data))
  errEl.classList.add('hidden')
  window.closeNew()
  // re-render current view
  location.hash='#products'; location.reload()
}
window.npScan=()=>{
  const code=String(Math.floor(1000000000000+Math.random()*900000000000))
  document.getElementById('np-barcode').value=code
}
window.doCreateCat=()=>{
  const name=document.getElementById('cat-name').value.trim()
  const group=document.getElementById('cat-group').value
  const uoms=document.getElementById('cat-uoms').value
  const extras=document.getElementById('cat-extras').value
  const desc=document.getElementById('cat-desc').value
  const errEl=document.getElementById('cat-error')
  if(!name){ errEl.textContent='Category name is required'; errEl.classList.remove('hidden'); return }
  if(store.data.categories.some(c=>c.name.toLowerCase()===name.toLowerCase())){ errEl.textContent='Category already exists'; errEl.classList.remove('hidden'); return }
  const newCat={id:'cat-'+Date.now(),name,group,count:0,status:'active',description:desc}
  store.data.categories.unshift(newCat)
  CATEGORY_CONFIGS.push({label:name,group,uoms:uoms.split(',').map(s=>s.trim()).filter(Boolean),extras:extras?extras.split(',').map(s=>s.trim()).filter(Boolean):[],hint:desc||`Custom • ${uoms}`})
  store.add('categories', newCat)
  errEl.classList.add('hidden')
  window.closeCat()
  location.reload()
}

// CSV import
let csvPreview=[], csvSelected=new Set()
function csvIssue(r, dupSet){
  if(!r.price || Number(r.price)<=0) return 'Missing price'
  const cfg=getCfg(r.category)
  if(cfg?.extras.includes('expiryDate') && !r.expiryDate) return 'Missing expiry/size'
  if(r.category==='Fashion - Shoes' && !r.shoeSize) return 'Missing expiry/size'
  if(r.barcode && dupSet.has(r.barcode)) return 'Duplicate barcode'
  return null
}
window.downloadSample=()=>{
  const csv=`name,category,price,cost,stock,uom,cartons,pcsPerCarton,yards,setCount,setItems,shoeSize,weightKg,expiryDate,barcode,supplier,reorderLevel
"Peak Milk 400g",Beverages,700,520,48,PCS,,,,,,,5449000000996,Nestlé Nigeria,20
"Ankara Men 6 yards",Fashion - Men Materials,15000,11000,60,Yards,,,6,,,,5449000000997,Men Material Hub,10
"Nike Air Max — EU 42",Fashion - Shoes,45000,32000,12,Pair,,,,,EU 42,,5449000000998,Shoe World,5
"Tomatoes (Per KG)",Fresh Produce,1200,800,25,KG,,,,25,,2027-01-10,5449000000999,Market Fresh,10
"Amoxicillin 500mg",Pharmacy,2500,1800,100,PCS,,,,,,2027-06-15,5449000001000,Emzor Pharma,20
"Indomie Carton 40x70g",Groceries,3200,2800,120,Carton,10,12,,,,,,5449000001001,Dangote Foods,40`
  const blob=new Blob([csv],{type:'text/csv'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='mibo_products_sample.csv'; a.click(); URL.revokeObjectURL(url)
}
window.handleCSV=(e)=>{
  const file=e.target.files[0]; if(!file) return
  const reader=new FileReader()
  reader.onload=()=>{
    try{
      const text=reader.result
      const lines=text.split(/\\r?\\n/).filter(l=>l.trim())
      if(lines.length<2) return
      const header=lines[0].split(',').map(h=>h.trim().replace(/^"|"$/g,'').toLowerCase())
      const rows=lines.slice(1).map(line=>{
        const vals=line.match(/(".*?"|[^,]+)(?=\\s*,|\\s*$)/g)?.map(v=>v.replace(/^"|"$/g,'').trim()) || line.split(',').map(v=>v.trim())
        const obj={}; header.forEach((h,i)=> obj[h]=vals[i]||''); return obj
      })
      const parsed=rows.filter(r=>r.name).map(r=>{
        let uom=(r.uom||'PCS').toUpperCase()
        if(uom==='CARTON') uom='Carton'; else if(uom==='YARDS'||uom==='YARD') uom='Yards'; else if(uom==='SET') uom='Set'; else if(uom==='KG'||uom==='KILO') uom='KG'; else if(uom==='PAIR') uom='Pair'; else uom='PCS'
        const cartons=Number(r.cartons||0); const pcsPerCarton=Number(r.pcspercarton||12); const stockRaw=Number(r.stock||0)
        let stock=stockRaw; if(uom==='Carton') stock=cartons*(pcsPerCarton||12); else if(uom==='Yards') stock=Number(r.yards||stockRaw); else if(uom==='Set') stock=Number(r.setcount||stockRaw); else if(uom==='KG') stock=Number(r.weightkg||stockRaw)
        return {name:r.name,category:r.category||'General',price:Number(r.price||0),cost:Number(r.cost||0),stock,uom,cartons,pcsPerCarton:pcsPerCarton||12,yards:r.yards?Number(r.yards):undefined,setCount:r.setcount?Number(r.setcount):undefined,setItems:r.setitems?Number(r.setitems):undefined,shoeSize:r.shoesize||undefined,weightKg:r.weightkg?Number(r.weightkg):undefined,expiryDate:r.expirydate||undefined,barcode:r.barcode||String(Math.floor(1000000000000+Math.random()*900000000000)),supplier:r.supplier||'—',reorderLevel:Number(r.reorderlevel||20),status:stock<20?'low':'active'}
      })
      csvPreview=parsed; csvSelected=new Set(parsed.map((_,i)=>i))
      window.csvRender()
    }catch(err){ alert(err.message) }
  }
  reader.readAsText(file); e.target.value=''
}
window.csvRender=()=>{
  if(!csvPreview.length) return
  const cats=[...new Set(csvPreview.map(r=>r.category))], uoms=[...new Set(csvPreview.map(r=>r.uom))]
  document.getElementById('csv-cat').innerHTML='<option value="All">All categories</option>'+cats.map(c=>`<option>${c}</option>`).join('')
  document.getElementById('csv-uom').innerHTML='<option value="All">All UOMs</option>'+uoms.map(u=>`<option>${u}</option>`).join('')
  document.getElementById('csv-filters').classList.remove('hidden')
  window.csvApply()
}
window.csvApply=()=>{
  const q=(document.getElementById('csv-q').value||'').toLowerCase()
  const cat=document.getElementById('csv-cat').value
  const uom=document.getElementById('csv-uom').value
  const issueF=document.getElementById('csv-issue').value
  const existing=new Set((store.data.products||[]).map(p=>p.barcode))
  const dupCounts={}; csvPreview.forEach(r=>{ if(r.barcode) dupCounts[r.barcode]=(dupCounts[r.barcode]||0)+1 }); const dupSet=new Set(Object.keys(dupCounts).filter(k=>dupCounts[k]>1)); csvPreview.forEach(r=>{ if(existing.has(r.barcode)) dupSet.add(r.barcode) })
  let filtered=csvPreview.map((r,i)=>({r,i,issue:csvIssue(r,dupSet)}))
  if(q) filtered=filtered.filter(f=> `${f.r.name} ${f.r.category} ${f.r.barcode}`.toLowerCase().includes(q))
  if(cat!=='All') filtered=filtered.filter(f=> f.r.category===cat)
  if(uom!=='All') filtered=filtered.filter(f=> f.r.uom===uom)
  if(issueF==='Valid') filtered=filtered.filter(f=> !f.issue)
  else if(issueF==='Missing price') filtered=filtered.filter(f=> f.issue==='Missing price')
  else if(issueF==='Missing expiry/size') filtered=filtered.filter(f=> f.issue==='Missing expiry/size')
  else if(issueF==='Duplicate barcode') filtered=filtered.filter(f=> f.issue==='Duplicate barcode')
  const valid=csvPreview.filter(r=>!csvIssue(r,dupSet)).length
  document.getElementById('csv-summary').innerHTML=`<span class="px-2 py-1 bg-soft border rounded-full font-bold">${csvPreview.length} loaded</span><span class="px-2 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full font-bold">${valid} valid</span>${csvPreview.length-valid?`<span class="px-2 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full font-bold">${csvPreview.length-valid} with issues</span>`:''}<span class="px-2 py-1 bg-white border rounded-full">${csvSelected.size} selected</span><span class="px-2 py-1 bg-white border rounded-full">filtered ${filtered.length} shown</span>`
  document.getElementById('csv-head').textContent=`Preview • ${filtered.length} of ${csvPreview.length} rows ${filtered.length!==csvPreview.length?'(filtered)':''}`
  document.getElementById('csv-filter-info').textContent=filtered.filter(f=>csvSelected.has(f.i)).length+' selected in view'
  document.getElementById('csv-import-btn').textContent=`Import selected (${csvSelected.size}/${csvPreview.length})`
  document.getElementById('csv-tbody').innerHTML=filtered.map(f=>`<tr class="${f.issue?'bg-amber-50':''} ${csvSelected.has(f.i)?'':'opacity-60'}"><td class="px-2 py-1 text-center"><input type="checkbox" ${csvSelected.has(f.i)?'checked':''} onchange="window.csvToggle(${f.i},this.checked)"></td><td class="px-2 py-1 font-medium">${f.r.name}</td><td class="px-2 py-1">${f.r.category}</td><td class="px-2 py-1 text-right ${!f.r.price?'text-red-600 font-bold':''}">${f.r.price}</td><td class="px-2 py-1 text-right">${f.r.stock} ${f.r.uom==='Yards'?'yds':f.r.uom==='KG'?'kg':''}</td><td class="px-2 py-1"><span class="px-1.5 py-0.5 bg-soft border rounded-full">${f.r.uom}</span></td><td class="px-2 py-1">${f.r.shoeSize?`<span class="px-1 bg-purple-50 border rounded-full">${f.r.shoeSize}</span>`:''}${f.r.expiryDate?` ${f.r.expiryDate}`:''}${f.issue?`<div class="text-amber-700 font-bold">⚠ ${f.issue}</div>`:''}</td></tr>`).join('') || `<tr><td colspan="7" class="px-4 py-6 text-center text-muted">No rows match filters</td></tr>`
  window._csvFiltered=filtered
}
window.csvToggle=(i,checked)=>{ if(checked) csvSelected.add(i); else csvSelected.delete(i); window.csvApply() }
window.csvToggleAll=(checked)=>{
  const list=window._csvFiltered||[]
  if(checked) list.forEach(f=> csvSelected.add(f.i)); else list.forEach(f=> csvSelected.delete(f.i))
  window.csvApply()
}
window.csvSelectFiltered=(sel)=>{
  const list=window._csvFiltered||[]
  if(sel) list.forEach(f=> csvSelected.add(f.i)); else list.forEach(f=> csvSelected.delete(f.i))
  window.csvApply()
}
window.csvSelectAll=(sel)=>{
  if(sel) csvSelected=new Set(csvPreview.map((_,i)=>i)); else csvSelected=new Set()
  window.csvApply()
}
window.csvClear=()=>{ csvPreview=[]; csvSelected=new Set(); document.getElementById('csv-tbody').innerHTML=''; document.getElementById('csv-summary').innerHTML=''; document.getElementById('csv-filters').classList.add('hidden'); document.getElementById('csv-head').textContent='Preview • 0 rows' }
window.confirmImport=()=>{
  const toImport=csvPreview.filter((_,i)=> csvSelected.has(i))
  if(!toImport.length) return alert('No rows selected')
  let added=0
  toImport.forEach(row=>{
    const id='PR-'+Math.floor(10000+Math.random()*90000)
    store.add('products',{id,...row})
    let cats=store.data.categories
    let ex=cats.find(c=>c.name===row.category)
    if(ex) ex.count++; else cats.unshift({id:'cat-'+Date.now()+Math.random(),name:row.category,group:'General',count:1,status:'active'})
    added++
  })
  alert(`Imported ${added} products`)
  window.closeImport(); location.reload()
}

