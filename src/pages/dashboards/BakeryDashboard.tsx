import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { formatCurrency } from '../../lib/utils'
import { ChefHat, Factory, ClipboardCheck, Thermometer, Package, AlertTriangle } from 'lucide-react'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function BakeryDashboard() {
  const { branch, role } = useRole()
  const d = useAsync(()=> simulateFetch({
    orders: [{id:'WO-481', item:'Butter Bread 400g x120', status:'in_production', yield: '88%'},{id:'WO-480', item:'Meat Pie x60', status:'qc', yield:'94%'},{id:'WO-479', item:'Doughnut x40', status:'done', yield:'91%'}],
    recipes: [{name:'Butter Bread 400g', cost: 900, price:1500, margin:'40%'},{name:'Meat Pie', cost: 320, price:600, margin:'46%'}]
  }, { delay: 450 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Bakery dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  const title = role==='Bakery Owner' ? 'Bakery Owner — Profitability & Approvals' : role==='Bakery Manager' ? 'Bakery Manager — Production & Outlets' : 'Bakery BDO — Assigned Tasks'
  const subtitle = role==='Bakery Owner' ? 'Outlet profitability, approvals, consolidated bakery KPIs, waste and margins.' : role==='Bakery Manager' ? 'Production planning, ingredient reserves, work orders, yield/wastage, QC and outlet allocation.' : 'Your assigned production/sales/dispatch tasks. Other outlet data is out of scope.'
  return (
    <DashboardShell role={role} branch={branch} title={title} subtitle={subtitle}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70 uppercase tracking-wide font-bold">Today production</div><div className="text-2xl font-black mt-1">220 units</div><div className="text-xs opacity-60">3 work orders • 2 outlets</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Avg yield</div><div className="text-2xl font-black text-navy mt-1">92%</div><div className="text-xs text-muted">Wastage 8% • flour 2kg over</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">QC pending</div><div className="text-2xl font-black text-navy mt-1">1 batch</div><div className="text-xs text-muted">WO-480 • Meat pie • needs approval</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Profitability</div><div className="text-2xl font-black text-navy mt-1">₦86,400</div><div className="text-xs text-muted">Today • margin 42%</div></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Work orders • Yield / wastage</CardTitle><Link to="/app/bakery"><Badge variant="info">Bakery →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.orders.map((o:any)=><Link key={o.id} to="/app/bakery" className="flex items-center gap-3 p-3 rounded-xl border hover:bg-soft"><div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center"><ChefHat size={14}/></div><div className="flex-1"><div className="text-sm font-semibold text-navy">{o.id} • {o.item}</div><div className="text-xs text-muted">Yield {o.yield} • {o.status.replace('_',' ')}</div></div><Badge variant={o.status==='done'?'success':o.status==='qc'?'warn':'default'}>{o.status}</Badge></Link>)}
          <Link to="/app/bakery"><Button size="sm" className="w-full mt-2">Create work order</Button></Link>
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Recipes • BOM costing</CardTitle><Link to="/app/bakery"><Badge variant="default">BOM →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.recipes.map((r:any)=><div key={r.name} className="flex items-center justify-between p-3 rounded-xl border bg-soft/50"><div><div className="text-sm font-semibold text-navy">{r.name}</div><div className="text-xs text-muted">Cost {formatCurrency(r.cost)} • Price {formatCurrency(r.price)}</div></div><Badge variant="success">{r.margin}</Badge></div>)}
          <div className="text-xs text-muted bg-white border rounded-xl p-2.5">Recipe/BOM setup → forecast → reserve ingredients → work order → actual usage/yield/wastage → QC → finished batch with expiry → allocate outlets.</div>
        </CardContent></Card>
      </div>
    </DashboardShell>
  )
}
