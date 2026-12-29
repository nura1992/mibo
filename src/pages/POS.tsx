import { useState } from 'react'
import { Card, Button, Input, Badge } from '../components/ui'
import { Search, ScanLine, Trash2, Pause, CreditCard, Banknote, Smartphone, Printer, Plus, Minus, Percent, User, ChevronDown, Wifi, WifiOff } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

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
  const [offline] = useState(false)
  const [search, setSearch] = useState('')

  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0)
  const tax = Math.round(subtotal*0.075)
  const total = subtotal + tax

  const add = (p: typeof catalog[0]) => {
    setCart(c=>{
      const f=c.find(x=>x.id===p.id)
      if(f) return c.map(x=>x.id===p.id? {...x, qty:x.qty+1}:x)
      return [...c, {id:p.id, name:p.name, price:p.price, qty:1, barcode:p.barcode}]
    })
  }
  const inc = (id:string, d:number)=> setCart(c=>c.map(x=>x.id===id? {...x, qty:Math.max(1, x.qty+d)}:x))
  const remove = (id:string)=> setCart(c=>c.filter(x=>x.id!==id))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] font-black text-navy flex items-center gap-2">POS Terminal <Badge variant="success" className="bg-[#E6F7F4] text-teal border-teal-100">Till 01 • Shift OPEN</Badge> {offline? <span className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber border border-amber-200 px-2 py-1 rounded-full"><WifiOff size={12}/> Offline queue 3</span>: <span className="inline-flex items-center gap-1 text-xs bg-[#E6F7F4] text-teal border border-teal-100 px-2 py-1 rounded-full"><Wifi size={12}/> Online</span>}</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Pause size={14} className="mr-1.5"/> Suspend (F4)</Button>
          <Button variant="outline" size="sm"><Printer size={14} className="mr-1.5"/> Reprint last</Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Left: scanner + catalog */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <Card className="p-3 flex gap-3 items-center">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-3 text-muted"/>
              <Input placeholder="Scan barcode or type product name • F2 to focus" className="pl-9 py-3 text-[15px]" value={search} onChange={e=>setSearch(e.target.value)} />
            </div>
            <Button size="md" className="shrink-0"><ScanLine size={16} className="mr-1.5"/> Scan</Button>
          </Card>

          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            {catalog.filter(p=>!search || p.name.toLowerCase().includes(search.toLowerCase())).map(p=>(
              <button key={p.id} onClick={()=>add(p)} className="bg-white border rounded-2xl p-3 text-left hover:shadow-card-hover hover:border-teal/30 transition group">
                <div className="text-xs text-muted mono">{p.barcode}</div>
                <div className="font-semibold text-navy leading-tight mt-1 group-hover:text-teal">{p.name}</div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-black text-navy">{formatCurrency(p.price)}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${p.stock<10? 'bg-red-50 text-danger border-red-200':'bg-soft text-muted border-[#E5E7EB]'}`}>{p.stock} in stock</span>
                </div>
              </button>
            ))}
          </div>

          {/* Tender chooser */}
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
                  <div className="text-xs text-muted">Amount in kobo: {(total*100).toLocaleString()} • merchantReference: MIBO-{Date.now().toString().slice(-6)}</div>
                </div>
                <Badge variant="warn">Awaiting setup → Test transaction in sandbox first</Badge>
              </div>
            )}
          </Card>
        </div>

        {/* Right: cart */}
        <div className="col-span-12 lg:col-span-5">
          <Card className="sticky top-[72px]">
            <div className="p-4 border-b flex items-center justify-between">
              <div>
                <div className="font-black text-navy">Current Sale • INV-88422</div>
                <div className="text-xs text-muted">Branch Ikeja Mall • Cashier Tola A. • {new Date().toLocaleString()}</div>
              </div>
              <button onClick={()=>setCart([])} className="p-2 hover:bg-soft rounded-lg text-muted"><Trash2 size={16}/></button>
            </div>

            {/* Customer */}
            <div className="p-3 border-b bg-soft/50 flex items-center gap-2">
              <User size={16} className="text-muted"/>
              <select value={customer} onChange={e=>setCustomer(e.target.value)} className="flex-1 bg-white border border-[#E5E7EB] rounded-lg px-2.5 py-2 text-sm font-medium">
                <option>Walk-in</option>
                <option>Bulk Mart Ltd • Credit ₦342k</option>
                <option>Ade Balogun</option>
                <option>Ngozi Okafor</option>
              </select>
              <button className="p-2 bg-white border rounded-lg"><Plus size={14}/></button>
            </div>

            <div className="max-h-[320px] overflow-auto divide-y">
              {cart.length===0? (
                <div className="py-12 text-center text-muted text-sm">Cart empty • Scan an item to begin</div>
              ) : cart.map(i=>(
                <div key={i.id} className="p-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-navy truncate">{i.name}</div>
                    <div className="text-xs text-muted mono">{i.barcode} • {formatCurrency(i.price)} each</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={()=>inc(i.id,-1)} className="w-7 h-7 rounded-lg border bg-white flex items-center justify-center hover:bg-soft"><Minus size={12}/></button>
                    <span className="w-8 text-center font-bold text-sm">{i.qty}</span>
                    <button onClick={()=>inc(i.id,1)} className="w-7 h-7 rounded-lg bg-navy text-white flex items-center justify-center"><Plus size={12}/></button>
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
                <Input placeholder="Discount code / % (needs permission)" className="flex-1 py-2 text-sm" />
                <Button variant="outline" size="sm">Apply</Button>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="font-black text-navy">Total Due</span>
                <span className="text-[22px] font-black text-navy">{formatCurrency(total)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button variant="outline" className="gap-1"><ChevronDown size={14}/> More actions</Button>
                <Button className="bg-teal hover:bg-teal-600">Charge {formatCurrency(total)} →</Button>
              </div>
              <div className="text-[11px] text-muted text-center leading-4">
                Payment success is confirmed only after provider verification. Terminal “accepted” = awaiting customer payment, not paid. Unknown outcome → reconciliation required.
              </div>
            </div>
          </Card>

          {/* Shift summary mini */}
          <Card className="mt-4 p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-muted">Shift Summary • Today</div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Cash</div><div className="font-bold text-navy">₦ 240k</div></div>
              <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Card</div><div className="font-bold text-navy">₦ 892k</div></div>
              <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Transfer</div><div className="font-bold text-navy">₦ 115k</div></div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
