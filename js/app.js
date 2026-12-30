
import { getAuth, logout } from './auth.js'
import { getSidebarConfig } from './sidebar.js'
import { resolveRoute } from './router.js'

function init(){
  const auth=getAuth()
  if(!auth){ location.href='login.html'; return }
  // sidebar
  const cfg=getSidebarConfig(auth.id)
  document.getElementById('sidebar-hero-title').textContent=cfg.label
  document.getElementById('sidebar-hero-desc').textContent=cfg.hero
  document.getElementById('sidebar-accent').className=`h-1 w-full ${cfg.accent}`
  document.getElementById('user-name').textContent=auth.name
  document.getElementById('user-role').textContent=auth.role+' • '+auth.branch
  document.getElementById('user-initials').textContent=auth.initials
  document.getElementById('tenant-name').textContent=auth.tenant
  // nav
  const nav=document.getElementById('sidebar-nav')
  nav.innerHTML=cfg.groups.map(g=>`
    <div class="px-3 py-2">
      <div class="text-[11px] font-bold uppercase tracking-widest text-muted mb-1">${g.title}</div>
      <div class="space-y-1">
        ${g.items.map(it=>{
          const allowed=true // modules filter already in cfg
          return `<a href="${it.path}" class="sidebar-link flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-soft text-sm ${location.hash===it.path?'active':''}">
            <span class="text-base">${it.icon}</span>
            <span class="flex-1"><span class="font-semibold text-navy">${it.label}</span>${it.desc?`<div class="desc text-xs text-muted leading-none">${it.desc}</div>`:''}</span>
            ${it.badge?`<span class="text-[10px] bg-teal text-white px-1.5 py-0.5 rounded-full">${it.badge}</span>`:''}
          </a>`
        }).join('')}
      </div>
    </div>
  `).join('')
  // topbar branch context
  document.getElementById('branch-context').textContent=auth.branch+' • '+auth.tenant
  document.getElementById('logout-btn').onclick=logout
  // router
  function render(){
    const fn=resolveRoute(location.hash)
    const el=document.getElementById('app-content')
    el.innerHTML='<div class="p-6 text-muted">Loading…</div>'
    try{
      const out=fn()
      if(out instanceof Promise) out.then(html=> el.innerHTML=html).catch(e=> el.innerHTML=`<div class="p-6 text-red-600">${e.message}</div>`)
      else el.innerHTML=out
    }catch(e){
      el.innerHTML=`<div class="p-6"><div class="border border-red-200 bg-red-50 rounded-xl p-4"><div class="font-bold text-red-700">Something went wrong</div><div class="text-sm text-muted">${e.message}</div><div class="text-xs mono">${e.stack||''}</div><button onclick="location.reload()" class="mt-3 px-4 py-2 bg-navy text-white rounded-xl">Reload</button></div></div>`
    }
    // update active links
    document.querySelectorAll('.sidebar-link').forEach(a=>{
      a.classList.toggle('active', a.getAttribute('href')===location.hash || (location.hash==='' && a.getAttribute('href')==='#dashboard'))
    })
  }
  window.addEventListener('hashchange', render)
  render()
}
document.addEventListener('DOMContentLoaded', init)
