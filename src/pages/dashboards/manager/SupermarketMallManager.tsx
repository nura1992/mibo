import { Link } from 'react-router-dom'
import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../../components/ui'
import { Modal, Drawer, Tabs } from '../../../components/ui-extended'
import { useStore } from '../../../lib/store'
import { DashboardShell } from '../_shared'
import { useRole } from '../../../context/RoleContext'
import {
  ShoppingCart, Boxes, TrendingUp, Users, AlertTriangle, CheckCircle2, Clock,
  Truck, Tag, Gift, Timer, Receipt, ArrowUpRight, ArrowDownRight, Plus, Search,
  ShieldCheck, Store, Snowflake, Utensils, Package, Percent, ArrowLeftRight, Eye,
  Wallet, CreditCard, Banknote, ChevronDown, ChevronUp, Landmark, Smartphone
} from 'lucide-react'
import { formatCurrency } from '../../../lib/utils'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts'

// Supermarket & Mall specific data — extends shared store with industry pack overlay
const deptPerformance = [
  { dept: 'Groceries & Staples', sales: 385000, share: 32, growth: 6.2 },
  { dept: 'Beverages', sales: 210000, share: 17, growth: 8.4 },
  { dept: 'Dairy & Frozen', sales: 195000, share: 16, growth: -1.2 },
  { dept: 'Household & Care', sales: 168000, share: 14, growth: 4.1 },
  { dept: 'Bakery Corner', sales: 89000, share: 7, growth: 12.3 },
  { dept: 'Fresh Produce', sales: 125000, share: 10, growth: 9.8 },
  { dept: 'Confectionery', sales: 48000, share: 4, growth: 2.0 },
]

const hourlySales = [
  { h: '7-9am', sales: 82000, txns: 38 }, { h: '9-11am', sales: 145000, txns: 62 },
  { h: '11-1pm', sales: 210000, txns: 88 }, { h: '1-3pm', sales: 185000, txns: 76 },
  { h: '3-5pm', sales: 168000, txns: 71 }, { h: '5-7pm', sales: 195000, txns: 82 },
  { h: '7-9pm', sales: 142000, txns: 58 },
]

const cashierLeaderboard = [
  { name: 'Tola Adeyemi', till: 'Till 01', sales: 182000, txns: 48, avg: 3791, voids: 1, tillVariance: 0 },
  { name: 'Emeka Okoro', till: 'Till 02', sales: 165000, txns: 44, avg: 3750, voids: 2, tillVariance: -500 },
  { name: 'Kemi Alao', till: 'Till 03', sales: 148000, txns: 39, avg: 3794, voids: 0, tillVariance: 0 },
  { name: 'Self-Checkout 01', till: 'SCO-01', sales: 47000, txns: 22, avg: 2136, voids: 4, tillVariance: 0 },
]

const promoCandidates = [
  { sku: 'PR-1003', name: 'Peak Milk 400g', reason: 'Slow 14d • 18 units • expires 34d', current: 700, suggested: 630, uplift: '22%' },
  { sku: 'PR-8821', name: 'Peak Milk Evap 170g', reason: 'Stock 4 left — not promo, reorder', current: 950, suggested: 950, uplift: '—' },
  { sku: 'PR-2021', name: 'Coca-Cola 1L x12 (bundle)', reason: 'Beverage peak — bundle +10% sales', current: 3200, suggested: 2990, uplift: '14%' },
]

export default function SupermarketMallManager() {
  const { branch } = useRole()
  const store = useStore()
  const [tab, setTab] = useState(0)
  const [searchDept, setSearchDept] = useState('')
  const [showPO, setShowPO] = useState(false)
  const [showPromo, setShowPromo] = useState(false)
  const [showCount, setShowCount] = useState(false)
  const [showTransfer, setShowTransfer] = useState(false)
  const [promoForm, setPromoForm] = useState({ name: 'Weekend Beverages Bundle', type: 'bundle', discount: '7', from: '2026-12-30', to: '2027-01-02' })
  const [poForm, setPoForm] = useState({ supplier: 'Nestlé Nigeria', amount: '420000', branch: branch })
  const [countForm, setCountForm] = useState({ aisle: 'Aisle 02 — Dairy', scope: 'Full aisle' })
  const [posExpanded, setPosExpanded] = useState(true)
  const cashCollections = {
    totalCash: 582500,
    vault: 3250000,
    byTill: [
      { till: 'Till 01 • Tola', cash: 182000, expected: 182000, variance: 0, status: 'balanced' },
      { till: 'Till 02 • Emeka', cash: 165000, expected: 165500, variance: -500, status: 'review' },
      { till: 'Till 03 • Kemi', cash: 148000, expected: 148000, variance: 0, status: 'balanced' },
      { till: 'SCO-01 • Self-checkout', cash: 87500, expected: 87500, variance: 0, status: 'balanced' },
    ],
    pickups: 2,
    pickupAmount: 420000,
    lastPickup: '14:32 • by Security • to Main Vault',
  }
  const posCollections = [
    { provider: 'Moniepoint', icon: Smartphone, amount: 245000, txns: 68, fees: 2450, settlement: 'Settled 15:00', status: 'settled', color: 'bg-blue-600' },
    { provider: 'Ecas POS', icon: CreditCard, amount: 142000, txns: 41, fees: 1420, settlement: 'Pending • 18:00', status: 'pending', color: 'bg-emerald-600' },
    { provider: 'Flutterwave POS', icon: Landmark, amount: 98000, txns: 28, fees: 980, settlement: 'Settled 13:30', status: 'settled', color: 'bg-orange-500' },
    { provider: 'Paystack POS', icon: CreditCard, amount: 87000, txns: 22, fees: 870, settlement: 'Settled 16:10', status: 'settled', color: 'bg-indigo-600' },
    { provider: 'ErrandPay POS', icon: Banknote, amount: 81000, txns: 19, fees: 810, settlement: 'Pending • 19:00', status: 'pending', color: 'bg-teal-600' },
  ]
  const totalPos = posCollections.reduce((s,p)=> s+p.amount, 0)

  const products = store.data.products || []
  const purchases = store.data.purchases || []
  const pendingPOs = purchases.filter((p:any)=> p.status==='pending_approval')
  const lowStock = useMemo(()=> products.filter((p:any)=> p.stock < 15).slice(0,4), [products])
  const perishables = useMemo(()=> store.data.batches?.filter((b:any)=> b.status==='critical'||b.status==='expiring').slice(0,3) || [
    { batch:'DA-221', product:'Yoghurt 500ml', expiry:'2026-12-31', daysToExpiry:1, qty:24, location:'Ikeja • Dairy Cooler', status:'critical' },
    { batch:'FR-112', product:'Frozen Chicken 1kg', expiry:'2027-01-12', daysToExpiry:13, qty:18, location:'Ikeja • Frozen A', status:'warn' },
  ], [store.data.batches])
  const employees = store.data.employees || []

  const filteredDepts = deptPerformance.filter(d=> !searchDept || d.dept.toLowerCase().includes(searchDept.toLowerCase()))

  return (
    <DashboardShell role="Manager — Supermarket & Mall" branch={branch} title="Supermarket & Mall — Manager Control Centre" subtitle="Branch-first supermarket operations: tills & peak hours, 1,200+ SKUs across Grocery/Beverage/Dairy/Frozen/Household, perishables FEFO, waste & shrinkage, promotions/bundles, deliveries and customer desk. Industry pack: Supermarket • All actions branch-scoped & audit-logged.">
      {/* KPI strip — supermarket specific */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
        <Card className="p-4 border-l-4 border-l-navy lg:col-span-2"><div className="text-[11px] font-bold uppercase tracking-wide text-muted">Today gross • {branch.split('•')[0].trim()}</div><div className="text-xl font-black text-navy mt-1">₦1,247,500 <span className="text-sm font-normal text-teal">+12.4%</span></div><div className="text-xs text-muted">342 txns • basket ₦3,647</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Basket size</div><div className="text-lg font-black text-navy mt-1">4.2 items</div><div className="text-xs text-teal flex items-center gap-1"><TrendingUp size={10}/>+0.3 vs 7d</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Tills open</div><div className="text-lg font-black text-navy mt-1">3 / 4</div><div className="text-xs text-muted">Peak 5-7pm • SCO 01 assist</div></Card>
        <Card className="p-4 border-l-4 border-l-amber"><div className="text-[11px] font-bold uppercase text-muted">OOS SKUs</div><div className="text-lg font-black text-danger mt-1">6</div><div className="text-xs text-muted">2 dairy • 3 groceries • 1 care</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Shrinkage (7d)</div><div className="text-lg font-black text-navy mt-1">1.2% <span className="text-xs font-normal text-muted">• ₦18.4k</span></div><div className="text-xs text-muted">Waste 0.7% • theft 0.3%</div></Card>
        <Card className="p-4 border-l-4 border-l-danger"><div className="text-[11px] font-bold uppercase text-muted">Expiring ≤3d</div><div className="text-lg font-black text-danger mt-1">{perishables.length} batches</div><div className="text-xs text-muted">Dairy cooler • FEFO block</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Staff on floor</div><div className="text-lg font-black text-navy mt-1">{employees.filter((e:any)=> e.status==='active').length} / {employees.length}</div><div className="text-xs text-muted">2 late • 1 on leave</div></Card>
      </div>

      {/* Cash & POS Collection — requested */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="overflow-hidden border-l-4 border-l-emerald-500">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center"><Wallet size={16}/></div>
              <CardTitle>Cash Collection</CardTitle>
              <Badge variant="success">Today</Badge>
            </div>
            <span className="text-xs text-muted">Till cash → vault</span>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-end justify-between">
              <div><div className="text-[11px] font-bold uppercase tracking-wide text-muted">Total cash today</div><div className="text-2xl font-black text-navy">{formatCurrency(cashCollections.totalCash)}</div><div className="text-xs text-muted">Across 4 tills • {branch.split('•')[0].trim()}</div></div>
              <div className="text-right"><div className="text-xs text-muted">Main vault</div><div className="font-black text-navy">{formatCurrency(cashCollections.vault)}</div><div className="text-xs text-teal">{cashCollections.pickups} pickups • {formatCurrency(cashCollections.pickupAmount)}</div></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {cashCollections.byTill.map((tt:any)=> (
                <div key={tt.till} className="p-2.5 rounded-xl border bg-white flex justify-between items-center">
                  <div><div className="text-xs font-semibold text-navy">{tt.till}</div><div className="text-xs text-muted">Cash {formatCurrency(tt.cash)} {tt.variance!==0 && <span className="text-danger">• var {formatCurrency(tt.variance)}</span>}</div></div>
                  <Badge variant={tt.status==='balanced' ? 'success' : 'warn'}>{tt.status}</Badge>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs bg-soft border rounded-xl px-3 py-2">
              <span className="text-muted">Last pickup: {cashCollections.lastPickup}</span>
              <Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.pushToast({title:'Cash pickup logged', desc:'₦120k Till 02 → Vault • audit', variant:'success'})}>Log pickup</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-l-4 border-l-navy">
          <CardHeader className="pb-2 cursor-pointer select-none" onClick={()=> setPosExpanded(v=>!v)}>
            <div className="flex items-center gap-2 flex-1">
              <div className="w-8 h-8 rounded-xl bg-navy text-white flex items-center justify-center"><Landmark size={16}/></div>
              <CardTitle>POS Collections</CardTitle>
              <Badge variant="info">{posCollections.length} terminals</Badge>
              <Badge variant="muted">{formatCurrency(totalPos)}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted hidden sm:inline">{posExpanded ? 'Hide' : 'Show'} breakdown</span>
              <div className="w-7 h-7 rounded-full bg-soft border flex items-center justify-center">{posExpanded ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}</div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-navy text-white rounded-xl">
              <div><div className="text-xs opacity-70">Total POS today</div><div className="text-xl font-black">{formatCurrency(totalPos)}</div><div className="text-xs opacity-60">{posCollections.reduce((s:number,p:any)=> s+p.txns,0)} txns • fees {formatCurrency(posCollections.reduce((s:number,p:any)=> s+p.fees,0))}</div></div>
              <div className="text-right"><div className="text-xs opacity-70">Settled</div><div className="font-bold">{formatCurrency(posCollections.filter((p:any)=> p.status==='settled').reduce((s:number,p:any)=> s+p.amount,0))}</div><div className="text-xs opacity-60">Pending {formatCurrency(posCollections.filter((p:any)=> p.status==='pending').reduce((s:number,p:any)=> s+p.amount,0))}</div></div>
            </div>
            {posExpanded && (
              <div className="space-y-2">
                {posCollections.map((pp:any)=> (
                  <div key={pp.provider} className="p-3 rounded-xl border bg-white flex items-center gap-3 hover:shadow-sm transition">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${pp.color}`}><pp.icon size={16}/></div>
                    <div className="flex-1 min-w-0"><div className="font-bold text-sm text-navy">{pp.provider} <span className="text-xs font-normal text-muted">• {pp.txns} txns</span></div><div className="text-xs text-muted">{pp.settlement} • fee {formatCurrency(pp.fees)}</div></div>
                    <div className="text-right"><div className="font-black text-navy">{formatCurrency(pp.amount)}</div><Badge variant={pp.status==='settled' ? 'success' : 'warn'} className="text-[10px]">{pp.status}</Badge></div>
                  </div>
                ))}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-soft border rounded-xl"><div className="font-bold text-navy">3 settled</div><div className="text-muted">by 16:10</div></div>
                  <div className="p-2 bg-amber-50 border border-amber-200 rounded-xl"><div className="font-bold text-amber">2 pending</div><div className="text-muted">18:00 & 19:00</div></div>
                  <div className="p-2 bg-white border rounded-xl"><Button size="sm" variant="outline" className="w-full h-7 text-xs" onClick={()=> store.pushToast({title:'POS reconciliation', desc:'All POS → Finance • matched', variant:'success'})}>Reconcile</Button></div>
                </div>
                <div className="text-xs bg-soft border rounded-xl p-2 text-muted">Each POS = separate till: Moniepoint / Ecas / Flutterwave / Paystack / ErrandPay • Settlement auto-matched in Finance • Variance locks till.</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions bar — supermarket manager's daily tools */}
      <div className="flex flex-wrap gap-2 bg-white border rounded-2xl p-3">
        <Button size="sm" onClick={()=> setShowPO(true)}><Plus size={14} className="mr-1"/> New PO / Reorder</Button>
        <Button size="sm" variant="outline" onClick={()=> setShowPromo(true)}><Tag size={14} className="mr-1"/> New promo / bundle</Button>
        <Button size="sm" variant="outline" onClick={()=> setShowCount(true)}><Boxes size={14} className="mr-1"/> Start stock count</Button>
        <Button size="sm" variant="outline" onClick={()=> setShowTransfer(true)}><ArrowLeftRight size={14} className="mr-1"/> Transfer store→store</Button>
        <div className="ml-auto flex gap-2">
          <Link to="/app/pos"><Button size="sm" variant="outline"><ShoppingCart size={14} className="mr-1"/> POS</Button></Link>
          <Link to="/app/products"><Button size="sm" variant="outline"><Package size={14} className="mr-1"/> Catalogue</Button></Link>
        </div>
      </div>

      <Tabs tabs={['Sales Pulse', 'Perishables & Inventory', 'Procurement & GRN', 'Tills & Staff', 'Promo & Customers']} active={tab} onChange={setTab} />

      {tab===0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 xl:col-span-8"><CardHeader><CardTitle>Hourly sales pulse — today</CardTitle><Badge variant="info">Peak 11-1pm • basket watch</Badge></CardHeader><CardContent>
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlySales}>
                    <XAxis dataKey="h" axisLine={false} tickLine={false} tick={{fontSize:11, fill:'#667085'}}/>
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize:11, fill:'#667085'}} tickFormatter={v=> `₦${(v/1000)}k`}/>
                    <Tooltip formatter={(v:any)=> formatCurrency(v as number)}/>
                    <Bar dataKey="sales" fill="#10243A" radius={[8,8,0,0]} barSize={22}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-2 text-xs text-center">
                {hourlySales.map(h=> <div key={h.h} className="bg-soft border rounded-xl p-2"><div className="font-bold text-navy">{h.h}</div><div className="text-muted">{h.txns} txns</div></div>)}
              </div>
            </CardContent></Card>
            <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Today vs yesterday</CardTitle><span className="text-xs text-teal font-bold flex items-center gap-1"><TrendingUp size={12}/>+12.4%</span></CardHeader><CardContent className="space-y-3">
              <div className="p-3 bg-[#E6F7F4] border border-teal-100 rounded-xl flex justify-between"><span className="text-sm font-medium">Gross sales</span><span className="font-black">₦1,247,500</span></div>
              <div className="p-3 bg-soft border rounded-xl flex justify-between"><span className="text-sm font-medium">Refunds / voids</span><span className="font-bold text-danger">-₦12,400 (3)</span></div>
              <div className="p-3 bg-navy text-white rounded-xl flex justify-between font-black"><span>Net</span><span>₦1,235,100</span></div>
              <div className="text-xs text-muted">Gross - refunds = net. Tax collected separately. Cash vs card split in Finance → Cashbook.</div>
            </CardContent></Card>
          </div>

          <Card className="overflow-hidden"><div className="p-4 border-b flex flex-wrap items-center justify-between gap-3">
            <div className="font-black text-navy">Sales by department</div>
            <div className="flex gap-2"><div className="relative"><Search size={14} className="absolute left-2.5 top-2.5 text-muted"/><Input value={searchDept} onChange={e=> setSearchDept(e.target.value)} placeholder="Search department…" className="pl-8 h-9 w-[220px]"/></div><Badge variant="info">Branch: {branch.split('•')[0].trim()}</Badge></div>
          </div>
            <div className="overflow-auto"><table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Department</th><th className="px-4 py-3 text-right">Sales</th><th className="px-4 py-3 text-left">Share</th><th className="px-4 py-3 text-right">Growth</th><th className="px-4 py-3 text-left">Aisle</th><th className="px-4 py-3"></th></tr></thead>
              <tbody className="divide-y">
                {filteredDepts.map(d=> (
                  <tr key={d.dept} className="hover:bg-soft/40">
                    <td className="px-4 py-3"><div className="font-semibold text-navy">{d.dept}</div><div className="text-xs text-muted">{d.share}% of store</div></td>
                    <td className="px-4 py-3 text-right font-black">{formatCurrency(d.sales)}</td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="flex-1 h-2 bg-soft rounded-full overflow-hidden"><div className="h-full bg-navy rounded-full" style={{width:`${d.share*2.2}%`}}/></div><span className="text-xs font-medium">{d.share}%</span></div></td>
                    <td className={`px-4 py-3 text-right font-bold text-sm flex items-center justify-end gap-1 ${d.growth>=0 ? 'text-teal' : 'text-danger'}`}>{d.growth>=0 ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}{d.growth>0? '+':''}{d.growth}%</td>
                    <td className="px-4 py-3 text-xs text-muted">{d.dept.includes('Dairy')?'Aisle 02 • Cooler': d.dept.includes('Bakery')?'Aisle 05': d.dept.includes('Fresh')?'Aisle 01 — Chiller':'Aisle 03/04'}</td>
                    <td className="px-4 py-3 text-right"><Link to="/app/analytics"><Button variant="outline" size="sm" className="h-7 text-xs"><Eye size={12} className="mr-1"/> Drill</Button></Link></td>
                  </tr>
                ))}
              </tbody>
            </table></div>
            <div className="p-3 border-t bg-soft/40 text-xs text-muted flex justify-between"><span>Planogram-aware: aisle/bay governs replenishment & face count</span><Link to="/app/analytics" className="text-teal font-semibold">Full BI →</Link></div>
          </Card>

          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 lg:col-span-6"><CardHeader><CardTitle>Cashier leaderboard — branch</CardTitle><Badge variant="success">Till variance</Badge></CardHeader><CardContent>
              <div className="overflow-auto"><table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Cashier / Till</th><th className="px-3 py-2 text-right">Sales</th><th className="px-3 py-2 text-right">Txns / avg</th><th className="px-3 py-2 text-right">Voids</th><th className="px-3 py-2 text-right">Variance</th></tr></thead>
                <tbody className="divide-y">
                  {cashierLeaderboard.map(c=> (
                    <tr key={c.name} className="hover:bg-soft/40"><td className="px-3 py-2"><div className="font-semibold text-navy">{c.name}</div><div className="text-xs text-muted mono">{c.till}</div></td><td className="px-3 py-2 text-right font-bold">{formatCurrency(c.sales)}</td><td className="px-3 py-2 text-right text-xs">{c.txns} • {formatCurrency(c.avg)}</td><td className="px-3 py-2 text-right text-xs">{c.voids===0 ? <Badge variant="success">0</Badge> : <Badge variant="warn">{c.voids}</Badge>}</td><td className={`px-3 py-2 text-right font-bold text-xs ${c.tillVariance===0 ? 'text-teal' : 'text-danger'}`}>{c.tillVariance===0 ? '—' : formatCurrency(c.tillVariance)}</td></tr>
                  ))}
                </tbody>
              </table></div>
            </CardContent></Card>
            <Card className="col-span-12 lg:col-span-6"><CardHeader><CardTitle>Top SKUs today</CardTitle><Badge variant="muted">Velocity</Badge></CardHeader><CardContent className="space-y-2">
              {[
                { sku:'PR-1001', name:'Coca-Cola 50cl', qty:42, dept:'Beverages' },
                { sku:'PR-1002', name:'Indomie 70g (x40)', qty:18, dept:'Groceries' },
                { sku:'PR-1005', name:'Butter Bread Loaf', qty:32, dept:'Bakery Corner' },
                { sku:'PR-1003', name:'Peak Milk 400g', qty:9, dept:'Dairy', status:'low' },
              ].map(i=> (
                <div key={i.sku} className="flex items-center justify-between p-2.5 rounded-xl border bg-white">
                  <div><div className="font-semibold text-sm text-navy">{i.name} <span className="text-xs text-muted mono">• {i.sku}</span></div><div className="text-xs text-muted">{i.dept} {i.status==='low' && <Badge variant="danger" className="ml-1">low</Badge>}</div></div>
                  <div className="text-right"><div className="font-black text-navy">{i.qty} sold</div><div className="text-xs text-muted">today</div></div>
                </div>
              ))}
              <Link to="/app/products"><Button variant="ghost" size="sm" className="w-full">Open catalogue →</Button></Link>
            </CardContent></Card>
          </div>
        </div>
      )}

      {tab===1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Perishables — FEFO & waste watch</CardTitle><Badge variant="danger">{perishables.length} critical • temp log</Badge></CardHeader><CardContent className="space-y-3">
              {perishables.map((b:any)=> (
                <div key={b.batch} className="p-3 rounded-xl border flex items-center justify-between bg-red-50 border-red-200">
                  <div><div className="font-bold text-sm text-navy">{b.product} • <span className="mono text-xs">{b.batch}</span></div><div className="text-xs text-muted">{b.location} • {b.expiry} • {b.daysToExpiry}d left • Qty {b.qty} • Cooler 3.2°C</div></div>
                  <div className="flex gap-1"><Badge variant="danger">{b.daysToExpiry}d</Badge><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> { store.update('batches','batch',b.batch,{status:'quarantined'}); store.audit('batch.quarantine', b.batch, branch)}}>Quarantine</Button><Button size="sm" className="h-7 text-xs" onClick={()=> store.pushToast({title:'Markdown', desc:`${b.product} • 15% off • dairy cooler`, variant:'warn'})}>Markdown</Button></div>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-3 bg-white border rounded-xl text-center"><div className="font-black text-navy">0.7% waste</div><div className="text-muted">24h • dairy/ produce</div></div>
                <div className="p-3 bg-white border rounded-xl text-center"><div className="font-black text-navy">1.2% shrink</div><div className="text-muted">7d • stock take delta</div></div>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-center"><div className="font-black text-amber">₦86k</div><div className="text-muted">exposure ≤7d</div></div>
              </div>
              <div className="text-xs bg-white border rounded-xl p-3 text-muted">FEFO expiry blocks POS after sellable window • Quarantine → markdown / donation / write-off with manager approve • Temperature log every 2h (cooler/freezer)</div>
            </CardContent></Card>
            <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Low & OOS — aisle view</CardTitle><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Replenishment run', desc:'Picklist Aisle 02-05 queued to handheld', variant:'success'})}>Create picklist</Button></CardHeader><CardContent className="space-y-2">
              {lowStock.map((p:any)=> (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-xl border bg-white">
                  <div><div className="font-semibold text-sm text-navy">{p.name}</div><div className="text-xs text-muted mono">{p.id} • {p.category} • {p.stock} left • reorder 20 • Aisle 02 Bay 3</div></div>
                  <Button size="sm" onClick={()=> { store.add('purchases',{id:`PO-${Date.now().toString().slice(-4)}`, supplier: p.category==='Dairy'?'Arla Foods': p.category==='Beverages'?'Coca-Cola Hellenic':'Dangote Foods', amount: 28000, status:'pending_approval', branch, date: new Date().toISOString().slice(0,10)}); store.pushToast({title:'PO draft', desc:p.name+' • auto-reorder', variant:'success'})}}>Reorder</Button>
                </div>
              ))}
              <Link to="/app/inventory"><Button variant="ghost" size="sm" className="w-full">Full inventory ledger →</Button></Link>
            </CardContent></Card>
          </div>

          <Card className="p-4"><CardHeader className="p-0 pb-3"><CardTitle>Replenishment & counts</CardTitle><Badge variant="info">Cycle counts</Badge></CardHeader>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-4 bg-soft border rounded-xl"><div className="font-bold text-navy flex items-center gap-2"><Boxes size={14}/> Aisle counts due</div><div className="mt-2 text-xs text-muted">Aisle 01 (Fresh) — due today • Aisle 03 (Household) — overdue 2d</div><Button size="sm" className="w-full mt-3" onClick={()=> setShowCount(true)}>Schedule count</Button></div>
              <div className="p-4 bg-white border rounded-xl"><div className="font-bold text-navy flex items-center gap-2"><ArrowLeftRight size={14}/> Inter-store transfer</div><div className="mt-2 text-xs text-muted">Ikeja → Lekki • 42 SKUs • custody tracked</div><Button size="sm" variant="outline" className="w-full mt-3" onClick={()=> setShowTransfer(true)}>New transfer</Button></div>
              <div className="p-4 bg-navy text-white rounded-xl"><div className="text-xs opacity-70">Stock accuracy</div><div className="text-xl font-black mt-1">98.6%</div><div className="text-xs opacity-60">Last full: 2026-12-27 • variance ₦14.2k</div></div>
            </div>
          </Card>
        </div>
      )}

      {tab===2 && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Pending POs</div><div className="text-2xl font-black text-navy mt-1">{pendingPOs.length}</div><div className="text-xs text-muted">Awaiting your approval ≤₦500k</div></Card>
            <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Awaiting GRN QA</div><div className="text-2xl font-black text-navy mt-1">2</div><div className="text-xs text-muted">Nestlé • 34 SKUs • temp check</div></Card>
            <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">OTIF suppliers</div><div className="text-2xl font-black text-navy mt-1">94.2%</div><div className="text-xs text-muted">Last 30d • 4 suppliers</div></Card>
            <Card className="p-5 bg-teal text-white"><div className="text-xs opacity-80">Payables (branch)</div><div className="text-xl font-black mt-1">₦1.86M</div><div className="text-xs opacity-70">Due 7d ₦420k • allocate in Finance</div></Card>
          </div>

          <Card className="p-0 overflow-hidden"><div className="p-4 border-b flex flex-wrap items-center justify-between gap-3 bg-soft/40"><div className="font-black text-navy">Purchase orders — approve & receive</div><Button size="sm" onClick={()=> setShowPO(true)}><Plus size={14} className="mr-1"/> New PO</Button></div>
            <div className="overflow-auto"><table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-4 py-3 text-left">PO</th><th className="px-4 py-3 text-left">Supplier</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Maker-checker</th><th className="px-4 py-3"></th></tr></thead>
              <tbody className="divide-y">
                {purchases.slice(0,5).map((p:any)=> (
                  <tr key={p.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">{p.id}</td><td className="px-4 py-3">{p.supplier}</td><td className="px-4 py-3 text-xs">{p.branch}</td><td className="px-4 py-3 text-right font-bold">{formatCurrency(p.amount)}</td><td className="px-4 py-3"><Badge variant={p.status==='received'?'success': p.status==='ordered'?'info':'warn'}>{p.status.replace('_',' ')}</Badge></td><td className="px-4 py-3 text-xs">{p.status==='pending_approval' ? <span className="bg-amber-50 text-amber border border-amber-200 px-2 py-1 rounded-full">You • ≤₦500k</span> : <span className="text-teal flex items-center gap-1"><CheckCircle2 size={12}/> Approved</span>}</td><td className="px-4 py-3 text-right">{p.status==='pending_approval' && <div className="flex gap-1 justify-end"><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> { store.update('purchases','id',p.id,{status:'rejected'}); store.audit('purchase.reject', p.id, p.branch)}}>Reject</Button><Button size="sm" className="h-7 text-xs" onClick={()=> { store.update('purchases','id',p.id,{status:'ordered'}); store.audit('purchase.approve', p.id, p.branch); store.pushToast({title:'PO approved', desc:p.id, variant:'success'})}}>Approve</Button></div>}</td></tr>
                ))}
              </tbody>
            </table></div>
            <div className="p-3 border-t text-xs text-muted bg-soft/20 flex justify-between"><span>Auto-reorder from low-stock velocity (14d) • Self-approve blocked &gt;₦500k • All emits audit</span><Link to="/app/procurement" className="text-teal font-semibold">Full procurement →</Link></div>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Truck size={16}/> GRN & QA</div><div className="mt-3 overflow-auto"><table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">GRN</th><th className="px-3 py-2 text-left">PO</th><th className="px-3 py-2 text-left">Qty</th><th className="px-3 py-2 text-left">Batch/expiry</th><th className="px-3 py-2"></th></tr></thead><tbody className="divide-y"><tr><td className="px-3 py-2 mono font-bold">GR-3020</td><td className="px-3 py-2">PO-3020</td><td className="px-3 py-2">34</td><td className="px-3 py-2 text-xs">MLK-882 • 2027-06-15 ✅</td><td className="px-3 py-2"><Badge variant="success">QA pass</Badge></td></tr><tr><td className="px-3 py-2 mono font-bold">GR-3021</td><td className="px-3 py-2">PO-3021</td><td className="px-3 py-2">18</td><td className="px-3 py-2 text-xs">DA-221 • 2026-12-31 • cooler 3°C</td><td className="px-3 py-2"><Badge variant="warn">QA pending</Badge></td></tr></tbody></table></div><Button size="sm" variant="outline" className="w-full mt-3" onClick={()=> store.pushToast({title:'GRN posted', desc:'QA passed • ledger + payable created', variant:'success'})}>Post GRN (FEFO ledger)</Button></Card>
            <Card className="p-5"><div className="font-bold text-navy">Supplier scorecard</div><div className="mt-3 space-y-2">{[
              { s:'Nestle Nigeria', otif:'96% - 2d lead', rating:'* 4.6' },
              { s:'Dangote Foods', otif:'92% - 3d lead', rating:'* 4.4' },
              { s:'Coca-Cola Hellenic', otif:'97% - 1d lead', rating:'* 4.8' },
            ].map(r=> <div key={r.s} className="flex items-center justify-between p-3 border rounded-xl bg-white"><div><div className="font-semibold text-sm text-navy">{r.s}</div><div className="text-xs text-muted">{r.otif}</div></div><Badge variant="muted">{r.rating}</Badge></div>)}</div></Card>
          </div>
        </div>
      )}

      {tab===3 && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2 p-5"><div className="font-bold text-navy flex items-center gap-2"><Timer size={16}/> Tills & shifts — today</div><div className="mt-4 space-y-2">
              {[
                { till:'Till 01 • Tola Adeyemi', shift:'07:00-15:00', status:'open', sales:formatCurrency(182000), cash:formatCurrency(82000) },
                { till:'Till 02 • Emeka Okoro', shift:'11:00-19:00', status:'open', sales:formatCurrency(165000), cash:formatCurrency(74000) },
                { till:'Till 03 • Kemi Alao', shift:'07:00-15:00', status:'closed', sales:formatCurrency(148000), cash:formatCurrency(69000) },
              ].map(t=> <div key={t.till} className="flex items-center justify-between p-3 rounded-xl border bg-white"><div><div className="font-semibold text-sm text-navy">{t.till}</div><div className="text-xs text-muted">{t.shift} • {t.status} • sales {t.sales} • cash {t.cash}</div></div><Badge variant={t.status==='open'?'success':'default'}>{t.status}</Badge></div>)}
            </div><div className="mt-3 flex gap-2"><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Shift handover', desc:'Till 01 → Kemi • float verified', variant:'info'})}>Handover till</Button><Button size="sm" onClick={()=> store.pushToast({title:'Float issued', desc:'Till 04 • ₦50k • Main vault → till', variant:'success'})}>Issue float</Button></div></Card>
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Users size={16}/> Staff on duty</div><div className="mt-3 space-y-2">{employees.slice(0,5).map((e:any)=> <div key={e.id} className="flex items-center gap-3 p-2.5 rounded-xl border bg-soft/40"><div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold">{e.avatar||e.name.slice(0,2)}</div><div className="flex-1"><div className="text-sm font-semibold text-navy">{e.name}</div><div className="text-xs text-muted">{e.role} • {e.branch}</div></div><select defaultValue={e.status} onChange={ev=> store.update('employees','id',e.id,{status: ev.target.value})} className="text-xs border rounded-lg px-2 py-1 bg-white"><option value="active">On shift</option><option value="on_leave">On leave</option><option value="off">Off</option></select></div>)}</div><Link to="/app/hr"><Button variant="ghost" size="sm" className="w-full">HR & payroll →</Button></Link></Card>
          </div>
          <Card className="p-5"><div className="font-bold text-navy">Till reconciliation</div><div className="mt-3 overflow-auto"><table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Till</th><th className="px-3 py-2 text-right">Expected cash</th><th className="px-3 py-2 text-right">Counted</th><th className="px-3 py-2 text-right">Variance</th><th className="px-3 py-2 text-center">Status</th></tr></thead><tbody className="divide-y"><tr><td className="px-3 py-2 font-medium">Till 01 • Tola</td><td className="px-3 py-2 text-right">₦82,000</td><td className="px-3 py-2 text-right">₦82,000</td><td className="px-3 py-2 text-right text-teal font-bold">—</td><td className="px-3 py-2 text-center"><Badge variant="success">Balanced</Badge></td></tr><tr><td className="px-3 py-2 font-medium">Till 02 • Emeka</td><td className="px-3 py-2 text-right">₦74,000</td><td className="px-3 py-2 text-right">₦73,500</td><td className="px-3 py-2 text-right text-danger font-bold">-₦500</td><td className="px-3 py-2 text-center"><Badge variant="warn">Review</Badge></td></tr></tbody></table></div><div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">Variance &gt;₦1k or &gt;1% → till locked • manager override + audit. Z-report required before close.</div></Card>
        </div>
      )}

      {tab===4 && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Tag size={16}/> Promotions & bundles — Manage</div><div className="mt-3 space-y-2">
              {promoCandidates.map(p=> <div key={p.sku} className="p-3 rounded-xl border bg-white flex justify-between">
                <div><div className="font-semibold text-sm text-navy">{p.name} • <span className="mono text-xs text-muted">{p.sku}</span></div><div className="text-xs text-muted">{p.reason}</div><div className="text-xs">Current {formatCurrency(p.current)} → <span className="font-bold text-teal">{p.suggested===p.current? '—' : formatCurrency(p.suggested as number)}</span> {p.uplift!=='—' && <Badge variant="success" className="ml-1">+{p.uplift} uplift</Badge>}</div></div>
                <Button size="sm" variant="outline" className="h-8 text-xs" onClick={()=> setShowPromo(true)}>Edit</Button>
              </div>)}
              <Button className="w-full" onClick={()=> setShowPromo(true)}><Plus size={14} className="mr-1"/> New promo / price list</Button>
            </div><div className="mt-3 text-xs bg-soft border rounded-xl p-3 text-muted">Price lists: Retail / Wholesale / Staff • Time-bound promos • Bundle (Coke 1L x12) • Loyalty points • Markdown for expiring</div></Card>
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Gift size={16}/> Loyalty & debt</div><div className="mt-3 grid grid-cols-3 gap-3 text-center"><div className="p-3 bg-soft border rounded-xl"><div className="font-black text-navy">892 members</div><div className="text-xs text-muted">₦42k liability</div></div><div className="p-3 bg-white border rounded-xl"><div className="font-black text-navy">18</div><div className="text-xs text-muted">wholesale debtors</div></div><div className="p-3 bg-red-50 border border-red-200 rounded-xl"><div className="font-black text-danger">₦1.2M</div><div className="text-xs text-muted">overdue &gt;30d</div></div></div>
              <div className="mt-4"><div className="text-xs font-bold uppercase text-muted">Top debtor — action</div><div className="mt-2 p-3 border rounded-xl flex justify-between"><div><div className="font-semibold text-sm">Bulk Mart Ltd • C-001</div><div className="text-xs text-muted">₦342k • exceeds 80% limit • on hold</div></div><Badge variant="danger">High</Badge></div><div className="flex gap-2 mt-3"><Button size="sm" variant="outline" className="flex-1" onClick={()=> store.pushToast({title:'Reminder sent', desc:'WhatsApp • Bulk Mart • due today', variant:'success'})}>WhatsApp reminder</Button><Button size="sm" className="flex-1" onClick={()=> store.pushToast({title:'Credit hold', desc:'Bulk Mart blocked for new credit • audit logged', variant:'warn'})}>Hold credit</Button></div></div>
            </Card>
          </div>
          <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Receipt size={16}/> Returns & customer desk</div><div className="mt-3 grid md:grid-cols-3 gap-3">
            {(store.data.returns||[]).slice(0,3).map((r:any)=> <div key={r.id} className="p-3 border rounded-xl bg-white"><div className="font-semibold text-sm text-navy">{r.id} • {r.product}</div><div className="text-xs text-muted">{r.customer} • Qty {r.qty} • {r.reason} • {formatCurrency(r.amount)}</div><div className="mt-2 flex gap-1"><Button size="sm" variant="outline" className="flex-1 h-7 text-xs" onClick={()=> store.update('returns','id',r.id,{status:'rejected'})}>Reject</Button><Button size="sm" className="flex-1 h-7 text-xs" onClick={()=> { store.update('returns','id',r.id,{status:'approved'}); store.pushToast({title:'Return approved', desc:`${r.id} • restock ${r.restock||'quarantine'}`, variant:'success'})}}>Approve</Button></div></div>)}
          </div></Card>
        </div>
      )}

      <Modal open={showPO} onClose={()=> setShowPO(false)} title="New PO — supermarket reorder" footer={<><Button variant="outline" onClick={()=> setShowPO(false)}>Cancel</Button><Button onClick={()=> { if(!poForm.supplier || !poForm.amount) return store.pushToast({title:'Missing fields', variant:'warn'}); store.add('purchases',{id:`PO-${Date.now().toString().slice(-4)}`, supplier: poForm.supplier, amount: Number(poForm.amount), status:'pending_approval', branch: poForm.branch, date: new Date().toISOString().slice(0,10)}); setShowPO(false); store.pushToast({title:'PO created', desc: poForm.supplier, variant:'success'})}}>Create PO</Button></>}>
        <div className="space-y-3"><div><Label>Supplier</Label><Select value={poForm.supplier} onChange={e=> setPoForm({...poForm, supplier:e.target.value})}><option>Nestlé Nigeria</option><option>Dangote Foods</option><option>Coca-Cola Hellenic</option><option>Arla Foods</option></Select></div><div><Label>Amount (₦)</Label><Input value={poForm.amount} onChange={e=> setPoForm({...poForm, amount:e.target.value})} placeholder="420000" /></div><div><Label>Branch</Label><Input value={poForm.branch} onChange={e=> setPoForm({...poForm, branch:e.target.value})} /></div><div className="text-xs bg-soft border rounded-xl p-3">Auto-suggest from low-stock velocity (14d) • Split by aisle for GRN</div></div>
      </Modal>

      <Modal open={showPromo} onClose={()=> setShowPromo(false)} title="New promotion / bundle / price list" footer={<><Button variant="outline" onClick={()=> setShowPromo(false)}>Cancel</Button><Button onClick={()=> { store.add('purchases',{id:`PROMO-${Date.now().toString().slice(-4)}`, supplier: promoForm.name, amount: Number(promoForm.discount)*1000, status:'pending_approval', branch, date: promoForm.from}); setShowPromo(false); store.pushToast({title:'Promo drafted', desc: promoForm.name, variant:'success'})}}>Create promo</Button></>}>
        <div className="space-y-3"><div><Label>Promo name</Label><Input value={promoForm.name} onChange={e=> setPromoForm({...promoForm, name:e.target.value})} /></div><div className="grid grid-cols-3 gap-2"><div><Label>Type</Label><Select value={promoForm.type} onChange={e=> setPromoForm({...promoForm, type:e.target.value})}><option value="bundle">Bundle</option><option value="discount">% off</option><option value="markdown">Markdown</option><option value="loyalty">Loyalty x2</option></Select></div><div><Label>Discount %</Label><Input value={promoForm.discount} onChange={e=> setPromoForm({...promoForm, discount:e.target.value})} /></div><div><Label>Channel</Label><Select><option>POS & SCO</option><option>POS only</option><option>Loyalty only</option></Select></div></div><div className="grid grid-cols-2 gap-3"><div><Label>From</Label><Input type="date" value={promoForm.from} onChange={e=> setPromoForm({...promoForm, from:e.target.value})} /></div><div><Label>To</Label><Input type="date" value={promoForm.to} onChange={e=> setPromoForm({...promoForm, to:e.target.value})} /></div></div><div className="text-xs bg-amber-50 border border-amber-200 rounded-xl p-3">Approval: promos &gt;15% need owner • Price lists: Retail / Wholesale / Staff • SCO needs tested barcode</div></div>
      </Modal>

      <Modal open={showCount} onClose={()=> setShowCount(false)} title="Schedule stock count — aisle" footer={<><Button variant="outline" onClick={()=> setShowCount(false)}>Cancel</Button><Button onClick={()=> { store.audit('stock.count.create', countForm.aisle, branch); setShowCount(false); store.pushToast({title:'Count scheduled', desc: countForm.aisle, variant:'success'})}}>Schedule</Button></>}>
        <div className="space-y-3"><div><Label>Aisle / Zone</Label><Select value={countForm.aisle} onChange={e=> setCountForm({...countForm, aisle:e.target.value})}><option>Aisle 02 — Dairy</option><option>Aisle 01 — Fresh Produce</option><option>Aisle 03 — Groceries</option><option>Frozen A</option><option>Household</option></Select></div><div><Label>Scope</Label><Select value={countForm.scope} onChange={e=> setCountForm({...countForm, scope:e.target.value})}><option>Full aisle</option><option>Spot check (20 SKUs)</option><option>High-value only</option></Select></div><div className="text-xs bg-soft border rounded-xl p-3">Assigns handheld • Maker-checker: counter ≠ approver • Variance &gt;₦5k → owner approve • Ledger entry on approve</div></div>
      </Modal>

      <Modal open={showTransfer} onClose={()=> setShowTransfer(false)} title="Inter-store transfer" footer={<><Button variant="outline" onClick={()=> setShowTransfer(false)}>Cancel</Button><Button onClick={()=> { store.add('transfers',{id:`ST-${Date.now().toString().slice(-4)}`, from:'Ikeja Mall', to:'Lekki Phase 1', items: 12, status:'pending_approval', eta:'2h', created: new Date().toLocaleString(), by:'You (Mgr)'}); setShowTransfer(false); store.pushToast({title:'Transfer requested', variant:'success'})}}>Request transfer</Button></>}>
        <div className="space-y-3"><div><Label>From → To</Label><Input defaultValue="Ikeja Mall → Lekki Phase 1 (van)" /></div><div><Label>SKUs (CSV or scan)</Label><Input placeholder="PR-1001 x12, PR-1003 x6, ..." /></div><div className="text-xs bg-soft border rounded-xl p-3">Reservation on create • Waybill custody • Destination count • Discrepancy workflow</div></div>
      </Modal>
    </DashboardShell>
  )
}
