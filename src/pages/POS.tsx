import { useEffect, useRef, useState } from 'react'
import { Card, Button, Input, Badge } from '../components/ui'
import { Search, ScanLine, Trash2, Pause, CreditCard, Banknote, Smartphone, Printer, Plus, Minus, Percent, User, ChevronDown, Wifi, WifiOff, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import { formatCurrency } from '../lib/utils'
import { enqueue, nextSeq, loadQueue, simulateSync } from '../lib/idempotency'

type CartItem = { id: string, name: string, price: number, qty: number, barcode: string }

const catalog = [
  { id:'PR-1001', name:'Coca-Cola 50cl', price:300, barcode:'5449000000996', stock:124 },
  { id:'PR-1002', name:'Indomie Chicken 70g', price:220, barcode:'8901030875889', stock:42 },
  { id:'PR-1003', name:'Peak Milk Evap 170g', price:950, barcode:'5449000133328', stock:4 },
  { id:'PR-1005', name:'Butter Bread Loaf', price:1500, barcode:'BK2045001', stock:32 },
  { id:'PR-1006', name:'Bottled Water 75cl', price:200, barcode:'PR1006001', stock:88 },
]

export default function POS() {
  const [cart, setCart] = useState<CartItem[]>([
    { id:'PR-1001', name:'Coca-Cola 50cl', price:300, qty:2, barcode:'5449000000996'},
    { id:'PR-1005', name:'Butter Bread Loaf', price:1500, qty:1, barcode:'BK2045001'},
  ])
  const [tender, setTender] = useState<'cash'|'card'|'transfer'|'split'>('card')
  const [customer, setCustomer] = useState('Walk-in')
  const [offline, setOffline] = useState(!navigator.onLine)
  const [search, setSearch] = useState('')
  const [suspended, setSuspended] = useState<CartItem[][]>([[{id:'PR-1001',name:'Coca-Cola 50cl',price:300,qty:6,barcode:'5449000000996'}]])
  const [lastSale, setLastSale] = useState<{id:string,total:number,status:string,ref:string}|null>(null)
  const [awaiting, setAwaiting] = useState(false)
  const [queueCount, setQueueCount] = useState(()=> loadQueue().filter(q=> q.status==='pending'||q.status==='retrying').length)
  const searchRef = useRef<HTMLInputElement>(null)
  const [toast,setToast]=useState<string|null>(null)

  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0)
  const tax = Math.round(subtotal*0.075)
  const total = subtotal + tax
  const merchantRef = `MIBO-IKE-T01-${Date.now().toString().slice(-8)}`

  useEffect(()=>{
    const onOnline=()=> setOffline(false)
    const onOffline=()=> setOffline(true)
    window.addEventListener('online', onOnline); window.addEventListener('offline', onOffline)
    const onSuspend=()=> { if(cart.length){ setSuspended(s=>[...s, cart]); setCart([]); setToast('Sale suspended (F4) — tap Suspended to resume') } }
    window.addEventListener('mibo:suspend', onSuspend as any)
    return ()=> { window.removeEventListener('online', onOnline); window.removeEventListener('offline', onOffline); window.removeEventListener('mibo:suspend', onSuspend as any) }
  },[cart])

  useEffect(()=>{ if(toast){ const t=setTimeout(()=>setToast(null), 2400); return ()=>clearTimeout(t)} },[toast])

  const add = (p: typeof catalog[0]) => {
    setCart(c=>{
      const f=c.find(x=>x.id===p.id)
      if(f) return c.map(x=>x.id===p.id? {...x, qty:x.qty+1}:x)
      return [...c, {id:p.id, name:p.name, price:p.price, qty:1, barcode:p.barcode}]
    })
  }
  const inc = (id:string, d:number)=> setCart(c=>c.map(x=>x.id===id? {...x, qty:Math.max(1, x.qty+d)}:x))
  const remove = (id:string)=> setCart(c=>c.filter(x=>x.id!==id))

  const charge = ()=>{
    if(cart.length===0) return
    const id = `INV-${88423+Math.floor(Math.random()*99)}`
    const seq = nextSeq('Till 01')
    const evtId = `EVT-${Date.now()}`
    // enqueue with idempotency — works offline
    const item = enqueue({
      id: evtId,
      localSeq: seq,
      type: 'sale.create',
      branch: 'Ikeja Mall',
      till: 'Till 01',
      amount: total,
      payload: { saleId: id, cart, tender, total, customer }
    })
    setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length + 0) // tick
    if(!navigator.onLine){
      setLastSale({id, total, status:'queued_offline', ref: item.idempotencyKey})
      setCart([])
      setToast(`Offline queued — ${item.idempotencyKey.slice(0,28)}… will sync when online`)
      return
    }
    if(tender==='card'){
      setAwaiting(true)
      // Simulate push to terminal — accepted ≠ paid
      setTimeout(()=>{
        setAwaiting(false)
        // 88% success simulation
        if(Math.random()<0.88){
          setLastSale({id, total, status:'paid_verified', ref: merchantRef})
          // simulate sync
          setTimeout(()=>{ simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length) }, 600)
          setCart([])
        } else {
          setLastSale({id, total, status:'unknown_reconcile', ref: merchantRef})
        }
      }, 2200)
    } else {
      setLastSale({id, total, status:'paid_verified', ref: merchantRef})
      setCart([])
      setTimeout(()=>{ simulateSync(); setQueueCount(loadQueue().filter(q=>q.status==='pending'||q.status==='retrying').length)}, 500)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] font-black text-navy flex items-center gap-2">POS Terminal <Badge variant="success" className="bg-[#E6F7F4] text-teal border-teal-100">Till 01 • Shift OPEN</Badge> <span className="hidden md:inline-flex text-[11px] font-mono bg-soft border px-2 py-1 rounded-full">F2 focus • F4 suspend • +/- qty • Esc clear</span> {offline? <span className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber border border-amber-200 px-2 py-1 rounded-full"><WifiOff size={12}/> Offline • {queueCount} queued</span>: <span className="inline-flex items-center gap-1 text-xs bg-[#E6F7F4] text-teal border border-teal-100 px-2 py-1 rounded-full"><Wifi size={12}/> Online • Synced</span>}</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={()=>{ if(cart.length){ setSuspended(s=>[...s, cart]); setCart([])}}}><Pause size={14} className="mr-1.5"/> Suspend (F4) • {suspended.length}</Button>
          <Button variant="outline" size="sm"><Printer size={14} className="mr-1.5"/> Reprint last</Button>
        </div>
      </div>

      {toast && <div className="bg-navy text-white text-sm px-4 py-2 rounded-xl flex items-center gap-2"><CheckCircle2 size={14}/> {toast}</div>}

      {awaiting && (
        <Card className="p-5 border-teal-100 bg-[#E6F7F4] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center animate-pulse"><CreditCard size={18} className="text-teal"/></div>
            <div><div className="font-bold text-navy">Awaiting customer payment on LA-POS-8821…</div><div className="text-xs text-muted">Do not mark as paid until verified — {merchantRef}</div></div>
          </div>
          <div className="flex items-center gap-2"><Clock size={14} className="text-teal animate-spin"/> <span className="text-sm font-bold text-teal">Push accepted ≠ Paid</span></div>
        </Card>
      )}

      {lastSale && !awaiting && (
        <Card className={`p-4 flex flex-wrap justify-between gap-3 ${lastSale.status==='paid_verified'?'border-teal-100 bg-[#E6F7F4]': lastSale.status==='queued_offline'?'border-amber-200 bg-amber-50':'border-red-200 bg-red-50'}`}>
          <div><div className="font-black text-navy">{lastSale.id} • {formatCurrency(lastSale.total)} • <span className={lastSale.status==='paid_verified'?'text-teal':'text-amber'}>{lastSale.status.replace('_',' ')}</span></div><div className="text-xs mono text-muted">{lastSale.ref}</div></div>
          <div className="flex gap-2"><Badge variant={lastSale.status==='paid_verified'?'success': lastSale.status==='queued_offline'?'warn':'danger'}>{lastSale.status==='paid_verified'?'Verified ✓':'Awaiting verification'}</Badge><Button size="sm" variant="outline"><Printer size={14} className="mr-1"/> Print receipt</Button></div>
        </Card>
      )}

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <Card className="p-3 flex gap-3 items-center">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-3 text-muted"/>
              <input ref={searchRef} autoFocus placeholder="Scan barcode or type product name • F2 to focus" className="w-full pl-9 pr-3 py-3 text-[15px] bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-teal/20" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter' && search){ const hit=catalog.find(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.barcode===search); if(hit) {add(hit); setSearch('')} } }} />
            </div>
            <Button size="md" className="shrink-0" onClick={()=>{ const hit=catalog.find(p=>p.name.toLowerCase().includes(search.toLowerCase())); if(hit) add(hit)}}><ScanLine size={16} className="mr-1.5"/> Scan (Enter)</Button>
          </Card>

          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            {catalog.filter(p=>!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.barcode.includes(search)).map(p=>(
              <button key={p.id} onClick={()=>add(p)} className="bg-white border rounded-2xl p-3 text-left hover:shadow-card-hover hover:border-teal/30 transition group focus:outline-none focus:ring-2 focus:ring-teal/20">
                <div className="text-xs text-muted mono">{p.barcode}</div>
                <div className="font-semibold text-navy leading-tight mt-1 group-hover:text-teal">{p.name}</div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-black text-navy">{formatCurrency(p.price)}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${p.stock<10? 'bg-red-50 text-danger border-red-200':'bg-soft text-muted border-[#E5E7EB]'}`}>{p.stock} in stock</span>
                </div>
              </button>
            ))}
          </div>

          {suspended.length>0 && (
            <Card className="p-3">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Suspended carts — tap to resume</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {suspended.map((s,i)=>(
                  <button key={i} onClick={()=>{ setCart(s); setSuspended(prev=> prev.filter((_,idx)=>idx!==i)) }} className="px-3 py-2 bg-soft border rounded-xl text-sm hover:bg-white">Cart #{i+1} • {s.length} items • {formatCurrency(s.reduce((a,b)=>a+b.price*b.qty,0))}</button>
                ))}
              </div>
            </Card>
          )}

          <Card className="p-4">
            <div className="text-xs font-bold tracking-widest uppercase text-muted mb-3">Payment Tender • One sale can have multiple tenders</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {id:'cash', label:'Cash', icon:Banknote, desc:'₦ Cash + change'},
                {id:'card', label:'Card (Moniepoint)', icon:CreditCard, desc:'Push to terminal'},
                {id:'transfer', label:'Transfer', icon:Smartphone, desc:'Confirm bank credit'},
                {id:'split', label:'Split Tender', icon:Plus, desc:'₦5k cash + card'},
              ].map(t=>(
                <button key={t.id} onClick={()=>setTender(t.id as any)} className={`p-3 rounded-xl border-2 text-left transition ${tender===t.id? 'border-teal bg-[#E6F7F4]':'border-[#E5E7EB] bg-white hover:border-navy/20'}`}>
                  <t.icon size={18} className={tender===t.id? 'text-teal':'text-navy'}/>
                  <div className="font-semibold text-sm mt-1.5 text-navy">{t.label}</div>
                  <div className="text-xs text-muted">{t.desc}</div>
                </button>
              ))}
            </div>
            {tender==='card' && (
              <div className="mt-4 p-3 bg-soft border rounded-xl flex items-center justify-between">
                <div className="text-sm">
                  <div className="font-semibold text-navy">Moniepoint Terminal • LA-POS-8821 (Ikeja Till 01)</div>
                  <div className="text-xs text-muted mono">Amount kobo {(total*100).toLocaleString()} • ref {merchantRef} • <span className="text-teal font-bold">Idempotent</span></div>
                </div>
                <Badge variant="warn">Awaiting customer</Badge>
              </div>
            )}
            <div className="mt-3 text-[11px] text-muted flex gap-2 items-start"><AlertTriangle size={12} className="shrink-0 text-amber mt-0.5"/> Never reuse merchantReference. New attempt = new ref. Unknown outcome → reconciliation, don’t duplicate charge.</div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <Card className="sticky top-[72px]">
            <div className="p-4 border-b flex items-center justify-between">
              <div>
                <div className="font-black text-navy">Current Sale • {merchantRef.slice(-12)}</div>
                <div className="text-xs text-muted">Ikeja Mall • Tola A. • {new Date().toLocaleString()} • {offline? 'Queued locally':'Online verified'}</div>
              </div>
              <button onClick={()=>setCart([])} className="p-2 hover:bg-soft rounded-lg text-muted" aria-label="Clear cart"><Trash2 size={16}/></button>
            </div>

            <div className="p-3 border-b bg-soft/50 flex items-center gap-2">
              <User size={16} className="text-muted"/>
              <select value={customer} onChange={e=>setCustomer(e.target.value)} className="flex-1 bg-white border border-[#E5E7EB] rounded-lg px-2.5 py-2 text-sm font-medium">
                <option>Walk-in</option>
                <option>Bulk Mart Ltd • Credit ₦342k • Limit 80%</option>
                <option>Ade Balogun</option>
                <option>Ngozi Okafor</option>
              </select>
              <button className="p-2 bg-white border rounded-lg" aria-label="Add customer"><Plus size={14}/></button>
            </div>

            <div className="max-h-[320px] overflow-auto divide-y">
              {cart.length===0? (
                <div className="py-12 text-center text-muted text-sm">Cart empty • Scan an item or press F2</div>
              ) : cart.map(i=>(
                <div key={i.id} className="p-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-navy truncate">{i.name}</div>
                    <div className="text-xs text-muted mono">{i.barcode} • {formatCurrency(i.price)} each</div>
                  </div>
                  <div className="flex items-center gap-1" aria-label={`Quantity ${i.qty}`}>
                    <button onClick={()=>inc(i.id,-1)} className="w-7 h-7 rounded-lg border bg-white flex items-center justify-center hover:bg-soft" aria-label="Decrease quantity"><Minus size={12}/></button>
                    <span className="w-8 text-center font-bold text-sm">{i.qty}</span>
                    <button onClick={()=>inc(i.id,1)} className="w-7 h-7 rounded-lg bg-navy text-white flex items-center justify-center" aria-label="Increase quantity"><Plus size={12}/></button>
                  </div>
                  <div className="w-[86px] text-right">
                    <div className="font-bold text-sm text-navy">{formatCurrency(i.price*i.qty)}</div>
                    <button onClick={()=>remove(i.id)} className="text-xs text-danger hover:underline">Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 space-y-2 border-t bg-soft/30">
              <div className="flex justify-between text-sm"><span className="text-muted">Subtotal</span><span className="font-semibold">{formatCurrency(subtotal)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted flex items-center gap-1">Tax (7.5%) <Percent size={12}/></span><span className="font-semibold">{formatCurrency(tax)}</span></div>
              <div className="flex items-center gap-2">
                <Input placeholder="Discount % (manager PIN >12%)" className="flex-1 py-2 text-sm" />
                <Button variant="outline" size="sm">Apply</Button>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="font-black text-navy">Total Due</span>
                <span className="text-[22px] font-black text-navy">{formatCurrency(total)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button variant="outline" className="gap-1"><ChevronDown size={14}/> More actions</Button>
                <Button onClick={charge} disabled={awaiting||cart.length===0} className="bg-teal hover:bg-teal-600 disabled:opacity-50">Charge {formatCurrency(total)} →</Button>
              </div>
              <div className="text-[11px] text-muted text-center leading-4">
                Payment success is confirmed only after server + provider verification. Terminal “accepted” = awaiting customer. {offline? 'Offline: queued with idempotency key — no duplicate on retry.' : 'Unknown → reconciliation required.'}
              </div>
            </div>
          </Card>

          <Card className="mt-4 p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-muted">Shift Summary • Today (till-scoped)</div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Cash</div><div className="font-bold text-navy">₦ 240k</div></div>
              <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Card</div><div className="font-bold text-navy">₦ 892k</div></div>
              <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Transfer</div><div className="font-bold text-navy">₦ 115k</div></div>
            </div>
            <Button variant="outline" className="w-full mt-3"><Printer size={14} className="mr-1.5"/> Close shift • Print Z-report</Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
