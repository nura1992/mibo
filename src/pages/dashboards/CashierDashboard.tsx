import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card, Badge, Button, Input, Label } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { ShoppingBag, Clock, Pause, Receipt, ShieldCheck, Plus, Minus, Trash2 } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'

const catalog = [
  { id:'PR-1001', name:'Coca-Cola 50cl', price:300, barcode:'5449000000996', stock:124 },
  { id:'PR-1002', name:'Indomie Chicken 70g', price:220, barcode:'8901030875889', stock:42 },
  { id:'PR-1003', name:'Peak Milk Evap 170g', price:950, barcode:'5449000133328', stock:4 },
  { id:'PR-1005', name:'Butter Bread Loaf', price:1500, barcode:'BK2045001', stock:32 },
]

export default function CashierDashboard() {
  const store = useStore()
  const [cart,setCart]=useState<{id:string,name:string,price:number,qty:number}[]>([{id:'PR-1001',name:'Coca-Cola 50cl',price:300,qty:2}])
  const [suspended,setSuspended]=useState<any[][]>([[{id:'PR-1001',name:'Coca-Cola 50cl',price:300,qty:6}]])
  const [showDiscount,setShowDiscount]=useState(false)
  const [discount,setDiscount]=useState('')
  const [shiftOpen,setShiftOpen]=useState(true)
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)
  const add = (p:any)=>{
    setCart(c=>{
      const f=c.find(x=> x.id===p.id)
      if(f) return c.map(x=> x.id===p.id ? {...x, qty:x.qty+1} : x)
      return [...c,{id:p.id,name:p.name,price:p.price,qty:1}]
    })
  }
  const inc=(id:string,d:number)=> setCart(c=> c.map(x=> x.id===id ? {...x, qty: Math.max(1, x.qty+d)} : x))
  const handleSuspend=()=>{
    if(!cart.length) return
    setSuspended(s=> [...s, cart])
    setCart([])
    store.pushToast({title:'Suspended', desc:'Cart • '+cart.length+' items • F4', variant:'info'})
  }
  const handleCharge=()=>{
    if(!cart.length) return
    const id='INV-'+(88430+Math.floor(Math.random()*100))
    store.add('recentSales',{id, customer:'Walk-in', amount: total, branch:'Ikeja Mall', cashier:'Tola A.', status:'paid', time:'now'})
    store.pushToast({title:'Sale verified', desc:id+' • '+formatCurrency(total)+' • Till 01', variant:'success'})
    setCart([])
  }
  return (
    <DashboardShell role="Cashier" branch="Ikeja Mall • Till 01" title="Cashier — POS & Own Shift" subtitle="Manage your shift, scan/sell, discounts (with limit), suspended carts and receipts. No payroll/global access — least privilege.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70 uppercase font-bold flex items-center gap-2"><Clock size={12}/> Shift</div><div className="text-xl font-black mt-1">{shiftOpen ? 'OPEN • 06:42 — 4h 12m' : 'CLOSED'}</div><div className="text-xs opacity-60">Till 01 • Tola A. • {shiftOpen ? 'F2 → POS' : 'Z-report printed'}</div><Button size="sm" className="mt-3 bg-white text-navy hover:bg-soft" onClick={()=> setShiftOpen(!shiftOpen)}>{shiftOpen ? 'Close shift' : 'Reopen shift'}</Button></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Allowed discount</div><div className="text-2xl font-black text-navy mt-1">12% max</div><div className="text-xs text-muted">Above needs manager PIN — audit logged</div><Button size="sm" variant="outline" className="mt-2 w-full" onClick={()=> setShowDiscount(true)}>Apply discount</Button></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Your sales today</div><div className="text-2xl font-black text-navy mt-1">₦92,400</div><div className="text-xs text-muted">9 txns • Avg ₦10,266 • {cart.length} in cart</div></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7 p-0 overflow-hidden">
          <div className="p-4 border-b bg-soft/40 flex justify-between items-center"><div className="font-black text-navy flex items-center gap-2"><ShoppingBag size={16}/> Quick POS — Manage sale</div><Badge variant="info">Till-scoped • {cart.length} items</Badge></div>
          <div className="p-3 grid grid-cols-2 md:grid-cols-4 gap-2">
            {catalog.map(p=> (
              <button key={p.id} onClick={()=> add(p)} className="bg-white border rounded-2xl p-3 text-left hover:shadow hover:border-teal/30">
                <div className="text-xs mono text-muted">{p.barcode.slice(-6)}</div>
                <div className="font-semibold text-sm text-navy">{p.name}</div>
                <div className="font-black text-navy">{formatCurrency(p.price)}</div>
                <div className="text-xs text-muted">{p.stock} in stock</div>
              </button>
            ))}
          </div>
          <div className="p-4 border-t space-y-2 max-h-[280px] overflow-auto">
            {cart.length===0 ? <div className="text-center text-muted text-sm py-8">Cart empty — tap catalog or scan</div> : cart.map(i=> (
              <div key={i.id} className="flex items-center gap-3 p-2 border rounded-xl bg-white">
                <div className="flex-1"><div className="font-semibold text-sm text-navy">{i.name}</div><div className="text-xs text-muted">{formatCurrency(i.price)} each</div></div>
                <div className="flex items-center gap-1">
                  <button onClick={()=> inc(i.id,-1)} className="w-7 h-7 rounded-lg border bg-white flex items-center justify-center"><Minus size={12}/></button>
                  <span className="w-8 text-center font-bold">{i.qty}</span>
                  <button onClick={()=> inc(i.id,1)} className="w-7 h-7 rounded-lg bg-navy text-white flex items-center justify-center"><Plus size={12}/></button>
                </div>
                <div className="w-[90px] text-right"><div className="font-bold">{formatCurrency(i.price*i.qty)}</div><button onClick={()=> setCart(c=> c.filter(x=> x.id!==i.id))} className="text-xs text-danger">Remove</button></div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t bg-soft/30 space-y-2">
            <div className="flex justify-between font-black text-navy"><span>Total</span><span>{formatCurrency(total)}</span></div>
            <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" onClick={handleSuspend}><Pause size={14} className="mr-1"/> Suspend (F4)</Button>
              <Button variant="outline" onClick={()=> setCart([])}><Trash2 size={14} className="mr-1"/> Clear</Button>
              <Button onClick={handleCharge}><Receipt size={14} className="mr-1"/> Charge {formatCurrency(total)}</Button>
            </div>
            <div className="text-[11px] text-muted text-center">Verified-only = paid • Terminal accepted ≠ paid • Offline uses idempotency key</div>
          </div>
        </Card>

        <div className="col-span-12 lg:col-span-5 space-y-4">
          <Card className="p-4">
            <div className="flex items-center justify-between pb-3"><div className="text-[13px] font-semibold tracking-wide uppercase text-muted">Suspended carts — Manage</div><Badge variant="warn">{suspended.length}</Badge></div>
            {suspended.length===0 ? <div className="text-sm text-muted">No suspended carts</div> : (
              <div className="space-y-2">
                {suspended.map((s,i)=> (
                  <div key={i} className="p-3 bg-soft border rounded-xl flex justify-between items-center">
                    <div><div className="font-bold text-sm">Cart #{i+1} • {s.length} items</div><div className="text-xs text-muted">{formatCurrency(s.reduce((a:any,b:any)=> a + b.price*b.qty,0))} • Tap to resume</div></div>
                    <div className="flex gap-1">
                      <Button size="sm" onClick={()=> { setCart(s); setSuspended(prev=> prev.filter((_,idx)=> idx!==i))}}>Resume</Button>
                      <button onClick={()=> setSuspended(prev=> prev.filter((_,idx)=> idx!==i))} className="p-1.5 hover:bg-white rounded-lg"><Trash2 size={14}/></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
          <Card className="p-4">
            <div className="font-bold text-navy">Recent receipts — Till 01 only</div>
            <div className="mt-3 space-y-2">
              {(store.data.recentSales||[]).slice(0,3).map((s:any)=> (
                <div key={s.id} className="flex justify-between p-2.5 border rounded-xl bg-soft/40">
                  <div><div className="font-bold text-sm text-navy">{s.id} • {s.customer}</div><div className="text-xs text-muted">{s.branch} • {s.time}</div></div>
                  <div className="text-right"><div className="font-bold">{formatCurrency(s.amount)}</div><Badge variant={s.status==='paid'?'success':'warn'} className="text-[10px]">{s.status}</Badge></div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4 bg-amber-50 border-amber-200"><div className="text-xs font-bold uppercase text-amber flex items-center gap-2"><ShieldCheck size={14}/> Least privilege</div><div className="text-xs text-amber-800 mt-2">No access to payroll, global reports, stock ledger adjustments. All till-scoped and audit-logged.</div></Card>
        </div>
      </div>

      <Modal open={showDiscount} onClose={()=> setShowDiscount(false)} title="Apply discount — manager approval >12%" footer={<><Button variant="outline" onClick={()=> setShowDiscount(false)}>Cancel</Button><Button onClick={()=> { const v=Number(discount); if(v>12){ store.pushToast({title:'Manager PIN required', desc: v+'% exceeds 12% limit — approval audit emitted', variant:'warn'}); store.audit('discount.approve', v+'% • Ikeja Mall')} else store.pushToast({title:'Discount applied', desc: v+'% • cart total recalculated', variant:'success'}); setShowDiscount(false)}}>Apply</Button></>}>
        <div className="space-y-3"><Label>Discount %</Label><Input value={discount} onChange={e=> setDiscount(e.target.value)} placeholder="10" /><div className="text-xs text-muted bg-soft border rounded-xl p-3">Configurable limit per role/branch. Maker-checker: cashier requests → manager approves. Blocked if exceeds without PIN.</div></div>
      </Modal>
    </DashboardShell>
  )
}
