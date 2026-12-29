import { Card, Button, Badge } from '../components/ui'
import { formatCurrency } from '../lib/utils'
import { ArrowLeftRight, ClipboardCheck, AlertTriangle, Package, TrendingDown, TrendingUp } from 'lucide-react'

export default function Inventory() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Inventory & Warehouse</h1>
          <p className="text-sm text-muted">Branch stock, bins, batch/lot, expiry, reservations, transfers — ledger is source of truth</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><ClipboardCheck size={14} className="mr-1.5"/> Stock Count</Button>
          <Button variant="outline" size="sm"><ArrowLeftRight size={14} className="mr-1.5"/> Transfer</Button>
          <Button size="sm"><Package size={14} className="mr-1.5"/> Receive Stock</Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <Card className="col-span-12 lg:col-span-8">
          <div className="p-4 border-b flex items-center justify-between">
            <div className="font-bold text-navy">Stock Ledger • Immutable movements</div>
            <Badge variant="info">Last 20 movements</Badge>
          </div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
                <tr><th className="px-4 py-3 text-left">Time</th><th className="px-4 py-3 text-left">Product</th><th className="px-4 py-3 text-left">Location</th><th className="px-4 py-3 text-right">Qty</th><th className="px-4 py-3 text-left">Reason</th><th className="px-4 py-3 text-left">Ref</th></tr>
              </thead>
              <tbody className="divide-y">
                {[
                  {t:'14:22', p:'Coca-Cola 50cl', loc:'Ikeja Mall • Aisle 02', qty:-2, reason:'Sale INV-88421', ref:'ledger-8821'},
                  {t:'11:05', p:'Flour 50kg', loc:'Bakery Central • Bin B3', qty:-50, reason:'Production WO-102', ref:'ledger-8820'},
                  {t:'09:30', p:'Peak Milk 400g', loc:'Ikeja Mall', qty:+20, reason:'GRN GR-3020', ref:'ledger-8819'},
                  {t:'09:12', p:'Amoxicillin 500mg', loc:'Yaba Outlet • Pharma', qty:-12, reason:'Sale INV-88410', ref:'ledger-8818'},
                  {t:'Yesterday', p:'Butter Bread', loc:'Lekki • Bakery', qty:+15, reason:'Production batch PB-221', ref:'ledger-8817'},
                ].map(r=>(
                  <tr key={r.ref} className="hover:bg-soft/40">
                    <td className="px-4 py-3 text-xs text-muted">{r.t}</td>
                    <td className="px-4 py-3 font-medium text-navy">{r.p}</td>
                    <td className="px-4 py-3 text-xs">{r.loc}</td>
                    <td className={`px-4 py-3 text-right font-black ${r.qty>0? 'text-teal':'text-danger'}`}>{r.qty>0? '+':''}{r.qty}</td>
                    <td className="px-4 py-3 text-xs">{r.reason}</td>
                    <td className="px-4 py-3 mono text-xs text-muted">{r.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="col-span-12 lg:col-span-4 space-y-4">
          <Card className="p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-1"><AlertTriangle size={12} className="text-amber"/> Expiry alerts</div>
            <div className="mt-3 space-y-2">
              <div className="p-3 rounded-xl border border-amber-200 bg-amber-50 flex justify-between items-center">
                <div><div className="font-semibold text-sm text-navy">Amoxicillin • Batch PH31-B02</div><div className="text-xs text-muted">Expires in 6 days • 18 units • Yaba</div></div>
                <Badge variant="warn">FEFO</Badge>
              </div>
              <div className="p-3 rounded-xl border bg-white flex justify-between items-center">
                <div><div className="font-semibold text-sm">Butter Bread • PB-220</div><div className="text-xs text-muted">Expires tomorrow • 12 units • Lekki</div></div>
                <Badge variant="danger">Quarantine?</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-muted">Transfers in transit</div>
            <div className="mt-3 space-y-3">
              <div className="flex justify-between items-center p-2.5 bg-soft rounded-xl">
                <div className="text-sm font-medium">Ikeja → Lekki</div><Badge variant="warn">In transit • 42 items</Badge>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-soft rounded-xl">
                <div className="text-sm font-medium">Bakery → Ikeja Mall</div><Badge variant="success">Received</Badge>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 text-center">
              <TrendingUp size={16} className="mx-auto text-teal"/>
              <div className="text-xs text-muted mt-1">Inbound today</div>
              <div className="font-black text-navy">₦ 890k</div>
            </Card>
            <Card className="p-4 text-center">
              <TrendingDown size={16} className="mx-auto text-danger"/>
              <div className="text-xs text-muted mt-1">Stock adjustments</div>
              <div className="font-black text-navy">3 pending approval</div>
            </Card>
          </div>
        </div>
      </div>

      <Card className="p-5">
        <div className="font-bold text-navy">How stock is calculated</div>
        <p className="text-sm text-muted mt-1">Stock on hand = SUM(posted ledger quantities by tenant, product variant, location, batch, status). No manual balance field is trusted. Every sale, receipt, transfer, adjustment, production and return creates ledger rows in a transaction.</p>
      </Card>
    </div>
  )
}
