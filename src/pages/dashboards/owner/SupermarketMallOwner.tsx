import { Link } from 'react-router-dom'
import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../../components/ui'
import { Modal, Tabs } from '../../../components/ui-extended'
import { useStore } from '../../../lib/store'
import { DashboardShell } from '../_shared'
import { useRole } from '../../../context/RoleContext'
import {
  Building2, TrendingUp, ArrowUpRight, ArrowDownRight, Users, Boxes, Wallet, AlertTriangle,
  ChevronDown, ChevronUp, Banknote, Smartphone, Landmark,
  CheckCircle2, ShieldCheck, Plus, Search, Store, Tag, Gift, Timer, Receipt, Eye,
  BarChart3, Settings, CreditCard, Snowflake, Trash, Edit2, Sparkles
} from 'lucide-react'
import { formatCurrency } from '../../../lib/utils'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts'

const deptMix = [
  { name: 'Groceries', value: 32, fill: '#10243A' },
  { name: 'Beverages', value: 17, fill: '#0F9D8A' },
  { name: 'Dairy/Frozen', value: 16, fill: '#3B82F6' },
  { name: 'Household', value: 14, fill: '#F59E0B' },
  { name: 'Fresh Produce', value: 10, fill: '#10B981' },
  { name: 'Bakery Corner', value: 7, fill: '#F97316' },
  { name: 'Confectionery', value: 4, fill: '#8B5CF6' },
]

const trend30 = [
  { d: 'W1', sales: 3850000, margin: 680000 }, { d: 'W2', sales: 4120000, margin: 740000 },
  { d: 'W3', sales: 3980000, margin: 710000 }, { d: 'W4', sales: 4650000, margin: 842000 },
]

const promoROI = [
  { name: 'Weekend Bundle (Coke 12)', cost: 42000, uplift: 182000, roi: '333%' },
  { name: 'Peak Milk Markdown', cost: 18000, uplift: 42000, roi: '133%' },
  { name: 'Loyalty x2 Fresh', cost: 25000, uplift: 64000, roi: '156%' },
]

export default function SupermarketMallOwner() {
  const { role } = useRole()
  const store = useStore()
  const branches = store.data.branches || []
  const products = store.data.products || []
  const purchases = store.data.purchases || []
  const pendingHigh = purchases.filter((p:any)=> p.status==='pending_approval' && p.amount > 300000)
  const allPending = purchases.filter((p:any)=> p.status==='pending_approval')
  const employees = store.data.employees || []
  const suppliers = store.data.suppliers || []
  const batches = store.data.batches || []
  const receivables = store.data.receivables || []
  const payrollRuns = store.data.payrollRuns || []

  const [tab, setTab] = useState(0)
  const [branchFilter, setBranchFilter] = useState<string>('All')
  const [showBranch, setShowBranch] = useState(false)
  const [showManagerInvite, setShowManagerInvite] = useState(false)
  const [showPayout, setShowPayout] = useState(false)
  const [branchForm, setBranchForm] = useState({ name: '', code: '', manager: '', address: '' })
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', branch: branches[0]?.name || 'Ikeja Mall', role: 'Manager' })

  const consolidatedSales = branches.reduce((s:any,b:any)=> s + (b.salesToday||0), 0)
  const consolidatedInventory = 8475000 + branches.length * 120000 // mock calc for display
  const consolidatedMargin = 18.2
  const expiryExposure = 186000 + batches.filter((b:any)=> b.status==='critical').length * 12000

  const filteredBranches = useMemo(()=> branchFilter==='All' ? branches : branches.filter((b:any)=> b.name===branchFilter), [branches, branchFilter])

  const branchScope = 'All supermarkets & mall outlets' // owner is cross-branch

  const createBranch = () => {
    if(!branchForm.name || !branchForm.code) return store.pushToast({title:'Missing fields', desc:'Name and code required', variant:'warn'})
    store.add('branches', { id: `BR-${Math.floor(Math.random()*900)+100}`, name: branchForm.name, code: branchForm.code.toUpperCase(), manager: branchForm.manager||'TBD', staff: 0, tills:1, warehouse:`WH-${branchForm.code.toUpperCase()}`, address: branchForm.address, status:'active', salesToday: 0 })
    setBranchForm({name:'',code:'',manager:'',address:''}); setShowBranch(false)
  }

  const [posExpanded, setPosExpanded] = useState(true)
  const cashCollections = {
    totalCash: 1845000,
    vault: 4210000,
    byStore: [
      { store: 'Ikeja Mall', cash: 582500, vault: 1450000, variance: 0 },
      { store: 'Lekki Phase 1', cash: 642000, vault: 1380000, variance: -500 },
      { store: 'Yaba Outlet', cash: 485000, vault: 1120000, variance: 0 },
      { store: 'Ikeja Annex', cash: 135500, vault: 260000, variance: 0 },
    ],
  }
  const posCollections = [
    { provider: 'Moniepoint', icon: Smartphone, amount: 845000, txns: 210, fees: 8450, settlement: '3/4 settled', status: 'settled', color: 'bg-blue-600' },
    { provider: 'Ecas POS', icon: CreditCard, amount: 512000, txns: 132, fees: 5120, settlement: 'Pending • 18:00', status: 'pending', color: 'bg-emerald-600' },
    { provider: 'Flutterwave POS', icon: Landmark, amount: 342000, txns: 88, fees: 3420, settlement: 'Settled 13:30', status: 'settled', color: 'bg-orange-500' },
    { provider: 'Paystack POS', icon: CreditCard, amount: 298000, txns: 76, fees: 2980, settlement: 'Settled 16:10', status: 'settled', color: 'bg-indigo-600' },
    { provider: 'ErrandPay POS', icon: Banknote, amount: 267000, txns: 62, fees: 2670, settlement: 'Pending • 19:00', status: 'pending', color: 'bg-teal-600' },
  ]
  const totalPos = posCollections.reduce((s,p)=> s+p.amount, 0)

  const approvePO = (p:any) => { store.update('purchases','id',p.id,{status:'ordered'}); store.audit('owner.purchase.approve', p.id, p.branch); store.pushToast({title:'Approved (Owner)', desc:`${p.id} • ${formatCurrency(p.amount)}`, variant:'success'}) }
  const rejectPO = (p:any) => { store.update('purchases','id',p.id,{status:'rejected'}); store.audit('owner.purchase.reject', p.id, p.branch) }

  return (
    <DashboardShell role="Owner — Supermarket & Mall" branch={branchScope} title="Supermarket & Mall — Owner Consolidated" subtitle="Multi-branch P&L, inventory valuation, waste & shrink, supplier leverage, promo ROI and manager performance. One tenant, one ledger — branch-scoped, period-locked. All approvals above manager threshold escalate here.">
      {/* Consolidated KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
        <Card className="p-4 border-l-4 border-l-navy xl:col-span-2"><div className="text-[11px] font-bold uppercase tracking-wide text-muted">Consolidated sales • today</div><div className="text-xl font-black text-navy mt-1">{formatCurrency(consolidatedSales || 1247500)} <span className="text-sm font-normal text-teal">+12.4%</span></div><div className="text-xs text-muted">{branches.length} stores • avg basket ₦3,647</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Gross margin</div><div className="text-lg font-black text-navy mt-1">{consolidatedMargin}%</div><div className="text-xs text-muted">₦892k today • target 19%</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Inventory value</div><div className="text-lg font-black text-navy mt-1">{formatCurrency(consolidatedInventory)}</div><div className="text-xs text-muted">1,248 SKUs • 12 low • FEFO</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Shrink / waste</div><div className="text-lg font-black text-danger mt-1">1.2% / 0.7%</div><div className="text-xs text-muted">7d • ₦18.4k / ₦12.1k</div></Card>
        <Card className="p-4 border-l-4 border-l-amber"><div className="text-[11px] font-bold uppercase text-muted">Expiry exposure ≤7d</div><div className="text-lg font-black text-amber mt-1">{formatCurrency(expiryExposure)}</div><div className="text-xs text-muted">{batches.filter((b:any)=> b.status==='critical').length} critical • cooler</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Cash position</div><div className="text-lg font-black text-navy mt-1">₦4.21M</div><div className="text-xs text-muted">Vault + {branches.length*2} tills</div></Card>
        <Card className="p-4"><div className="text-[11px] font-bold uppercase text-muted">Receiv. / Payables</div><div className="text-lg font-black text-navy mt-1">{formatCurrency(receivables.reduce((s:any,r:any)=> s+(r.balance||0),0))} <span className="text-xs font-normal text-danger">/ ₦1.98M</span></div><div className="text-xs text-muted">42 overdue • 2 suppliers overdue</div></Card>
      </div>

      {/* Cash & POS Collection — requested (Owner consolidated across branches) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="overflow-hidden border-l-4 border-l-emerald-500">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center"><Wallet size={16}/></div>
              <CardTitle>Cash Collection</CardTitle>
              <Badge variant="success">Consolidated</Badge>
            </div>
            <span className="text-xs text-muted">All stores → vault</span>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-end justify-between">
              <div><div className="text-[11px] font-bold uppercase tracking-wide text-muted">Total cash today</div><div className="text-2xl font-black text-navy">{formatCurrency(cashCollections.totalCash)}</div><div className="text-xs text-muted">{branches.length} stores • 8 tills</div></div>
              <div className="text-right"><div className="text-xs text-muted">Consolidated vault</div><div className="font-black text-navy">{formatCurrency(cashCollections.vault)}</div><div className="text-xs text-teal">CIT pickup 16:30</div></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {cashCollections.byStore.map((s:any)=> (
                <div key={s.store} className="p-2.5 rounded-xl border bg-white flex justify-between items-center">
                  <div><div className="text-xs font-semibold text-navy">{s.store}</div><div className="text-xs text-muted">Cash {formatCurrency(s.cash)} {s.variance!==0 && <span className="text-danger">• var {formatCurrency(s.variance)}</span>}</div></div>
                  <Badge variant={s.variance===0?'success':'warn'}>{s.variance===0?'Balanced':'Review'}</Badge>
                </div>
              ))}
            </div>
            <div className="text-xs bg-soft border rounded-xl px-3 py-2 text-muted">Owner view: sum across branches • Till → safe → vault → CIT • Variance &gt;₦1k locks till • Daily cash-up by 20:00.</div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-l-4 border-l-navy">
          <CardHeader className="pb-2 cursor-pointer select-none" onClick={()=> setPosExpanded(v=>!v)}>
            <div className="flex items-center gap-2 flex-1">
              <div className="w-8 h-8 rounded-xl bg-navy text-white flex items-center justify-center"><Landmark size={16}/></div>
              <CardTitle>POS Collections</CardTitle>
              <Badge variant="info">5 providers</Badge>
              <Badge variant="muted">{formatCurrency(totalPos)}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted hidden sm:inline">{posExpanded ? 'Hide' : 'Show'} breakdown</span>
              <div className="w-7 h-7 rounded-full bg-soft border flex items-center justify-center">{posExpanded ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}</div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-navy text-white rounded-xl">
              <div><div className="text-xs opacity-70">Total POS today (consol.)</div><div className="text-xl font-black">{formatCurrency(totalPos)}</div><div className="text-xs opacity-60">{posCollections.reduce((s:any,p:any)=> s+p.txns,0)} txns • fees {formatCurrency(posCollections.reduce((s:any,p:any)=> s+p.fees,0))}</div></div>
              <div className="text-right"><div className="text-xs opacity-70">Per provider avg</div><div className="font-bold">{formatCurrency(Math.round(totalPos/5))}</div><div className="text-xs opacity-60">3 settled • 2 pending</div></div>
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
                <div className="text-xs bg-soft border rounded-xl p-2 text-muted">Each POS provider reconciled separately: Moniepoint / Ecas / Flutterwave / Paystack / ErrandPay • Consolidated below for owner • Auto-matched in Finance → Bank.</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2 bg-white border rounded-2xl p-3">
        <Button size="sm" onClick={()=> setShowBranch(true)}><Plus size={14} className="mr-1"/> New store / outlet</Button>
        <Button size="sm" variant="outline" onClick={()=> setShowManagerInvite(true)}><Users size={14} className="mr-1"/> Invite manager</Button>
        <Button size="sm" variant="outline" onClick={()=> setShowPayout(true)}><Wallet size={14} className="mr-1"/> Payout / payroll approve</Button>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted">Scope</span>
          <select value={branchFilter} onChange={e=> setBranchFilter(e.target.value)} className="px-3 py-2 bg-soft border rounded-xl text-sm font-medium">
            <option>All</option>
            {branches.map((b:any)=> <option key={b.id}>{b.name}</option>)}
          </select>
          <Link to="/app/branches"><Button size="sm" variant="outline"><Building2 size={14} className="mr-1"/> Branches</Button></Link>
        </div>
      </div>

      <Tabs tabs={['Consolidated P&L', 'Branches & Managers', 'Inventory & Waste', 'Suppliers & Buying', 'People & Risk']} active={tab} onChange={setTab} />

      {tab===0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 xl:col-span-8"><CardHeader><CardTitle>Sales & margin — last 4 weeks (all supermarkets)</CardTitle><Badge variant="success">Consolidated</Badge></CardHeader>
              <CardContent><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend30}>
                  <defs><linearGradient id="sO1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10243A" stopOpacity={0.14}/><stop offset="95%" stopColor="#10243A" stopOpacity={0}/></linearGradient><linearGradient id="mO1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.2}/><stop offset="95%" stopColor="#0F9D8A" stopOpacity={0}/></linearGradient></defs>
                  <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/>
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=> `₦${(v/1000000).toFixed(1)}M`}/>
                  <Tooltip formatter={(v:any)=> formatCurrency(v as number)}/>
                  <Area dataKey="sales" stroke="#10243A" strokeWidth={2.5} fill="url(#sO1)"/><Area dataKey="margin" stroke="#0F9D8A" strokeWidth={2.5} fill="url(#mO1)"/>
                </AreaChart>
              </ResponsiveContainer></div>
                <div className="mt-3 flex gap-6 text-xs"><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-navy"/> Gross sales</span><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-teal"/> Margin</span><Link to="/app/analytics" className="ml-auto text-teal font-semibold">Drill to transactions →</Link></div>
              </CardContent>
            </Card>
            <Card className="col-span-12 xl:col-span-4"><CardHeader><CardTitle>Category mix (all stores)</CardTitle><Badge variant="info">Turn • GMROI</Badge></CardHeader><CardContent>
              <div className="h-[200px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={deptMix} dataKey="value" cx="50%" cy="50%" innerRadius={54} outerRadius={80} paddingAngle={2}>{deptMix.map((e,idx)=> <Cell key={idx} fill={e.fill}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div>
              <div className="mt-2 space-y-1">{deptMix.slice(0,4).map(e=> <div key={e.name} className="flex justify-between text-xs"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background:e.fill}}/>{e.name}</span><span className="font-bold">{e.value}%</span></div>)}</div>
            </CardContent></Card>
          </div>

          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Branch P&L leaderboard (today)</CardTitle><Badge variant="success">Consolidated view</Badge></CardHeader><CardContent>
              <div className="overflow-auto"><table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">Store</th><th className="px-4 py-2 text-right">Sales</th><th className="px-4 py-2 text-right">Margin</th><th className="px-4 py-2 text-right">Basket</th><th className="px-4 py-2 text-right">Shrink</th><th className="px-4 py-2 text-center">Status</th></tr></thead>
                <tbody className="divide-y">
                  {filteredBranches.map((b:any)=> (
                    <tr key={b.id} className="hover:bg-soft/40"><td className="px-4 py-3"><div className="font-bold text-navy">{b.name} <span className="text-xs text-muted font-mono">• {b.code}</span></div><div className="text-xs text-muted">{b.manager} • {b.tills} tills • {b.staff} staff</div></td><td className="px-4 py-3 text-right font-black">{formatCurrency(b.salesToday||0)}</td><td className="px-4 py-3 text-right font-medium">{(16+Math.random()*4).toFixed(1)}%</td><td className="px-4 py-3 text-right">₦{(3000+Math.floor(Math.random()*1200)).toLocaleString()}</td><td className={`px-4 py-3 text-right font-bold ${Math.random()>0.6 ? 'text-amber' : 'text-teal'}`}>{(0.6+Math.random()*0.9).toFixed(1)}%</td><td className="px-4 py-3 text-center"><Badge variant={b.status==='active'?'success':'warn'}>{b.status}</Badge></td></tr>
                  ))}
                </tbody>
              </table></div>
              <div className="p-3 border-t bg-soft/30 text-xs text-muted flex justify-between"><span>Store P&L = sales − COGS (FIFO) − waste − shrink • Inter-store transfers at cost + handling</span><Link to="/app/analytics" className="text-teal font-semibold">Store comparison →</Link></div>
            </CardContent></Card>
            <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Owner approvals — escalation</CardTitle><Badge variant="danger">{allPending.length} total • {pendingHigh.length} high</Badge></CardHeader><CardContent className="space-y-3">
              {allPending.length===0 ? <div className="text-sm text-muted text-center py-8">No pending → ledger is clean ✓</div> :
                allPending.slice(0,5).map((p:any)=> (
                  <div key={p.id} className="p-3 rounded-xl border bg-amber-50 flex items-center justify-between">
                    <div><div className="text-sm font-bold text-navy">{p.id} • {p.supplier} • {formatCurrency(p.amount)} {p.amount>300000 && <Badge variant="danger" className="ml-1">Owner-only</Badge>}</div><div className="text-xs text-muted">{p.branch} • {p.status.replace('_',' ')} • needs owner sign-off {p.amount>500000? '>₦500k': '>₦300k'}</div></div>
                    <div className="flex gap-1"><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> rejectPO(p)}>Reject</Button><Button size="sm" className="h-7 text-xs" onClick={()=> approvePO(p)}>Approve</Button></div>
                  </div>
                ))
              }
              <div className="text-xs bg-white border rounded-xl p-3 text-muted">Thresholds: PO &gt;₦500k, discount &gt;20%, payroll &gt;₦500k, payout &gt;₦300k → owner. Maker ≠ approver • Emits <span className="mono">purchase.approve</span> audit.</div>
            </CardContent></Card>
          </div>
        </div>
      )}

      {tab===1 && (
        <div className="space-y-6">
          <Card className="p-0 overflow-hidden"><div className="p-5 flex items-center justify-between border-b bg-soft/30">
            <div><div className="font-black text-navy flex items-center gap-2"><Building2 size={16}/> Stores — portfolio</div><div className="text-xs text-muted mt-1">{branches.length} stores • {formatCurrency(consolidatedSales||1247500)} today • Avg margin {consolidatedMargin}% • Owner sees all • Manager sees own only (RLS)</div></div>
            <div className="flex gap-2"><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Export', desc:'Stores • XLS • tenant-scoped', variant:'info'})}>Export</Button><Button size="sm" onClick={()=> setShowBranch(true)}><Plus size={14} className="mr-1"/> New store</Button></div>
          </div>
            <div className="overflow-auto"><table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Store / Hierarchy</th><th className="px-4 py-3 text-left">Manager • Staff</th><th className="px-4 py-3 text-center">Tills / WH</th><th className="px-4 py-3 text-right">Today • MTD</th><th className="px-4 py-3 text-center">Health</th><th className="px-4 py-3"></th></tr></thead>
              <tbody className="divide-y">
                {branches.map((b:any)=> (
                  <tr key={b.id} className="hover:bg-soft/40"><td className="px-4 py-3"><div className="font-bold text-navy">{b.name} <span className="text-muted font-mono text-xs">• {b.code}</span></div><div className="text-xs text-muted">{b.address} • WH {b.warehouse} • Tenant → Brand → Branch → WH → Till</div></td>
                    <td className="px-4 py-3"><div className="font-medium text-sm text-navy">{b.manager}</div><div className="text-xs text-muted">{b.staff} staff • {employees.filter((e:any)=> e.branch===b.name).length} rostered today</div></td>
                    <td className="px-4 py-3 text-center text-xs"><div>{b.tills} tills</div><div className="text-muted">{b.warehouse}</div></td>
                    <td className="px-4 py-3 text-right"><div className="font-black">{formatCurrency(b.salesToday||0)}</div><div className="text-xs text-muted">{formatCurrency((b.salesToday||0)*22)} MTD • {(Math.random()>0.5? '+':'-')+(Math.random()*8).toFixed(1)}%</div></td>
                    <td className="px-4 py-3 text-center"><Badge variant={b.status==='active'?'success':'warn'}>{b.status}</Badge></td>
                    <td className="px-4 py-3 text-right"><div className="flex gap-1 justify-end"><Link to={`/app/branches`}><Button variant="ghost" size="sm" className="h-7 text-xs"><Eye size={12} className="mr-1"/> View</Button></Link></div></td>
                  </tr>
                ))}
              </tbody>
            </table></div>
            <div className="p-3 border-t bg-soft/20 text-xs text-muted">Store create → warehouse + tills + price list provisioned • Plan limits check (Growth 5 stores, Scale 15) • IDOR tests on every save</div>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Users size={16}/> Managers performance</div><div className="mt-3 space-y-2">{branches.slice(0,3).map((b:any)=> (
              <div key={b.id} className="p-3 border rounded-xl flex justify-between bg-white"><div><div className="font-semibold text-sm text-navy">{b.manager} • {b.name}</div><div className="text-xs text-muted">Sales today {formatCurrency(b.salesToday||0)} • shrink {(0.7+Math.random()).toFixed(1)}% • attendance 96%</div></div><Badge variant="success">Top</Badge></div>
            ))}<Link to="/app/hr"><Button variant="outline" size="sm" className="w-full mt-3">Manage staff access →</Button></Link></div></Card>
            <Card className="p-5 bg-navy text-white"><div className="font-bold flex items-center gap-2"><Sparkles size={16}/> Expansion insight</div><div className="mt-3 text-sm opacity-90">Lekki Phase 1 basket up 12.4% • OOS 2 SKUs only • Consider 4th till for peak. Yaba shrinkage 1.8% — review night shift + CCTV.</div><div className="mt-3 flex gap-2"><Button size="sm" className="bg-white text-navy hover:bg-soft">Feasibility report</Button><Button size="sm" variant="outline" className="bg-transparent border-white/20 text-white">New location</Button></div></Card>
          </div>
        </div>
      )}

      {tab===2 && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-5 border-l-4 border-l-navy"><div className="text-xs font-bold uppercase text-muted">Inventory valuation (consolidated)</div><div className="text-2xl font-black text-navy mt-1">{formatCurrency(consolidatedInventory)}</div><div className="text-xs text-muted">FIFO • {products.length} SKUs • turn 4.2x</div></Card>
            <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Shrinkage 7d</div><div className="text-2xl font-black text-amber mt-1">1.2%</div><div className="text-xs text-muted">Waste 0.7% • theft 0.3% • admin 0.2% • ₦18.4k</div></Card>
            <Card className="p-5 border-l-4 border-l-danger"><div className="text-xs font-bold uppercase text-muted">Expiry exposure ≤7d</div><div className="text-2xl font-black text-danger mt-1">{formatCurrency(expiryExposure)}</div><div className="text-xs text-muted">{batches.length} batches • quarantine-ready • FEFO auto</div></Card>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Waste log — consolidated</CardTitle><Badge variant="danger">Owner view • all stores</Badge></CardHeader><CardContent className="space-y-2">
              {[
                { d:'2026-12-29', branch:'Ikeja Mall', item:'Dairy — Yoghurt 500ml', qty:12, reason:'Expired • cooler 3.2°C', cost:9600, by:'Tola A.' },
                { d:'2026-12-28', branch:'Lekki Phase 1', item:'Fresh — Tomato 2kg', qty:4, reason:'Shrink — handling', cost:3200, by:'Emeka O.' },
                { d:'2026-12-28', branch:'Yaba Outlet', item:'Bakery — Bread Loaf', qty:6, reason:'EOD markdown unsold', cost:2100, by:'Fatima K.' },
              ].map(w=> <div key={w.d+w.item} className="p-3 rounded-xl border flex justify-between bg-white"><div><div className="font-semibold text-sm text-navy">{w.item} • {w.qty} units</div><div className="text-xs text-muted">{w.branch} • {w.reason} • {w.d} • by {w.by}</div></div><div className="text-right"><div className="font-bold text-danger">-{formatCurrency(w.cost)}</div><div className="text-xs text-muted">logged • audit</div></div></div>)}
              <div className="p-3 bg-soft border rounded-xl text-xs text-muted">Owner sees waste by store • Drives reorder & markdown policy • EOD markdown approval threshold configurable per store/category.</div>
            </CardContent></Card>
            <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>OOS & overstock — action</CardTitle><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Replenishment', desc:'Auto PO run • 12 SKUs • 4 suppliers', variant:'success'})}>Run replenishment</Button></CardHeader><CardContent className="space-y-2">
              {[
                { sku:'PR-8821', name:'Peak Milk 400g', status:'OOS • Ikeja', action:'Reorder 20 • Arla' },
                { sku:'PR-2021', name:'Coke 1L bundle', status:'Overstock • Lekki', action:'Promo 7% → uplift 14%' },
                { sku:'PH-331', name:'Amoxicillin (pharma shelf)', status:'Low • Yaba 8 left', action:'Reorder 30 • Emzor' },
              ].map(i=> <div key={i.sku} className="flex items-center justify-between p-3 rounded-xl border bg-white"><div><div className="font-semibold text-sm text-navy">{i.name} <span className="text-xs text-muted mono">• {i.sku}</span></div><div className="text-xs text-muted">{i.status}</div></div><Badge variant={i.status.includes('OOS')?'danger': i.status.includes('Overstock')?'warn':'success'}>{i.action.includes('Promo')?'Promo':'Reorder'}</Badge></div>)}
              <Link to="/app/inventory"><Button variant="ghost" size="sm" className="w-full">Open inventory ledger →</Button></Link>
            </CardContent></Card>
          </div>
          <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Boxes size={16}/> Stock health by store</div><div className="mt-4 grid md:grid-cols-3 gap-4">{branches.slice(0,3).map((b:any)=> <div key={b.id} className="p-4 border rounded-xl bg-white"><div className="font-bold text-sm text-navy">{b.name}</div><div className="text-xs text-muted">Value {formatCurrency((consolidatedInventory/branches.length)|0)} • turn 4.1x</div><div className="mt-2 h-2 bg-soft rounded-full overflow-hidden"><div className="h-full bg-navy" style={{width:`${65+Math.floor(Math.random()*20)}%`}}/></div><div className="text-xs text-muted mt-1">Fill rate {(92+Math.random()*5).toFixed(1)}% • OOS {(1+Math.random()*2).toFixed(1)}%</div></div>)}</div></Card>
        </div>
      )}

      {tab===3 && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Payables</div><div className="text-2xl font-black text-danger mt-1">₦1.86M</div><div className="text-xs text-muted">4 suppliers • 2 overdue</div></Card>
            <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">OTIF avg</div><div className="text-2xl font-black text-navy mt-1">94.2%</div><div className="text-xs text-muted">Coca-Cola 97% • Nestlé 96%</div></Card>
            <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Promo spend MTD</div><div className="text-2xl font-black text-navy mt-1">₦85k</div><div className="text-xs text-muted">uplift ₦288k • ROI 239%</div></Card>
            <Card className="p-5 bg-teal text-white"><div className="text-xs opacity-80">Buying leverage</div><div className="text-lg font-black mt-1">Consolidated ₦6.2M</div><div className="text-xs opacity-80">Better terms with scale</div></Card>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <Card className="col-span-12 lg:col-span-6"><CardHeader><CardTitle>Top suppliers — by spend (all stores)</CardTitle><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:' RFQ', desc:'Broadcast to 4 suppliers • 2d', variant:'info'})}>New RFQ</Button></CardHeader><CardContent className="space-y-2">{suppliers.slice(0,4).map((s:any)=> <div key={s.id} className="flex items-center justify-between p-3 border rounded-xl bg-white"><div><div className="font-bold text-sm text-navy">{s.name} <span className="text-xs text-muted">• {s.id}</span></div><div className="text-xs text-muted">{s.branch} • on-time {s.onTime||'96%'} • ★ {s.rating||4.6}</div></div><div className="text-right"><div className="font-bold text-danger">{formatCurrency(s.payables||0)}</div><div className="text-xs text-muted">payable</div></div></div>)}</CardContent></Card>
            <Card className="col-span-12 lg:col-span-6"><CardHeader><CardTitle>Promo ROI — owner lens</CardTitle><Badge variant="success">All stores</Badge></CardHeader><CardContent>
              <div className="overflow-auto"><table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Promo</th><th className="px-3 py-2 text-right">Cost</th><th className="px-3 py-2 text-right">Uplift</th><th className="px-3 py-2 text-right">ROI</th><th className="px-3 py-2"></th></tr></thead>
                <tbody className="divide-y">{promoROI.map(p=> <tr key={p.name} className="hover:bg-soft/40"><td className="px-3 py-2 font-medium text-navy">{p.name}</td><td className="px-3 py-2 text-right">{formatCurrency(p.cost)}</td><td className="px-3 py-2 text-right font-bold text-teal">{formatCurrency(p.uplift)}</td><td className="px-3 py-2 text-right"><Badge variant="success">{p.roi}</Badge></td><td className="px-3 py-2 text-right"><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.pushToast({title:'Scaled', desc:p.name+' → all stores', variant:'success'})}>Scale</Button></td></tr>)}</tbody></table></div>
              <div className="text-xs text-muted bg-soft border rounded-xl p-3 mt-3">Owner decides: continue / scale / stop • Scale pushes promo to all price lists • Finance reconciles cost vs margin per store.</div>
            </CardContent></Card>
          </div>
        </div>
      )}

      {tab===4 && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-5"><div className="font-bold text-navy flex items-center gap-2"><Users size={16}/> Managers & staff — all stores</div><div className="mt-4 overflow-auto"><table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Employee</th><th className="px-3 py-2 text-left">Role → Branch</th><th className="px-3 py-2 text-left">Performance</th><th className="px-3 py-2 text-center">Payroll</th></tr></thead>
              <tbody className="divide-y">{employees.slice(0,6).map((e:any)=> <tr key={e.id} className="hover:bg-soft/40"><td className="px-3 py-2"><div className="font-semibold text-navy">{e.name}</div><div className="text-xs text-muted mono">{e.id}</div></td><td className="px-3 py-2 text-xs">{e.role} • {e.branch}</td><td className="px-3 py-2 text-xs"><span className="text-teal font-bold">96%</span> attendance • shrink 1.1%</td><td className="px-3 py-2 text-center"><Badge variant="success">On payroll</Badge></td></tr>)}</tbody></table></div><div className="mt-3 flex gap-2"><Link to="/app/hr"><Button variant="outline" size="sm">HR & payroll →</Button></Link><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Access review', desc:'Managers rotate quarterly • least privilege', variant:'info'})}>Access review</Button></div></Card>
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><ShieldCheck size={16}/> Risk & compliance</div><div className="mt-3 space-y-2">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl"><div className="font-bold text-sm text-amber">Overdue receivables ₦1.2M &gt;30d</div><div className="text-xs text-muted">Bulk Mart Ltd leads • holds new credit • 42 invoices • legal next</div></div>
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl"><div className="font-bold text-sm text-danger">Variance alert • Till 02 Lekki -₦500</div><div className="text-xs text-muted">Till reconciliation → owner view • Variance &gt;₦1k locks till</div></div>
              <div className="p-3 bg-soft border rounded-xl"><div className="font-bold text-sm text-navy">Audit</div><div className="text-xs text-muted">Till, branch, device, correlation ID on every request • IDOR/blocked export attempts logged</div></div>
              <Link to="/app/audit"><Button variant="outline" size="sm" className="w-full">Open audit →</Button></Link>
            </div></Card>
          </div>
          <Card className="p-5 bg-navy text-white"><div className="font-bold flex items-center gap-2"><Receipt size={16}/> Consolidated close</div><div className="mt-3 grid md:grid-cols-4 gap-4 text-sm"><div className="bg-white/10 rounded-xl p-3"><div className="text-xs opacity-70">Sales (consol.)</div><div className="font-black">{formatCurrency(consolidatedSales||1247500)}</div></div><div className="bg-white/10 rounded-xl p-3"><div className="text-xs opacity-70">Expenses</div><div className="font-black">₦320k</div></div><div className="bg-white/10 rounded-xl p-3"><div className="text-xs opacity-70">Waste + shrink</div><div className="font-black">₦30.5k</div></div><div className="bg-teal rounded-xl p-3"><div className="text-xs opacity-90">Est. operating profit</div><div className="font-black">{formatCurrency((consolidatedSales||1247500)*0.182 - 320000 - 30500)}</div></div></div><div className="text-xs opacity-60 mt-3">Period-locked • Posted immutable • Reversal via credit note • Owner + accountant dual approve.</div></Card>
        </div>
      )}

      <Modal open={showBranch} onClose={()=> setShowBranch(false)} title="New store — supermarket & mall (tenant-scoped)" footer={<><Button variant="outline" onClick={()=> setShowBranch(false)}>Cancel</Button><Button onClick={createBranch}>Create store</Button></>}>
        <div className="space-y-4"><div className="grid grid-cols-2 gap-3"><div><Label>Store name</Label><Input value={branchForm.name} onChange={e=> setBranchForm({...branchForm, name:e.target.value})} placeholder="Ikeja Annex (Mall)" /></div><div><Label>Code</Label><Input value={branchForm.code} onChange={e=> setBranchForm({...branchForm, code:e.target.value})} placeholder="IKX" /></div></div><div><Label>Manager</Label><Input value={branchForm.manager} onChange={e=> setBranchForm({...branchForm, manager:e.target.value})} placeholder="Tola Adeyemi" /></div><div><Label>Address</Label><Input value={branchForm.address} onChange={e=> setBranchForm({...branchForm, address:e.target.value})} placeholder="Allen Ave, Ikeja • Anchor tenant Shoprite wing" /></div><div className="text-xs bg-soft border rounded-xl p-3">Provisions: warehouse + 2-4 tills + aisle planogram + cooler/Freezer • Plan limits Growth 5 → Scale 15 stores • Composite FK tenant_id+code unique.</div></div>
      </Modal>

      <Modal open={showManagerInvite} onClose={()=> setShowManagerInvite(false)} title="Invite manager — least privilege" footer={<><Button variant="outline" onClick={()=> setShowManagerInvite(false)}>Cancel</Button><Button onClick={()=> { store.add('employees',{id:`E-${Date.now().toString().slice(-4)}`, name: inviteForm.name||'New Manager', role:'Manager', branch: inviteForm.branch, email: inviteForm.email, status:'active', avatar:'NM'}); store.pushToast({title:'Invite sent', desc: inviteForm.email+' → '+inviteForm.branch, variant:'success'}); setShowManagerInvite(false)}}>Send invite</Button></>}>
        <div className="space-y-3"><div><Label>Full name</Label><Input value={inviteForm.name} onChange={e=> setInviteForm({...inviteForm, name:e.target.value})} placeholder="Kemi Alao" /></div><div><Label>Email</Label><Input value={inviteForm.email} onChange={e=> setInviteForm({...inviteForm, email:e.target.value})} placeholder="kemi@bulkmart.ng" /></div><div className="grid grid-cols-2 gap-3"><div><Label>Store</Label><Select value={inviteForm.branch} onChange={e=> setInviteForm({...inviteForm, branch:e.target.value})}>{branches.map((b:any)=> <option key={b.id}>{b.name}</option>)}</Select></div><div><Label>Role</Label><Select value={inviteForm.role} onChange={e=> setInviteForm({...inviteForm, role:e.target.value})}><option>Manager</option><option>Inventory Mgr</option><option>Cashier</option></Select></div></div><div className="text-xs bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-800">Scope = one branch • Owner can elevate • All permission checks server-side • MFA enforced.</div></div>
      </Modal>

      <Modal open={showPayout} onClose={()=> setShowPayout(false)} title="Payroll / payout — owner approval" footer={<><Button variant="outline" onClick={()=> setShowPayout(false)}>Cancel</Button><Button onClick={()=> { store.audit('payroll.approve','Owner sign-off • Dec 2026 • ₦1.42M'); setShowPayout(false); store.pushToast({title:'Payroll approved', desc:'Dec 2026 • bank file generated', variant:'success'})}}>Approve & pay</Button></>}>
        <div className="space-y-3"><div className="p-3 bg-soft border rounded-xl text-sm"><div className="font-bold text-navy">Payroll Dec 2026 • All stores</div><div className="text-xs text-muted">42 staff • Gross ₦1.92M • Deductions ₦420k • Net ₦1.42M • Tellers + floor</div></div><div className="overflow-auto"><table className="w-full text-xs"><thead className="bg-soft text-muted uppercase tracking-wide"><tr><th className="px-2 py-2 text-left">Run</th><th className="px-2 py-2 text-right">Net</th><th className="px-2 py-2 text-center">Status</th></tr></thead><tbody className="divide-y">{payrollRuns.slice(0,3).map((p:any)=> <tr key={p.id}><td className="px-2 py-2 mono font-bold">{p.id} • {p.period}</td><td className="px-2 py-2 text-right">{formatCurrency(p.net)}</td><td className="px-2 py-2 text-center"><Badge variant={p.status==='paid'?'success':'warn'}>{p.status}</Badge></td></tr>)}</tbody></table></div><div className="text-xs bg-navy text-white rounded-xl p-3">Dual control: HR prepares → Accountant posts → Owner approves. Self-approve blocked &gt;₦500k • Bank file watermarked • Audit-logged.</div></div>
      </Modal>
    </DashboardShell>
  )
}
