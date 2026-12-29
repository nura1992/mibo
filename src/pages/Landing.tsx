import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShieldCheck, Boxes, Smartphone, CreditCard, BarChart3, Store, Pill, ChefHat, ShoppingBag, Zap, Globe, Lock, Play, Building } from 'lucide-react'
import { Button } from '../components/ui'

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-ink">
      {/* Nav */}
      <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
        <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/primary-logo.png" alt="MIBO" className="w-10 h-10 rounded-xl" />
            <div>
              <div className="font-black tracking-tight text-navy leading-none">MANAB-IBO</div>
              <div className="text-[10px] tracking-[0.12em] text-teal font-bold">INTELLIGENT BUSINESS OPERATIONS</div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-muted">
            <a href="#product" className="hover:text-navy">Product</a>
            <a href="#solutions" className="hover:text-navy">Solutions</a>
            <a href="#features" className="hover:text-navy">Features</a>
            <a href="#pricing" className="hover:text-navy">Pricing</a>
            <a href="#resources" className="hover:text-navy">Resources</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden md:inline-flex items-center gap-1.5 text-sm font-bold text-navy bg-soft border px-3 py-2 rounded-full hover:bg-white">Sign in — choose dashboard <ArrowRight size={14}/></Link>
            <Link to="/app"><Button size="md" className="rounded-full">Get started <ArrowRight size={16} className="ml-1.5"/></Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-6 pt-12 lg:pt-16 pb-10 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-soft border rounded-full px-3 py-1.5 text-xs font-semibold text-navy">
            <span className="w-2 h-2 bg-teal rounded-full animate-pulse" /> New • Offline-first POS + Moniepoint Terminal
          </div>
          <h1 className="mt-6 text-[36px] lg:text-[52px] font-black tracking-tight leading-[0.95] text-navy">
            One intelligent platform.<br />
            <span className="text-teal">Every business operation.</span>
          </h1>
          <p className="mt-5 text-[17px] leading-7 text-muted max-w-[560px]">
            MANAB-IBO unifies sales, inventory, procurement, finance, customers, workforce and intelligence. Built for pharmacy, bakery, supermarket, boutique and factory — one core, industry packs.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/login"><Button size="lg" className="rounded-full">Explore dashboards — 11 logins <ArrowRight size={18} className="ml-2"/></Button></Link>
            <Link to="/app" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border text-navy font-semibold hover:bg-soft"><Play size={18}/> Watch 2-min demo</Link>
          </div>
          <div className="mt-3 text-xs text-muted">Every dashboard has its own login & modules — <Link to="/login" className="text-teal font-bold underline">click to pick at sign-in →</Link></div>
          <div className="mt-6 flex items-center gap-6 text-sm">
            <span className="flex items-center gap-1.5"><Check size={16} className="text-teal"/> No credit card required</span>
            <span className="flex items-center gap-1.5"><Check size={16} className="text-teal"/> Cancel anytime</span>
          </div>
          <div className="mt-8 flex items-center gap-6 opacity-70">
            <span className="text-xs font-semibold tracking-wide uppercase text-muted">Trusted by growing businesses</span>
            <div className="flex items-center gap-4 text-xs font-bold text-navy">
              <span>Bulk Mart</span> <span className="w-1 h-1 bg-muted rounded-full"/> <span>PharmCare</span> <span className="w-1 h-1 bg-muted rounded-full"/> <span>BakeWell</span> <span className="w-1 h-1 bg-muted rounded-full"/> <span>Mall.ng</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="bg-navy rounded-[24px] p-3 shadow-2xl">
            <img src="/assets/erd.png" alt="Dashboard preview" className="rounded-xl w-full bg-white object-cover aspect-[4/3]" />
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="bg-white rounded-xl p-3">
                <div className="text-xs text-muted">Today sales</div>
                <div className="font-bold text-navy">₦1,247,500</div>
                <div className="text-xs text-teal">+12.4% vs yesterday</div>
              </div>
              <div className="bg-teal rounded-xl p-3 text-white">
                <div className="text-xs opacity-90">Inventory value</div>
                <div className="font-bold">₦8.4M</div>
                <div className="text-xs opacity-90">1,248 SKUs</div>
              </div>
              <div className="bg-white rounded-xl p-3">
                <div className="text-xs text-muted">Offline queue</div>
                <div className="font-bold text-navy">3 pending</div>
                <div className="text-xs text-amber">Sync when online</div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white border shadow-card rounded-2xl p-4 hidden lg:flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center"><ShieldCheck className="text-teal"/></div>
            <div>
              <div className="text-sm font-bold">Tenant-isolated & audited</div>
              <div className="text-xs text-muted">Every action is permission-checked</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core modules */}
      <section id="features" className="bg-soft border-y">
        <div className="max-w-[1200px] mx-auto px-6 py-14">
          <div className="text-center max-w-[720px] mx-auto">
            <h2 className="text-3xl font-black text-navy">Everything to run your business</h2>
            <p className="mt-3 text-muted">Modular monolith, tenant-scoped ledgers, offline-first POS, and real reconciliation. No fake payment success, no silent overwrites.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: ShoppingBag, title: 'Sales & POS', desc: 'Barcode, discounts, split tender, receipts, shifts. Keyboard-first checkout <100ms.' },
              { icon: Boxes, title: 'Inventory & Warehouse', desc: 'Ledger-based stock, batches, expiry FEFO, transfers, counts, reservations.' },
              { icon: CreditCard, title: 'Payments', desc: 'Moniepoint, Paystack, Flutterwave. Verified webhooks, idempotent, reconciled.' },
              { icon: Pill, title: 'Pharmacy Pack', desc: 'Batch/expiry traceability, recall, FEFO picking, pharmacist permissions.' },
              { icon: ChefHat, title: 'Bakery & Production', desc: 'Recipes/BOM, work orders, yield/wastage, outlet transfers, expiry.' },
              { icon: Users, title: 'CRM & Debt', desc: 'Customers, credit limits, debt ageing, loyalty, statements, follow-ups.', icon2: Store },
              { icon: BarChart3, title: 'Finance & Reports', desc: 'Cashbook, receivables/payables, wallet ledger, period close, exports.' },
              { icon: Smartphone, title: 'Offline PWA', desc: 'Queued sales, device sync, conflict handling, pending vs confirmed states.' },
            ].map(f=>(
              <div key={f.title} className="bg-white rounded-2xl p-6 border shadow-card hover:shadow-card-hover transition">
                <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center"><f.icon size={18}/></div>
                <h3 className="mt-4 font-bold text-navy">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry solutions */}
      <section id="solutions" className="max-w-[1200px] mx-auto px-6 py-14">
        <h2 className="text-3xl font-black text-navy">One core. Industry packs.</h2>
        <p className="mt-2 text-muted max-w-[640px]">Pharmacy, bakery, supermarket, boutique and factory share customers, products, sales, stock, finance and staff primitives — with different rules, labels and validations.</p>
        <div className="mt-8 grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: Store, label: 'Retail & Mall', color: 'bg-blue-50 text-blue-700' },
            { icon: Pill, label: 'Pharmacy', color: 'bg-teal-50 text-teal-700' },
            { icon: ChefHat, label: 'Bakery', color: 'bg-amber-50 text-amber-700' },
            { icon: ShoppingBag, label: 'Boutique', color: 'bg-purple-50 text-purple-700' },
            { icon: Building, label: 'Wholesale', color: 'bg-gray-50 text-ink' },
            { icon: ShoppingBag, label: 'Small Shop', color: 'bg-green-50 text-green-700' },
          ].map(s=>(
            <div key={s.label} className="bg-white border rounded-2xl p-5 text-center hover:shadow-card transition">
              <div className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center ${s.color}`}><s.icon size={18}/></div>
              <div className="mt-3 font-semibold text-sm text-navy">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture trust */}
      <section className="bg-navy text-white">
        <div className="max-w-[1200px] mx-auto px-6 py-14 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-black">Architected for trust</h2>
            <p className="mt-3 text-white/70">Ledger-first stock, wallet and payments. Posted records are immutable — corrections via reversals. Tenant isolation, RBAC, audit log, and penetration-tested.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="bg-white/10 border border-white/10 rounded-xl p-4 flex gap-3">
                <Lock size={20} className="text-teal-400 shrink-0"/><div><div className="font-semibold">Tenant-isolated</div><div className="text-xs text-white/60">tenant_id on every row, RLS, IDOR tests</div></div>
              </div>
              <div className="bg-white/10 border border-white/10 rounded-xl p-4 flex gap-3">
                <Globe size={20} className="text-teal-400 shrink-0"/><div><div className="font-semibold">Offline POS</div><div className="text-xs text-white/60">PWA queue, idempotent sync</div></div>
              </div>
              <div className="bg-white/10 border border-white/10 rounded-xl p-4 flex gap-3">
                <Zap size={20} className="text-teal-400 shrink-0"/><div><div className="font-semibold">Fast POS</div><div className="text-xs text-white/60">Local lookup, keyboard-first</div></div>
              </div>
              <div className="bg-white/10 border border-white/10 rounded-xl p-4 flex gap-3">
                <ShieldCheck size={20} className="text-teal-400 shrink-0"/><div><div className="font-semibold">Reconciliation</div><div className="text-xs text-white/60">Matched vs settlement exceptions</div></div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Link to="/app"><Button variant="secondary" size="lg" className="rounded-full">Explore dashboard</Button></Link>
              <a href="/assets/architecture.png" target="_blank" className="px-6 py-3 rounded-full bg-white text-navy font-semibold">View architecture</a>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-2">
            <img src="/assets/architecture.png" alt="Architecture" className="rounded-xl w-full" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="text-center">
          <h2 className="text-3xl font-black text-navy">Simple, transparent pricing</h2>
          <p className="mt-2 text-muted">Start free. Scale per branch, user and device. Never lose data on plan expiry.</p>
        </div>
        <div className="mt-8 grid lg:grid-cols-3 gap-6 max-w-[1000px] mx-auto">
          {[
            { name: 'Starter', price: '₦12,000', per: '/mo', features: ['1 branch • 3 users', 'POS + Inventory + CRM', 'Basic reports', 'Email support'] , cta:'Start free', highlight:false},
            { name: 'Growth', price: '₦35,000', per: '/mo', features: ['3 branches • 15 users', 'Procurement + Finance', 'Bakery/Pharmacy packs', 'Priority support + offline PWA'], cta:'Start trial', highlight:true},
            { name: 'Scale', price: 'Custom', per: '', features: ['Unlimited branches', 'Dedicated deployment option', 'Advanced RBAC + SSO', 'SLA + onboarding'], cta:'Contact sales', highlight:false},
          ].map(plan=>(
            <div key={plan.name} className={`rounded-[24px] border p-6 ${plan.highlight? 'bg-navy text-white border-navy shadow-xl scale-[1.02]': 'bg-white'}`}>
              <div className="text-sm font-bold tracking-wide uppercase opacity-70">{plan.name}</div>
              <div className="mt-2 flex items-baseline gap-1"><span className={`text-3xl font-black ${plan.highlight? 'text-white':'text-navy'}`}>{plan.price}</span><span className="text-sm opacity-60">{plan.per}</span></div>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map(f=>(
                  <li key={f} className="flex gap-2"><Check size={16} className={plan.highlight? 'text-teal-400':'text-teal'}/>{f}</li>
                ))}
              </ul>
              <button className={`mt-6 w-full py-3 rounded-full font-semibold ${plan.highlight? 'bg-teal text-white':'bg-navy text-white'}`}>{plan.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-soft">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-6 text-sm">
          <div className="flex items-center gap-3">
            <img src="/assets/primary-logo.png" className="w-8 h-8 rounded-lg" alt="MIBO" />
            <div>
              <div className="font-bold text-navy">MANAB-IBO</div>
              <div className="text-xs text-muted">Powered by Manab Technologies</div>
            </div>
          </div>
          <div className="text-muted text-xs leading-6">
            © 2026 Manab Technologies. All rights reserved. • Privacy • Terms • Security • Status<br/>
            Built as modular monolith • PostgreSQL • Redis • PWA • Lagos, Nigeria
          </div>
        </div>
      </footer>
    </div>
  )
}

function Users(props:any){ return <Store {...props}/> }
function ShirtComp(props:any){ return <ShoppingBag {...props}/> }
function FactoryComp(props:any){ return <Building {...props}/> }
