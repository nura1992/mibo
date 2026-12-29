import { Link, useNavigate } from 'react-router-dom'
import { Card, Button, Input, Label, Badge } from '../components/ui'
import { ShieldCheck, LogIn, Store, LayoutDashboard, ShoppingCart, Wallet, Truck, Package, Users, ChefHat, Server, Building2, Eye, Lock, KeyRound, Sparkles, Check } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { demoAccounts } from '../lib/demoAccounts'

const iconMap: any = {
  LayoutDashboard, Building2, Store, ShieldCheck, ShoppingCart, Wallet, Truck, Package, Users, ChefHat, Server,
}

export default function Login() {
  const nav = useNavigate()
  const { login, loginAs } = useAuth()
  const [email,setEmail]=useState('owner@bulkmart.ng')
  const [pwd,setPwd]=useState('demo123')
  const [err,setErr]=useState<string|null>(null)
  const [showPicker,setShowPicker]=useState(true)

  const doLogin = (e?: React.FormEvent) => {
    if(e) e.preventDefault()
    const r = login(email, pwd)
    if(!r.ok){ setErr(r.error||'Login failed'); return }
    nav(r.user!.dashboardPath.startsWith('/app') ? r.user!.dashboardPath : '/app')
  }

  const pick = (id: string) => {
    const u = loginAs(id)
    if(u) nav(u.dashboardPath)
  }

  return (
    <div className="min-h-screen bg-soft flex flex-col">
      {/* top bar */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/assets/primary-logo.png" alt="MIBO" className="w-10 h-10 rounded-xl object-contain" />
            <div><div className="font-black text-navy leading-none">MANAB-IBO</div><div className="text-[10px] tracking-[0.14em] text-teal-600 font-semibold">INTELLIGENT BUSINESS OPERATIONS</div></div>
          </Link>
          <div className="hidden md:flex items-center gap-2 text-xs text-muted"><Lock size={12}/> Tenant-isolated • RBAC • Audit-logged • Offline sync</div>
          <Link to="/" className="text-sm font-semibold text-teal hover:underline">← Back to site</Link>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto w-full grid lg:grid-cols-[420px_1fr] gap-6 p-4 lg:p-6 flex-1">
        {/* left: form */}
        <div className="space-y-4">
          <Card className="p-6 md:p-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-white bg-navy px-2.5 py-1 rounded-full w-fit"><KeyRound size={12}/> Sign in</div>
            <h1 className="mt-3 text-[22px] font-black tracking-tight text-navy leading-none">Welcome back</h1>
            <p className="mt-2 text-sm text-muted">Pick your dashboard below — each login is scoped to its own dashboard & modules only. No mix-ups.</p>

            <form onSubmit={doLogin} className="mt-5 space-y-4">
              <div><Label>Email</Label><Input value={email} onChange={e=>{setEmail(e.target.value); setErr(null)}} placeholder="you@business.ng" /></div>
              <div><Label>Password <span className="text-xs text-muted font-normal">(all demos: demo123)</span></Label><Input type="password" value={pwd} onChange={e=>{setPwd(e.target.value); setErr(null)}} /></div>
              {err && <div className="text-xs bg-red-50 border border-red-200 text-danger rounded-xl px-3 py-2">{err}</div>}
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked className="rounded"/> Remember device</label>
                <a href="#" className="text-teal font-semibold hover:underline">Forgot password?</a>
              </div>
              <Button type="submit" className="w-full" size="lg"><LogIn size={16} className="mr-2"/> Sign in → Dashboard</Button>
              <div className="text-xs text-center text-muted">Protected by tenant isolation & RBAC. <a className="text-teal" href="#">Privacy</a> • <a className="text-teal" href="#">Terms</a></div>
            </form>

            <div className="mt-4 flex items-center gap-2">
              <button onClick={()=> setShowPicker(v=>!v)} className="text-xs font-bold text-navy bg-soft border px-3 py-1.5 rounded-full hover:bg-white">{showPicker ? 'Hide dashboard picker' : 'Show dashboard picker →'}</button>
              <span className="text-xs text-muted">{demoAccounts.length} dashboards</span>
            </div>

            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2">
              <ShieldCheck size={16} className="text-amber shrink-0 mt-0.5"/>
              <div className="text-xs leading-relaxed text-amber-800"><b>How auth works:</b> each card below signs you into <b>one dashboard</b> with <b>only its modules</b>. Try Owner vs Cashier — sidebar filters instantly. All demo passwords are <code className="bg-white px-1 rounded">demo123</code>.</div>
            </div>

            <div className="mt-4 p-3 bg-soft border rounded-xl text-xs text-muted">
              New business? <Link to="/onboarding" className="text-navy font-bold hover:underline">Create workspace → onboarding</Link><br/>
              Need help? <a className="text-teal font-semibold">support@mibo.ng</a> • Tenant: Bulk Mart Ikeja • bulkmart.ng
            </div>
          </Card>

          <div className="bg-white border rounded-2xl p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-navy flex items-center gap-2"><Sparkles size={14} className="text-teal"/> What you get per dashboard</div>
            <div className="mt-2 space-y-1.5 text-xs text-muted">
              <div className="flex gap-2"><Check size={12} className="text-teal mt-0.5 shrink-0"/> Dedicated sample login (email in card) — 1-click</div>
              <div className="flex gap-2"><Check size={12} className="text-teal mt-0.5 shrink-0"/> Only assigned modules visible in sidebar — no mixed views</div>
              <div className="flex gap-2"><Check size={12} className="text-teal mt-0.5 shrink-0"/> Features & KPIs listed on card → tap card to see</div>
              <div className="flex gap-2"><Check size={12} className="text-teal mt-0.5 shrink-0"/> Direct deep link: <code>/app/dashboards/owner/supermarket-mall</code> etc.</div>
            </div>
          </div>
        </div>

        {/* right: dashboard picker */}
        {showPicker && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-navy uppercase tracking-wide flex items-center gap-2"><Eye size={14}/> Choose a dashboard to sign in</h2>
              <span className="text-xs bg-navy text-white px-2.5 py-1 rounded-full font-bold">Click any card → auto login</span>
            </div>
            <p className="text-xs text-muted">Each card is a real account. Email shown is the login. Password is always <b>demo123</b>. You land on that dashboard and see only its modules.</p>

            <div className="grid md:grid-cols-2 gap-3">
              {demoAccounts.map(acc=>{
                const Icon = iconMap[acc.icon] || LayoutDashboard
                return (
                  <button key={acc.id} onClick={()=> pick(acc.id)} className="text-left bg-white border rounded-2xl p-4 hover:shadow-card-hover hover:border-navy/20 transition group flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${acc.color}`}><Icon size={18}/></div>
                      <div className="flex flex-col items-end gap-1">
                        {acc.badge && <span className="text-[10px] font-bold bg-soft border px-2 py-0.5 rounded-full">{acc.badge}</span>}
                        <span className="text-[10px] bg-white border px-2 py-0.5 rounded-full text-muted">{acc.plan}</span>
                      </div>
                    </div>
                    <div>
                      <div className="font-black text-navy text-sm leading-tight group-hover:text-teal transition">{acc.dashboardLabel}</div>
                      <div className="text-xs text-muted mt-1 line-clamp-2">{acc.description}</div>
                    </div>
                    <div className="space-y-1">
                      {acc.features.slice(0,3).map(f=> <div key={f} className="text-xs flex gap-1.5"><span className="text-teal mt-0.5">•</span><span className="text-ink">{f}</span></div>)}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {acc.modules.slice(0,6).map(m=> <span key={m} className="text-[10px] bg-soft border px-2 py-0.5 rounded-full text-muted">{m}</span>)}
                      {acc.modules.length>6 && <span className="text-[10px] bg-navy text-white px-2 py-0.5 rounded-full">+{acc.modules.length-6} modules</span>}
                    </div>
                    <div className="mt-auto pt-2 border-t flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-navy truncate flex items-center gap-1"><KeyRound size={10}/> {acc.email}</div>
                        <div className="text-[11px] text-muted">{acc.role} • {acc.branch}</div>
                      </div>
                      <span className="shrink-0 bg-navy text-white text-xs font-bold px-3 py-1.5 rounded-xl group-hover:bg-teal transition">Sign in →</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="bg-white border rounded-2xl p-3 flex flex-wrap gap-2 text-xs items-center">
              <span className="font-bold text-navy">Tip:</span> <span className="text-muted">Sign in as <b>Cashier</b> then revisit as <b>Owner</b> — notice sidebar modules change (Cashier sees only POS Terminal; Owner sees all 20).</span>
              <Link to="/app" className="ml-auto text-teal font-semibold hover:underline">Go to app without login (dev) →</Link>
            </div>
          </div>
        )}
      </div>

      <div className="text-center text-xs text-muted py-4">© 2026 Manab Technologies • MANAB-IBO • Tenant-scoped • Branch-scoped • Ledger-first • Audit-logged</div>
    </div>
  )
}
