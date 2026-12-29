import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { lowStock, products } from '../../data/mock'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function InventoryDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({ lowStock, products }, { delay: 450 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Inventory dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  return (
    <DashboardShell role="Inventory Mgr" branch={branch} title="Inventory — Catalogue, Counts, Batches & Valuation" subtitle="Catalogue, stock counts, batches & expiry FEFO, reorder thresholds, adjustments and valuation. Stock is never a naked number — every movement is an immutable ledger entry.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">SKUs</div><div className="text-2xl font-black text-navy mt-1">1,248</div><div className="text-xs text-muted">Active • 12 low stock • 4 categories</div></Card>
        <Card className="p-5 border-l-4 border-l-danger"><div className="text-xs font-bold uppercase text-muted">Expiring in 7d</div><div className="text-2xl font-black text-danger mt-1">12 batches</div><div className="text-xs text-muted">Pharmacy PH-331 • FEFO quarantine</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Counts pending</div><div className="text-2xl font-black text-navy mt-1">2 counts</div><div className="text-xs text-muted">ST-CNT-09 • Yaba • variances 3</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Inventory value</div><div className="text-2xl font-black text-navy mt-1">₦8.48M</div><div className="text-xs text-muted">FIFO • weighted avg available</div></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-8"><CardHeader><CardTitle>Catalogue • Variants & barcodes</CardTitle><Link to="/app/products"><Badge variant="info">Manage →</Badge></Link></CardHeader><CardContent>
          <div className="overflow-auto"><table className="w-full text-sm"><thead className="text-xs text-muted"><tr><th className="text-left py-2">SKU</th><th className="text-left">Name</th><th className="text-left">Category</th><th className="text-right">On hand</th><th className="text-right">Reorder</th></tr></thead><tbody className="divide-y">{data.products.slice(0,5).map((p:any)=><tr key={p.id} className="hover:bg-soft/40"><td className="py-2 font-mono text-xs">{p.id}</td><td className="font-medium text-navy">{p.name}</td><td className="text-xs text-muted">{p.category}</td><td className="text-right font-bold">{p.stock}</td><td className="text-right text-xs text-muted">{p.stock<10?'— low':p.stock>100?'— ok':'—'}</td></tr>)}</tbody></table></div>
          <Link to="/app/products"><Button variant="outline" size="sm" className="w-full mt-3">Open catalogue</Button></Link>
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-4"><CardHeader><CardTitle>Batch / expiry watch • FEFO</CardTitle><Badge variant="danger">Quarantine 4</Badge></CardHeader><CardContent className="space-y-2">
          {[
            ['PH-331-B02','Amoxicillin 500mg','Yaba','2d left','expired'],
            ['DA-112-A','Peak Milk 400g','Ikeja','6d left','warn'],
            ['BK-F200','Flour 50kg','Bakery','14d left','ok'],
          ].map(([batch, name, br, left, tier])=><div key={batch} className={`p-2.5 rounded-xl border flex items-center justify-between ${tier==='expired'?'bg-red-50 border-red-200':'bg-white'}`}><div><div className="text-sm font-semibold text-navy font-mono">{batch}</div><div className="text-xs text-muted">{name} • {br}</div></div><Badge variant={tier==='expired'?'danger':tier==='warn'?'warn':'success'}>{left}</Badge></div>)}
          <div className="text-xs text-muted bg-soft rounded-xl p-2.5">FEFO sale blocking, quarantine/return/write-off approval, recall trace to invoices + customers per workflow E.</div>
        </CardContent></Card>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-4"><CardHeader><CardTitle>Adjustments • Maker-checker</CardTitle><Badge variant="warn">1 pending</Badge></CardHeader><CardContent><div className="p-3 rounded-xl border bg-amber-50"><div className="text-sm font-semibold text-navy">ADJ-092 • Damaged • ₦12,400</div><div className="text-xs text-muted">Ikeja • by Tola • needs manager approve — you cannot self-approve</div></div></CardContent></Card>
        <Card className="col-span-12 lg:col-span-8"><CardHeader><CardTitle>Low stock • Reorder thresholds</CardTitle><Link to="/app/inventory"><Badge variant="info">Ledger →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.lowStock.map((i:any)=><Link key={i.sku} to="/app/inventory" className="flex items-center gap-3 p-2 rounded-xl hover:bg-soft border"><span className="text-lg">{i.image}</span><span className="flex-1 text-sm font-medium text-navy">{i.name} • {i.sku}</span><span className="text-sm font-bold text-danger">{i.onHand} / {i.reorder}</span></Link>)}<div className="text-xs text-muted mt-2">Stock balance = rebuildable projection of posted ledger movements. Reorder signals feed Procurement RFQ.</div></CardContent></Card>
      </div>
    </DashboardShell>
  )
}
