import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Stat, Tabs, Toolbar, SearchInput, Timeline } from '../components/ui-extended'
import { recipes, productionOrders } from '../data/mock-extended'
import { ChefHat, FilePlus, CheckCircle2, AlertTriangle, Thermometer, Scale, Package, Clock } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Bakery() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy flex items-center gap-2"><ChefHat size={20}/> Bakery & Production</h1>
          <p className="text-sm text-muted">Recipe/BOM • Production plan • Work orders • Yield/wastage • QC • Outlet transfers • Production cost reconciliation</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><FilePlus size={14} className="mr-1.5"/> New recipe</Button>
          <Button>New work order</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Planned today" value="100 units" sub="Butter Bread 40 + Agege 60" icon={<Clock size={12}/>} />
        <Stat label="Produced" value="86" sub="2 wastage • 94% yield" icon={<Package size={12}/>} />
        <Stat label="Production cost" value="₦81,200" sub="Ingredients consumed" icon={<Scale size={12}/>} />
        <Stat label="QC pending" value="1 batch" sub="PB-221 • Await BDO sign-off" icon={<Thermometer size={12}/>} />
      </div>

      <Tabs tabs={['Recipes & BOM','Production orders','Demand & outlet transfers']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search recipes…" />} right={<Button size="sm" variant="outline">Cost simulator</Button>} />
          <div className="grid md:grid-cols-2 gap-4">
            {recipes.map(r=>(
              <Card key={r.id} className="p-5">
                <div className="flex justify-between items-start">
                  <div><div className="font-black text-navy">{r.name}</div><div className="text-xs text-muted">{r.id} • {r.branch} • Output {r.output} × {r.outputQty} • Yield {r.yield}</div></div>
                  <Badge variant="success">active</Badge>
                </div>
                <div className="mt-4 space-y-1.5">
                  {r.ingredients.map(i=>(
                    <div key={i.name} className="flex justify-between text-sm p-2 bg-soft border rounded-lg">
                      <span className="text-muted">{i.name} • {i.qty}</span><span className="font-bold">{formatCurrency(i.cost)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between items-center p-3 bg-navy text-white rounded-xl">
                  <span className="text-xs opacity-70">Cost / Sell / Margin</span>
                  <span className="font-black">{formatCurrency(r.cost)} / {formatCurrency(r.sell)} • {Math.round((1 - r.cost/r.sell)*100)}%</span>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab===1 && (
        <Card>
          <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy">Work orders — Today</div><Badge variant="info">BOM reservations active</Badge></div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">WO</th><th className="px-4 py-3 text-left">Recipe</th><th className="px-4 py-3 text-right">Planned</th><th className="px-4 py-3 text-right">Produced</th><th className="px-4 py-3 text-right">Wastage</th><th className="px-4 py-3 text-right">Cost</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
              <tbody className="divide-y">
                {productionOrders.map(o=>(
                  <tr key={o.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">{o.id}</td><td className="px-4 py-3 font-medium">{o.recipe}</td><td className="px-4 py-3 text-right">{o.plan}</td><td className="px-4 py-3 text-right font-bold text-teal">{o.produced}</td><td className="px-4 py-3 text-right text-danger">{o.wastage}</td><td className="px-4 py-3 text-right">{formatCurrency(o.cost)}</td><td className="px-4 py-3 text-center"><Badge variant={o.status==='completed'?'success': o.status==='in_progress'?'warn':'info'}>{o.status.replace('_',' ')}</Badge></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-soft border rounded-xl"><div className="font-bold text-navy">Reservation</div><div className="text-muted">Ingredients reserved on WO create — ledger not yet posted until issue.</div></div>
            <div className="p-3 bg-soft border rounded-xl"><div className="font-bold text-navy">Wastage & QC</div><div className="text-muted">Wastage captured, QC approval gates release to sale / outlet transfer.</div></div>
            <div className="p-3 bg-[#E6F7F4] border border-teal-100 rounded-xl"><div className="font-bold text-navy">Costing</div><div className="text-muted">Actual usage vs BOM — variance report → production cost reconciliation.</div></div>
          </div>
        </Card>
      )}

      {tab===2 && (
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 p-5">
            <div className="font-bold text-navy">Outlet allocation — Today</div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between p-3 border rounded-xl"><span className="font-medium text-sm">Ikeja Mall • 18 loaves</span><Badge variant="success">Dispatched 8:30am</Badge></div>
              <div className="flex justify-between p-3 border rounded-xl"><span className="font-medium text-sm">Lekki Phase 1 • 12 loaves</span><Badge variant="warn">In transit</Badge></div>
              <div className="flex justify-between p-3 border rounded-xl"><span className="font-medium text-sm">Yaba Outlet • Reserve</span><Badge variant="muted">Pending</Badge></div>
            </div>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs">
              <div className="font-bold text-amber-800 flex items-center gap-1"><AlertTriangle size={12}/> Finish expiry rules</div>
              <div className="text-muted">Finished bread batch PB-221 expires tomorrow — FEFO picking will offer it first at Lekki till.</div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Today timeline</div>
            <div className="mt-4"><Timeline items={[
              { time:'04:00', title:'Plan locked — 100 units', desc:'Owner approval 03:55am' },
              { time:'04:15', title:'Ingredients issued — Flour 2 bags' },
              { time:'06:30', title:'PROD PB-221 completed — 38/40', desc:'Wastage 2 • Yield 95%' },
              { time:'07:30', title:'QC pending — BDO inspection', desc:'Await sign-off' },
              { time:'08:30', title:'Dispatch — Ikeja 18, Lekki 12' },
            ]} /></div>
          </Card>
        </div>
      )}
    </div>
  )
}
