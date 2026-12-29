import { useState } from 'react'
import { Card, Button, Badge } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Tabs, Toolbar, SearchInput, Stat } from '../components/ui-extended'
import { stockBatches, stockTransfers } from '../data/mock-extended'
import { ArrowLeftRight, ClipboardCheck, AlertTriangle, Package, TrendingDown, TrendingUp, QrCode, FileScan, LocateFixed } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Inventory() {
  // Inventory is local-mock driven — never hard-fail on refresh. Keep fetch resilient: failRate 0 and local fallback.
  const _async = useAsync(()=> simulateFetch(true, {delay:480, failRate: 0}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Inventory & Warehouse</h1>
          <p className="text-sm text-muted">Branch stock • Warehouses • Bins • Stock ledger (immutable) • Batches/lots • Expiry • Serials • Reservations • Valuation</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><ClipboardCheck size={14} className="mr-1.5"/> Stock Count</Button>
          <Button variant="outline" size="sm"><ArrowLeftRight size={14} className="mr-1.5"/> Transfer</Button>
          <Button size="sm"><Package size={14} className="mr-1.5"/> Receive Stock (GRN)</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Stock on hand" value="₦8.47M" sub="FIFO • ledger derived" />
        <Stat label="Low stock" value="12 SKUs" sub="Reorder suggestions ready" />
        <Stat label="Expiring ≤7d" value="8 batches" sub="₦186k exposure • FEFO" />
        <Stat label="In-transit" value="3 transfers" sub="62 items • custody tracking" />
      </div>

      <Tabs tabs={['Overview','Ledger','Batches & expiry','Transfers','Counts & adjustments']} active={tab} onChange={setTab} />

      {tab===0 && (
        <div className="grid grid-cols-12 gap-4">
          <Card className="col-span-12 lg:col-span-8 p-5">
            <div className="font-bold text-navy">Stock by branch</div>
            <div className="mt-4 space-y-3">
              {[
                { b:'Ikeja Mall (MAIN-IKE)', v: 4200000, pct: 50 },
                { b:'Lekki Phase 1 (MAIN-LEK)', v: 2800000, pct: 33 },
                { b:'Yaba Outlet (PH-YAB)', v: 1100000, pct: 13 },
                { b:'Bakery Central (BKY-CEN)', v: 370000, pct: 4 },
              ].map(r=>(
                <div key={r.b} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm"><span className="font-medium text-navy">{r.b}</span><span className="font-bold">{formatCurrency(r.v)}</span></div>
                    <div className="h-2 bg-soft rounded-full overflow-hidden mt-1"><div className="h-full bg-navy rounded-full" style={{width:`${r.pct}%`}}/></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-soft border rounded-xl text-xs text-muted">Stock on hand = SUM(posted ledger qty by tenant, variant, location, batch, status). Never editable balance — rebuildable projection.</div>
          </Card>
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <Card className="p-4">
              <div className="text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-1"><AlertTriangle size={12} className="text-amber"/> Expiry alerts</div>
              <div className="mt-3 space-y-2">
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50 flex justify-between items-center">
                  <div><div className="font-semibold text-sm text-navy">Amoxicillin • PH31-B02</div><div className="text-xs text-muted">Expires in 6 days • 18 units • Yaba Pharma</div></div>
                  <Badge variant="warn">FEFO</Badge>
                </div>
                <div className="p-3 rounded-xl border bg-white flex justify-between items-center">
                  <div><div className="font-semibold text-sm">Butter Bread • PB-221</div><div className="text-xs text-muted">Expires tomorrow • 12 units • Lekki</div></div>
                  <Badge variant="danger">Quarantine?</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-3" size="sm">Open expiry workbench →</Button>
            </Card>
            <Card className="p-4">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Reservations</div>
              <div className="mt-3 text-sm"><div className="flex justify-between p-2 bg-soft border rounded-lg"><span>SO-4421 • Ibadan</span><span className="font-bold text-amber">Reserved 42</span></div></div>
              <div className="text-xs text-muted mt-2">Reserved stock not available for sale — released on dispatch/cancel.</div>
            </Card>
          </div>
        </div>
      )}

      {tab===1 && (
        <Card>
          <div className="p-4 border-b flex items-center justify-between">
            <div className="font-bold text-navy">Stock Ledger • Immutable movements (append-only)</div>
            <Badge variant="info">20 latest</Badge>
          </div>
          <Toolbar left={<SearchInput placeholder="Search product, reason, ref…" />} right={<select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All locations</option><option>Ikeja Mall</option><option>Yaba Outlet</option></select>} />
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
                <tr><th className="px-4 py-3 text-left">Time</th><th className="px-4 py-3 text-left">Product / Variant / Batch</th><th className="px-4 py-3 text-left">Location → Bin</th><th className="px-4 py-3 text-right">Qty</th><th className="px-4 py-3 text-left">Reason</th><th className="px-4 py-3 text-left">Ref</th></tr>
              </thead>
              <tbody className="divide-y">
                {[
                  {t:'14:22 • Today', p:'Coca-Cola 50cl', v:'50cl', b:'—', loc:'Ikeja Mall → Aisle 02 / Bin A1', qty:-2, reason:'Sale INV-88421', ref:'ledger-8821'},
                  {t:'11:05', p:'Flour 50kg', v:'50kg', b:'FLOUR-B02', loc:'Bakery Central → BKY-CEN / Bin B3', qty:-50, reason:'Production WO-202 • Consumption', ref:'ledger-8820'},
                  {t:'09:30', p:'Peak Milk 400g', v:'400g', b:'MLK-882', loc:'Ikeja Mall → MAIN-IKE / Aisle 02', qty:+20, reason:'GRN GR-3020 • Supplier receipt', ref:'ledger-8819'},
                  {t:'09:12', p:'Amoxicillin 500mg', v:'500mg x10', b:'PH31-B02', loc:'Yaba Outlet → PH-YAB / Pharma A', qty:-12, reason:'Sale INV-88410', ref:'ledger-8818'},
                  {t:'02:30', p:'Butter Bread', v:'Loaf', b:'PB-221', loc:'Bakery → Bake output', qty:+38, reason:'Production batch PB-221 • Yield 95%', ref:'ledger-8817'},
                  {t:'Yesterday', p:'Nike Air Max 270', v:'42', b:'SN-8821…42', loc:'Ikeja Mall → Fashion cage', qty:+3, reason:'Adjustment • Count correction', ref:'ledger-8816'},
                ].map(r=>(
                  <tr key={r.ref} className="hover:bg-soft/40">
                    <td className="px-4 py-3 text-xs text-muted">{r.t}</td>
                    <td className="px-4 py-3"><div className="font-medium text-navy">{r.p} <span className="text-muted">• {r.v}</span></div><div className="text-xs text-muted mono">{r.b}</div></td>
                    <td className="px-4 py-3 text-xs">{r.loc}</td>
                    <td className={`px-4 py-3 text-right font-black ${r.qty>0? 'text-teal':'text-danger'}`}>{r.qty>0? '+':''}{r.qty}</td>
                    <td className="px-4 py-3 text-xs">{r.reason}</td>
                    <td className="px-4 py-3 mono text-xs text-muted">{r.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t text-xs text-muted">Concurrency: row locks / optimistic versioning on checkout, reservation, serial assignment. Negative-stock policy per product/branch (block vs allow backorder).</div>
        </Card>
      )}

      {tab===2 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search batch, product, location…" />} right={<><Button variant="outline" size="sm"><QrCode size={14} className="mr-1"/> Trace recall</Button><Button size="sm">Quarantine selected</Button></>} />
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Batch / Lot</th><th className="px-4 py-3 text-left">Product</th><th className="px-4 py-3 text-left">Expiry</th><th className="px-4 py-3 text-right">Qty</th><th className="px-4 py-3 text-left">Location</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
                <tbody className="divide-y">
                  {(stockBatches||[]).filter(Boolean).map(b=>(
                    <tr key={b.batch} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">{b.batch}</td><td className="px-4 py-3 font-medium">{b.product}</td><td className="px-4 py-3"><div className="text-sm">{b.expiry}</div><div className="text-xs text-muted">{b.daysToExpiry}d to expiry</div></td><td className="px-4 py-3 text-right font-bold">{b.qty}</td><td className="px-4 py-3 text-xs">{b.location}</td><td className="px-4 py-3 text-center"><Badge variant={b.status==='critical'?'danger': b.status==='expiring'?'warn':'success'}>{b.status}</Badge></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {tab===3 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search transfer, from, to…" />} right={<Button size="sm"><ArrowLeftRight size={14} className="mr-1.5"/> New transfer</Button>} />
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Transfer</th><th className="px-4 py-3 text-left">From → To</th><th className="px-4 py-3 text-right">Items</th><th className="px-4 py-3 text-left">By / When</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
                <tbody className="divide-y">
                  {(stockTransfers||[]).filter(Boolean).map(t=>(
                    <tr key={t.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">{t.id}<div className="text-xs text-muted">ETA {t.eta}</div></td><td className="px-4 py-3 text-xs">{t.from} → {t.to}</td><td className="px-4 py-3 text-right font-bold">{t.items}</td><td className="px-4 py-3 text-xs">{t.by}<div className="text-muted">{t.created}</div></td><td className="px-4 py-3 text-center"><Badge variant={t.status==='in_transit'?'info': t.status==='received'?'success':'warn'}>{t.status.replace('_',' ')}</Badge></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {tab===4 && (
        <div className="grid lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><FileScan size={16}/> Stock count — SC-8821 • Ikeja Mall</div>
            <div className="mt-3 text-xs text-muted">Started today 07:00 • Counter Tola A. • 142 lines • 18 discrepancies • Approval required</div>
            <div className="mt-4 overflow-auto">
              <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-3 py-2 text-left">Product</th><th className="px-3 py-2 text-right">System</th><th className="px-3 py-2 text-right">Counted</th><th className="px-3 py-2 text-right">Diff</th></tr></thead>
              <tbody className="divide-y"><tr><td className="px-3 py-2">Coca-Cola 50cl</td><td className="px-3 py-2 text-right">124</td><td className="px-3 py-2 text-right font-bold">122</td><td className="px-3 py-2 text-right text-danger font-bold">-2</td></tr><tr><td className="px-3 py-2">Peak Milk 400g</td><td className="px-3 py-2 text-right">4</td><td className="px-3 py-2 text-right font-bold">6</td><td className="px-3 py-2 text-right text-teal font-bold">+2</td></tr></tbody>
              </table>
            </div>
            <Button className="w-full mt-4">Submit for approval — creates adjustment ledger on approval</Button>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">How stock accuracy works</div>
            <ul className="mt-3 space-y-2 text-sm list-disc pl-5 text-muted"><li>Count → lines → manager approval → adjustment ledger entries (not manual balance edit)</li><li>Discrepancy thresholds trigger maker-checker; self-approval blocked if policy forbids</li><li>Serials/bins scanned: <LocateFixed size={12} className="inline"/> device verification</li><li>Adjustments are immutable once posted — reversal via new adjustment</li></ul>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs">Negative-stock policy: Retail — block sale if 0; Bakery — warn but allow with manager PIN; Wholesale — allow backorder → reservation.</div>
          </Card>
        </div>
      )}
    </div>
  )
}
