import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { waybills } from '../../data/mock'
import { formatCurrency } from '../../lib/utils'
import { Truck, Boxes, ClipboardCheck, AlertTriangle, Package, ArrowRight } from 'lucide-react'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function WarehouseDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({ waybills }, { delay: 420 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Warehouse dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  return (
    <DashboardShell role="Warehouse Mgr" branch={branch} title="Warehouse — Goods Receipt to Dispatch" subtitle={`Receipt, put-away, picking, transfers, dispatch and waybill for ${branch}. No self-approval of high-value adjustments when segregation-of-duties forbids it.`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-l-4 border-l-navy"><div className="text-xs font-bold uppercase text-muted">Goods receipt pending</div><div className="text-2xl font-black text-navy mt-1">3 GRNs</div><div className="text-xs text-muted">PO-3020 • Nestlé • 42 SKUs</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Put-away pending</div><div className="text-2xl font-black text-navy mt-1">6 bins</div><div className="text-xs text-muted">Aisle B • Cold room</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">In-transit</div><div className="text-2xl font-black text-navy mt-1">3 waybills</div><div className="text-xs text-muted">Custody tracked • POD pending</div></Card>
        <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70">Discrepancy</div><div className="text-lg font-bold mt-1">1 discrepancy — needs count</div><div className="text-xs opacity-60 mt-1">Segregation: separate approver.</div></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Waybills • Custody</CardTitle><Link to="/app/logistics"><Badge variant="info">Waybills →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.waybills.map((w:any)=><Link key={w.id} to="/app/logistics" className="flex items-center gap-3 p-3 rounded-xl border hover:bg-soft"><div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center"><Truck size={14}/></div><div className="flex-1"><div className="text-sm font-semibold text-navy">{w.id} • {w.route}</div><div className="text-xs text-muted">{w.driver} • {w.vehicle} • {w.items} items</div></div><Badge variant={w.status==='in_transit'?'warn':w.status==='delivered'?'success':'default'}>{w.status.replace('_',' ')}</Badge></Link>)}
        <Link to="/app/logistics"><Button variant="outline" size="sm" className="w-full mt-2">Create dispatch <ArrowRight size={12}/></Button></Link></CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Put-away queue • Bins</CardTitle><Link to="/app/inventory"><Badge variant="default">Bins →</Badge></Link></CardHeader><CardContent className="space-y-2">
          {[['BIN-B12','Peak Milk 400g x20','Ikeja'],['BIN-C04','Flour 50kg x2','Bakery'],['COLD-02','Amoxicillin 500mg','Yaba']].map(([bin, item, br])=><div key={bin} className="flex items-center justify-between p-2.5 rounded-xl border bg-soft/50"><span className="text-sm font-semibold text-navy">{bin} • {item}</span><span className="text-xs text-muted">{br}</span></div>)}
          <Link to="/app/inventory"><Button variant="ghost" size="sm" className="w-full">Stock ledger (immutable) →</Button></Link>
        </CardContent></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Transfers</CardTitle><Badge variant="warn">7 pending</Badge></CardHeader><CardContent className="space-y-2">{['ST-401 Ikeja→Lekki arrived • ledger posted','ST-402 Yaba→Ikorodu in-transit','ST-403 Bakery→Lekki • reserve'].map(t=><div key={t} className="p-2.5 rounded-xl border text-sm flex items-center gap-2"><ClipboardCheck size={14} className="text-teal"/><span className="flex-1">{t}</span></div>)}<Link to="/app/inventory"><Button size="sm" className="w-full">Accept / receive + count</Button></Link></CardContent></Card>
        <Card className="col-span-12 lg:col-span-7 p-4 bg-amber-50 border-amber-200"><div className="text-xs font-bold uppercase tracking-wide text-amber flex items-center gap-2"><AlertTriangle size={14}/> Segregation of duties</div><div className="text-xs text-amber-800 mt-2">You cannot approve your own high-value adjustments. Transfers create stock_reservations → dispatch note/waybill → in-transit → destination counts → discrepancy workflow → ledger posted at receipt per accounting policy.</div></Card>
      </div>
    </DashboardShell>
  )
}
