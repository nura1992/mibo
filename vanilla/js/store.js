
import {products as mockProducts, customers as mockCustomers, branches as mockBranches, suppliers as mockSuppliers} from './data.js'
const KEY='mibo-store-v2'
const defaults={
  products: mockProducts,
  customers: mockCustomers,
  branches: mockBranches,
  suppliers: mockSuppliers,
  categories: [
    {id:'cat-1',name:'Beverages',group:'Food & Grocery',count:142,status:'active',description:'Bottles/cans'},
    {id:'cat-2',name:'Groceries',group:'Food & Grocery',count:340,status:'active',description:'Staples — PCS/Carton/KG'},
    {id:'cat-3',name:'Dairy',group:'Food & Grocery',count:88,status:'active',description:'Perishable — needs expiry'},
    {id:'cat-4',name:'Fresh Produce',group:'Food & Grocery',count:42,status:'active',description:'Per KG + expiry'},
    {id:'cat-5',name:'Food — Perishables',group:'Food & Grocery',count:210,status:'active',description:'Food with shelf life'},
    {id:'cat-6',name:'Grains & Staples — Per KG',group:'Food & Grocery',count:18,status:'active',description:'Rice, beans, garri'},
    {id:'cat-7',name:'Butchery — Per KG',group:'Food & Grocery',count:24,status:'active',description:'Meat — KG + expiry'},
    {id:'cat-8',name:'Fashion - Men Materials',group:'Fashion',count:22,status:'active',description:'Ankara, senator, lace — per yards'},
    {id:'cat-9',name:'Fashion - Women Materials',group:'Fashion',count:12,status:'active',description:'Ankara, lace, chiffon'},
    {id:'cat-10',name:'Fashion - Shoes',group:'Fashion',count:15,status:'active',description:'Sneakers, heels — sizes'},
    {id:'cat-11',name:'Fashion - Ready-to-Wear (Set of Cloth)',group:'Fashion',count:8,status:'active',description:'3-piece sets'},
    {id:'cat-12',name:'Fashion',group:'Fashion',count:56,status:'active',description:'General fashion'},
    {id:'cat-13',name:'Pharmacy',group:'Health',count:64,status:'active',description:'Drugs — expiry'},
    {id:'cat-14',name:'Pharmacy - OTC',group:'Health',count:28,status:'active',description:'Over-the-counter'},
    {id:'cat-15',name:'Household',group:'General',count:41,status:'active',description:'Home & care'},
    {id:'cat-16',name:'Electronics',group:'General',count:32,status:'active',description:'Devices'},
  ]
}
function load(){
  try{
    const raw=localStorage.getItem(KEY)
    if(raw){
      const p=JSON.parse(raw)
      if(p && typeof p==='object' && !Array.isArray(p)){
        const m={...defaults}
        for(const k of Object.keys(defaults)) m[k]=Array.isArray(p[k])?p[k].filter(Boolean):(p[k]??defaults[k])
        for(const k of Object.keys(p)) if(!(k in m)) m[k]=p[k]
        return m
      }
    }
  }catch(e){ console.warn('store corrupt',e); try{localStorage.removeItem(KEY)}catch{} }
  return JSON.parse(JSON.stringify(defaults))
}
let data=load()
function save(){ try{localStorage.setItem(KEY, JSON.stringify(data))}catch{} }
export const store={
  get data(){return data},
  add(entity,item){ data[entity]=[item,...(data[entity]||[])]; save(); toast('Created', `${entity} • ${item.id||item.name}`,'success') },
  update(entity,idField,id,patch){ data[entity]=(data[entity]||[]).map(x=>x[idField]===id?{...x,...patch}:x); save(); toast('Updated', `${entity} ${id}`,'info') },
  audit(action,target,branch='—'){ data.audit=[{id:'AUD-'+Date.now(),actor:'You (Owner)',action,target,branch,time:new Date().toLocaleString(),device:'Web',result:'success'}, ...(data.audit||[])]; save() },
}
function toast(title,desc,variant='info'){
  const c=document.getElementById('toast-container')
  if(!c) return
  const id='t-'+Date.now()
  const bg=variant==='success'?'bg-emerald-50 border-emerald-200':variant==='danger'?'bg-red-50 border-red-200':variant==='warn'?'bg-amber-50 border-amber-200':'bg-white border-gray-200'
  const div=document.createElement('div')
  div.className=`min-w-[320px] max-w-[420px] rounded-2xl border shadow-xl p-4 flex gap-3 ${bg}`
  div.innerHTML=`<div class="w-8 h-8 rounded-xl bg-navy text-white flex items-center justify-center">✓</div><div class="flex-1"><div class="text-sm font-bold text-navy">${title}</div><div class="text-xs text-muted truncate">${desc||''}</div></div><button class="text-muted hover:text-navy" onclick="this.parentElement.remove()">×</button>`
  c.appendChild(div)
  setTimeout(()=>div.remove(),3200)
}
window.MIBO_store=store
