import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../components/ui'
import { kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts } from '../data/mock'
import { formatCurrency } from '../lib/utils'
import { ArrowUpRight, ArrowDownRight, AlertTriangle, Clock, CheckCircle2, MoreHorizontal, TrendingUp, Users, Boxes, Wallet } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { KPISkeleton, ChartSkeleton, TableSkeleton, ErrorState } from '../components/Skeletons'

export default function Dashboard() {
  const dash = useAsync(()=> simulateFetch({ kpis, salesTrend, branchPerformance, lowStock, recentSales, alerts }, { delay: 550 }), [])
  if (dash.isLoading) {
    return (
      <div className="space-y-6">
        <KPISkeleton />
        <div className="grid grid-cols-12 gap-6"><div className="col-span-12 xl:col-span-8"><ChartSkeleton /></div><div className="col-span-12 xl:col-span-4"><TableSkeleton rows={4} cols={2} /></div></div>
        <TableSkeleton rows={4} cols={5} />
      </div>
    )
  }
  if (dash.isError) return <ErrorState title="Failed to load dashboard" desc={dash.error || 'Ledger-derived metrics are tenant-scoped — retry preserves correlation ID.'} retry={dash.reload} correlationId={dash.correlationId} />
  const data = dash.data!
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-black tracking-tight text-navy">Universal Dashboard</h1>
          <p className="text-sm text-muted">Good morning, Tola • Here’s what needs your attention today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Export daily close</Button>
          <Button size="sm">New Sale → POS</Button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {data.kpis.map((k:any)=>(
          <Card key={k.label} className="hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <CardTitle>{k.label}</CardTitle>
              <span className={`text-xs font-semibold flex items-center gap-1 ${k.trend==='up'? 'text-teal':'text-danger'}`}>
                {k.trend==='up'? <ArrowUpRight size={14}/>: <ArrowDownRight size={14}/>} {k.change}
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-[22px] font-black text-navy tracking-tight">
                {k.suffix ? `${k.value}${k.suffix}` : formatCurrency(k.value as number)}
              </div>
              <div className="text-xs text-muted mt-1">{k.sub}</div>
              <div className="mt-3 h-1 bg-soft rounded-full overflow-hidden">
                <div className="h-full bg-teal w-[68%] rounded-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Trend chart */}
        <Card className="col-span-12 xl:col-span-8">
          <CardHeader>
            <CardTitle>Sales & Margin Trend • Last 7 days</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="info">Branch: All</Badge>
              <button className="p-1.5 hover:bg-soft rounded-lg"><MoreHorizontal size={16}/></button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.salesTrend}>
                  <defs>
                    <linearGradient id="sales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10243A" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#10243A" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="margin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.22}/>
                      <stop offset="95%" stopColor="#0F9D8A" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}}/>
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize:12, fill:'#667085'}} tickFormatter={v=>`₦${(v/1000)}k`}/>
                  <Tooltip contentStyle={{borderRadius:12, border:'1px solid #E5E7EB'}} formatter={(v:any)=>formatCurrency(v as number)} />
                  <Area type="monotone" dataKey="sales" stroke="#10243A" strokeWidth={2.5} fill="url(#sales)" />
                  <Area type="monotone" dataKey="margin" stroke="#0F9D8A" strokeWidth={2.5} fill="url(#margin)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-wrap gap-6 text-xs">
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-navy"/> Gross Sales</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-teal"/> Gross Margin</span>
              <span className="ml-auto text-muted">Tap any point to drill into transactions →</span>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="col-span-12 xl:col-span-4">
          <CardHeader>
            <CardTitle>Actionable Alerts</CardTitle>
            <Badge variant="danger">4 urgent</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.alerts.map((a:any)=>(
              <div key={a.title} className="flex gap-3 p-3 rounded-xl border bg-soft/50 hover:bg-white transition">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${a.priority==='high'? 'bg-red-50 text-danger': 'bg-amber-50 text-amber'}`}>
                  <AlertTriangle size={16}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-navy leading-none">{a.title}</div>
                  <div className="text-xs text-muted mt-1">{a.desc}</div>
                </div>
                <ArrowUpRight size={14} className="text-muted mt-1 shrink-0"/>
              </div>
            ))}
            <Button variant="ghost" className="w-full mt-2">View all alerts →</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Branch comparison */}
        <Card className="col-span-12 xl:col-span-5">
          <CardHeader>
            <CardTitle>Branch Performance</CardTitle>
            <span className="text-xs text-muted flex items-center gap-1"><TrendingUp size={12}/> Today vs yesterday</span>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.branchPerformance} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="branch" type="category" axisLine={false} tickLine={false} width={110} tick={{fontSize:12, fill:'#17212B', fontWeight:600}}/>
                  <Tooltip formatter={(v:any)=>formatCurrency(v)} />
                  <Bar dataKey="sales" fill="#10243A" radius={[0,8,8,0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 divide-y">
              {data.branchPerformance.map((b:any)=>(
                <div key={b.branch} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-medium text-navy">{b.branch}</span>
                  <span className="flex items-center gap-2">
                    <span className="font-bold">{formatCurrency(b.sales)}</span>
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${b.growth>0? 'bg-[#E6F7F4] text-teal':'bg-red-50 text-danger'}`}>{b.growth>0? '+':''}{b.growth}%</span>
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card className="col-span-12 xl:col-span-4">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <button className="text-xs font-semibold text-teal hover:underline">View all →</button>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.recentSales.map((s:any)=>(
              <div key={s.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-soft transition">
                <div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{s.customer.slice(0,2).toUpperCase()}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-navy leading-none">{s.id} • {s.customer}</div>
                  <div className="text-xs text-muted">{s.branch} • {s.cashier} • {s.time}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-navy">{formatCurrency(s.amount)}</div>
                  <Badge variant={s.status==='paid'?'success':'warn'} className="text-[10px] py-0.5">{s.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Low stock + approvals */}
        <Card className="col-span-12 xl:col-span-3">
          <CardHeader>
            <CardTitle>Low Stock</CardTitle>
            <Badge variant="warn">12 items</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.lowStock.map((i:any)=>(
              <div key={i.sku} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center">{i.image}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-navy truncate">{i.name}</div>
                  <div className="text-xs text-muted">{i.branch} • {i.sku}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-danger">{i.onHand} left</div>
                  <div className="text-xs text-muted">reorder {i.reorder}</div>
                </div>
              </div>
            ))}
            <div className="pt-3 mt-3 border-t">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted flex items-center gap-1"><Clock size={12}/> Approvals queue</span>
                <span className="text-xs bg-navy text-white px-2 py-1 rounded-full font-bold">3 pending</span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="p-2.5 rounded-xl border bg-amber-50 flex items-center justify-between text-sm">
                  <span>PO-3021 • ₦450k</span> <CheckCircle2 size={16} className="text-amber"/>
                </div>
                <div className="p-2.5 rounded-xl border flex items-center justify-between text-sm"><span>Discount • 18% • Bulk Mart</span> <Clock size={16} className="text-muted"/></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick stats footer */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-navy text-white rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><Users size={18}/></div>
          <div><div className="text-sm opacity-80">Active customers</div><div className="text-xl font-black">1,342</div></div>
        </div>
        <div className="bg-white border rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#E6F7F4] flex items-center justify-center text-teal"><Boxes size={18}/></div>
          <div><div className="text-sm text-muted">Pending transfers</div><div className="text-xl font-black text-navy">7</div></div>
        </div>
        <div className="bg-white border rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber"><Wallet size={18}/></div>
          <div><div className="text-sm text-muted">Overdue debt</div><div className="text-xl font-black text-navy">₦1.2M</div></div>
        </div>
        <div className="bg-teal text-white rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><TrendingUp size={18}/></div>
          <div><div className="text-sm opacity-90">Today profit</div><div className="text-xl font-black">₦236k</div></div>
        </div>
      </div>
    </div>
  )
}
