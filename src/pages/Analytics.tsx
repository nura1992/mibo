import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Stat, Tabs } from '../components/ui-extended'
import { salesTrend, branchPerformance } from '../data/mock'
import { analyticsSalesByCashier } from '../data/mock-extended'
import { formatCurrency } from '../lib/utils'
import { TrendingUp, Boxes, Wallet, AlertTriangle, Calendar, Download, BellRing } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

export default function Analytics() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const pie = [{name:'Retail',value:52},{name:'Wholesale',value:28},{name:'Pharmacy',value:12},{name:'Bakery',value:8}]
  const colors=['#10243A','#0F9D8A','#D99024','#667085']
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Analytics & Business Intelligence</h1>
          <p className="text-sm text-muted">KPI definitions • Sales/cash truth • Stock turn • Expiry exposure • Debt ageing • Branch comparison • Tenant/branch/role scoped</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Calendar size={14} className="mr-1.5"/> Date: Today</Button>
          <Button><Download size={14} className="mr-1.5"/> Export</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Gross sales" value="₦1,247,500" sub="342 txns • 18.9% margin" icon={<TrendingUp size={12}/>} trend="vs yesterday +12.4%" />
        <Stat label="Net cash received" value="₦1,132,000" sub="vs gross sales ₦1,247,500" icon={<Wallet size={12}/>} />
        <Stat label="Stock turn (30d)" value="3.2×" sub="Days sales outstanding 9d" icon={<Boxes size={12}/>} />
        <Stat label="Expiry exposure" value="₦186,000" sub="8 batches • 7 days" icon={<AlertTriangle size={12}/>} />
      </div>

      <div className="grid lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-8 p-5">
          <div className="font-bold text-navy flex justify-between"><span>Sales trend — Last 7 days</span><Badge variant="info">Tax inclusive • ₦</Badge></div>
          <div className="h-[260px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrend}><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10243A" stopOpacity={0.15}/><stop offset="95%" stopColor="#10243A" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:11, fill:'#667085'}} tickFormatter={v=>`${(v/1000)}k`}/><Tooltip contentStyle={{borderRadius:12}} formatter={(v:any)=>formatCurrency(v as number)}/><Area type="monotone" dataKey="sales" stroke="#10243A" strokeWidth={2} fill="url(#g2)"/><Area type="monotone" dataKey="margin" stroke="#0F9D8A" strokeWidth={2} fillOpacity={0.15} fill="#0F9D8A"/></AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="text-xs text-muted mt-2">KPI formula: Gross sales = SUM(posted invoice lines incl. tax, excl. voided) — refunds via credit note not netted silently.</div>
        </Card>
        <Card className="lg:col-span-4 p-5">
          <div className="font-bold text-navy">Sales by channel</div>
          <div className="h-[220px] mt-2">
            <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={pie} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={80} label>{pie.map((_,i)=><Cell key={i} fill={colors[i%colors.length]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 justify-center text-xs">{pie.map((p,i)=><span key={p.name} className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full" style={{background:colors[i]}}/>{p.name} {p.value}%</span>)}</div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <div className="p-4 border-b font-bold text-navy">Sales by cashier</div>
          <div className="overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Cashier</th><th className="px-4 py-3 text-right">Sales</th><th className="px-4 py-3 text-right">Txns</th><th className="px-4 py-3 text-right">Avg</th><th className="px-4 py-3 text-center">Refunds</th></tr></thead><tbody className="divide-y">{analyticsSalesByCashier.map((c:any)=><tr key={c.cashier} className="hover:bg-soft/40"><td className="px-4 py-3 font-medium text-navy">{c.cashier}</td><td className="px-4 py-3 text-right font-bold">{formatCurrency(c.sales)}</td><td className="px-4 py-3 text-right">{c.txns}</td><td className="px-4 py-3 text-right">{formatCurrency(c.avg)}</td><td className="px-4 py-3 text-center"><Badge variant={c.refunds? 'warn':'success'}>{c.refunds}</Badge></td></tr>)}</tbody></table>
          </div>
        </Card>
        <Card className="p-5">
          <div className="font-bold text-navy">Branch comparison — Today</div>
          <div className="h-[200px] mt-3">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={branchPerformance}><XAxis dataKey="branch" tick={{fontSize:10}} interval={0} angle={-10} height={40}/><YAxis hide/><Tooltip formatter={(v:any)=>formatCurrency(v as number)}/><Bar dataKey="sales" fill="#10243A" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer>
          </div>
          <Button variant="outline" className="w-full mt-3">View branch P&L →</Button>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Top products — by margin</div>
          <div className="mt-3 space-y-2 text-sm"><div className="flex justify-between"><span>Butter Bread</span><span className="font-bold text-teal">₦38.2k margin</span></div><div className="flex justify-between"><span>Coca-Cola 50cl</span><span className="font-bold">₦14.4k</span></div><div className="flex justify-between"><span>Indomie x40</span><span className="font-bold">₦54.6k</span></div></div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Debt ageing</div>
          <div className="mt-3 space-y-1.5 text-sm"><div className="flex justify-between"><span>Current</span><span className="font-bold">₦1.82M</span></div><div className="flex justify-between"><span>1-30d</span><span className="font-bold">₦400k</span></div><div className="flex justify-between"><span>31-60d</span><span className="font-bold text-amber">₦620k</span></div><div className="flex justify-between"><span>60d+</span><span className="font-bold text-danger">₦580k</span></div></div>
          <div className="mt-3 w-full h-2 bg-soft rounded-full overflow-hidden flex"><div className="h-full bg-teal" style={{width:'53%'}}/><div className="h-full bg-amber" style={{width:'29%'}}/><div className="h-full bg-danger" style={{width:'18%'}}/></div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-1"><BellRing size={12}/> Scheduled reports</div>
          <div className="mt-3 text-sm space-y-2"><div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Daily sales — 8am</span><Badge variant="success">Active</Badge></div><div className="flex justify-between p-2 bg-white border rounded-lg"><span>Expiry alert — 6pm</span><Badge>Active</Badge></div><div className="flex justify-between p-2 bg-white border rounded-lg"><span>Payroll summary — month-end</span><Badge variant="muted">Draft</Badge></div></div>
        </Card>
      </div>
    </div>
  )
}
