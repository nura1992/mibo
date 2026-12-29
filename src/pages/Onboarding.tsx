import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Button, Input, Label } from '../components/ui'
import { Check, Store, Building2, Package, CreditCard } from 'lucide-react'

const steps = ['Business profile','Branch & warehouse','Products','Payments','Go live']

export default function Onboarding() {
  const [step,setStep]=useState(0)
  return (
    <div className="min-h-screen bg-soft">
      <div className="max-w-[900px] mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-black text-navy"><img src="/assets/primary-logo.png" className="w-8 h-8 rounded-lg" alt="MIBO"/> MANAB-IBO</Link>
          <div className="text-xs text-muted">Need help? <a className="text-teal font-semibold" href="#">Support</a></div>
        </div>

        <div className="mt-8 flex items-center gap-2 overflow-auto pb-2">
          {steps.map((s,i)=>(
            <div key={s} className="flex items-center gap-2 shrink-0">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${i<=step? 'bg-navy text-white border-navy':'bg-white text-muted border-[#E5E7EB]'}`}>{i<step? <Check size={14}/>: i+1}</div>
              <span className={`text-xs font-semibold ${i===step? 'text-navy':'text-muted'}`}>{s}</span>
              {i<steps.length-1 && <div className={`w-8 h-[2px] ${i<step? 'bg-navy':'bg-[#E5E7EB]'}`}/>}
            </div>
          ))}
        </div>

        <Card className="mt-6 p-6 md:p-8">
          {step===0 && (
            <div className="space-y-4">
              <h1 className="text-xl font-black text-navy flex items-center gap-2"><Store size={18}/> Business profile</h1>
              <p className="text-sm text-muted">This drives currency, timezone, tax, invoice numbering and branch context.</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Business name</Label><Input defaultValue="Bulk Mart Ikeja" /></div>
                <div><Label>Industry template</Label><select className="w-full px-3.5 py-2.5 bg-white border rounded-xl text-sm"><option>Retail / Supermarket</option><option>Pharmacy</option><option>Bakery</option><option>Boutique</option></select></div>
                <div><Label>Currency</Label><select className="w-full px-3.5 py-2.5 bg-white border rounded-xl text-sm"><option>NGN — Nigerian Naira</option><option>USD</option></select></div>
                <div><Label>Timezone</Label><select className="w-full px-3.5 py-2.5 bg-white border rounded-xl text-sm"><option>Africa/Lagos (WAT)</option></select></div>
                <div className="md:col-span-2"><Label>Address</Label><Input placeholder="12 Allen Avenue, Ikeja, Lagos" /></div>
              </div>
            </div>
          )}
          {step===1 && (
            <div className="space-y-4">
              <h1 className="text-xl font-black text-navy flex items-center gap-2"><Building2 size={18}/> Branch & warehouse</h1>
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Branch name</Label><Input defaultValue="Ikeja Mall" /></div>
                <div><Label>Warehouse</Label><Input defaultValue="Ikeja Main Warehouse • Aisle 01" /></div>
                <div><Label>Till</Label><Input defaultValue="Till 01 • POS-8821" /></div>
                <div><Label>Manager</Label><Input defaultValue="Tola Adeyemi" /></div>
              </div>
              <div className="p-3 bg-[#E6F7F4] border border-teal-100 rounded-xl text-xs text-teal-800">Tenant → Brand → Branch → Warehouse → Till hierarchy. Users can have different roles per branch.</div>
            </div>
          )}
          {step===2 && (
            <div className="space-y-4">
              <h1 className="text-xl font-black text-navy flex items-center gap-2"><Package size={18}/> Products</h1>
              <p className="text-sm text-muted">Import via CSV or add manually. Variants, barcodes, cost, price, tax class, reorder threshold.</p>
              <div className="p-4 border-2 border-dashed rounded-xl text-center">
                <div className="text-sm font-semibold text-navy">Drop CSV here or browse</div>
                <div className="text-xs text-muted">Sample: SKU, name, category, cost, price, barcode, UOM, tax</div>
                <Button variant="outline" size="sm" className="mt-3">Download template</Button>
              </div>
            </div>
          )}
          {step===3 && (
            <div className="space-y-4">
              <h1 className="text-xl font-black text-navy flex items-center gap-2"><CreditCard size={18}/> Connect payments</h1>
              <p className="text-sm text-muted">Connect your own merchant accounts. Secrets are encrypted server-side and never in the browser.</p>
              <div className="grid md:grid-cols-3 gap-3">
                {['Moniepoint (POS Terminal)','Paystack','Flutterwave'].map(p=>(
                  <div key={p} className="p-4 border rounded-xl bg-white">
                    <div className="font-semibold text-sm text-navy">{p}</div>
                    <div className="text-xs text-muted mt-1">Test in sandbox, then enable live after approval.</div>
                    <Button variant="outline" size="sm" className="mt-3 w-full">Connect</Button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {step===4 && (
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-teal text-white rounded-full flex items-center justify-center mx-auto"><Check/></div>
              <h1 className="text-xl font-black text-navy mt-4">You’re ready to run a test sale</h1>
              <p className="text-sm text-muted mt-1">Create an owner, manager and cashier account, set plan limits, and go live with a guided sale in POS.</p>
              <Link to="/app" className="inline-flex mt-6 px-6 py-3 bg-navy text-white rounded-full font-semibold">Go to dashboard →</Link>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <Button variant="ghost" disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))}>Back</Button>
            {step<4 ? <Button onClick={()=>setStep(s=>Math.min(4,s+1))}>Continue →</Button> : <Link to="/app"><Button>Enter app</Button></Link>}
          </div>
        </Card>

        <div className="mt-4 text-xs text-muted text-center">Phase 0 discovery: Confirm currencies, tax rules, invoice numbering, plan limits, branches, offline policy, terminal models.</div>
      </div>
    </div>
  )
}
