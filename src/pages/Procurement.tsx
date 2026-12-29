import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Tabs, Stat, Toolbar, SearchInput } from '../components/ui-extended'
import { purchases } from '../data/mock'
import { suppliers } from '../data/mock-extended'
import { FilePlus, CheckCircle2, Truck, ShoppingBag, AlertTriangle, Clock, FileText } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Procurement() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Procurement & Suppliers</h1>
          <p className="text-sm text-muted">Requisition → Approval matrix → RFQ/Quote → PO → Goods receipt (batch/expiry) → Supplier invoice → Payable → Payment • Maker-checker</p>
        </div>
        <div className="flex gap-2"><Button variant="outline">New requisition</Button><Button><FilePlus size={14} className="mr-1.5"/> New purchase order</Button></div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Reorder suggestions" value="12" sub="Low-stock velocity (14d)" />
        <Stat label="Pending approvals" value="3" sub="POs >₦300k need manager" />
        <Stat label="Ordered (awaiting GRN)" value="5" sub="₦1.54M in transit from suppliers" />
        <Stat label="Supplier payables" value="₦1.86M" sub="4 suppliers • 2 overdue" />
      </div>

      <Tabs tabs={['Purchase orders','Suppliers','Goods receipts','Requisitions & RFQ']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar left={<><SearchInput placeholder="Search PO, supplier…" /><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All statuses</option><option>Pending approval</option><option>Ordered</option><option>Received</option></select></>} right={<Button variant="outline" size="sm">Approval matrix</Button>} />
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">PO #</th><th className="px-4 py-3 text-left">Supplier</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-center">Maker-checker</th></tr></thead>
                <tbody className="divide-y">
                  {purchases.map((p:any)=>(
                    <tr key={p.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">{p.id}</td><td className="px-4 py-3">{p.supplier}</td><td className="px-4 py-3 text-xs">{p.branch}</td><td className="px-4 py-3 text-right font-bold">{formatCurrency(p.amount)}</td><td className="px-4 py-3"><Badge variant={p.status==='received'?'success': p.status==='ordered'?'info':'warn'}>{p.status.replace('_',' ')}</Badge></td><td className="px-4 py-3 text-xs text-muted">{p.date}</td><td className="px-4 py-3 text-center">{p.status==='pending_approval'? <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-1 rounded-full">Seyi → Manager</span> : <CheckCircle2 size={14} className="mx-auto text-teal"/>}</td></tr>
                  ))}
                  <tr className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">PO-3022</td><td className="px-4 py-3">Flour Mills Nig.</td><td className="px-4 py-3 text-xs">Bakery Central</td><td className="px-4 py-3 text-right font-bold">₦320,000</td><td className="px-4 py-3"><Badge variant="info">ordered</Badge></td><td className="px-4 py-3 text-xs">2026-12-29</td><td className="px-4 py-3 text-center"><CheckCircle2 size={14} className="mx-auto text-teal"/></td></tr>
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-muted">Approval limits: Discount, PO, expense, payroll, payout — configurable. Self-approval prohibited where policy requires. Every approval emits audit event.</div>
          </Card>
        </>
      )}

      {tab===1 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search suppliers…" />} right={<Button size="sm">New supplier</Button>} />
          <div className="grid md:grid-cols-2 gap-4">
            {suppliers.map(s=>(
              <Card key={s.id} className="p-5">
                <div className="flex justify-between">
                  <div><div className="font-black text-navy">{s.name}</div><div className="text-xs text-muted mono">{s.id} • {s.contact}</div></div>
                  <Badge variant="muted">★ {s.rating} • {s.onTime} on-time</Badge>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                  <div className="bg-soft border rounded-xl p-2.5 text-center"><div className="text-xs text-muted">Payable</div><div className="font-bold text-danger">{formatCurrency(s.payables)}</div></div>
                  <div className="bg-white border rounded-xl p-2.5 text-center"><div className="text-xs text-muted">Last order</div><div className="font-bold">{s.lastOrder}</div></div>
                  <div className="bg-white border rounded-xl p-2.5 text-center"><div className="text-xs text-muted">Branch</div><div className="font-bold">{s.branch}</div></div>
                </div>
                <div className="mt-3 flex gap-2"><Button variant="outline" size="sm" className="flex-1">Statement</Button><Button variant="outline" size="sm" className="flex-1">New PO</Button></div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab===2 && (
        <Card className="p-5">
          <div className="font-bold text-navy flex items-center gap-2"><Truck size={16}/> Goods Received Notes</div>
          <div className="mt-3 overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">GRN</th><th className="px-4 py-2 text-left">PO</th><th className="px-4 py-2 text-left">Supplier</th><th className="px-4 py-2 text-right">Qty</th><th className="px-4 py-2 text-left">Batch / Expiry captured</th></tr></thead>
              <tbody className="divide-y">
                <tr><td className="px-4 py-2 mono font-bold">GR-3020</td><td className="px-4 py-2">PO-3020</td><td className="px-4 py-2">Nestlé Nigeria</td><td className="px-4 py-2 text-right">20</td><td className="px-4 py-2 text-xs">MLK-882 • exp 2027-06-15 ✅</td></tr>
                <tr><td className="px-4 py-2 mono font-bold">GR-3019</td><td className="px-4 py-2">PO-3019</td><td className="px-4 py-2">Emzor Pharma</td><td className="px-4 py-2 text-right">10</td><td className="px-4 py-2 text-xs">PH31-B03 • exp 2027-01-06 ✅ • QA pending</td></tr>
              </tbody>
            </table>
          </div>
          <div className="mt-3 p-3 bg-[#E6F7F4] border border-teal-100 rounded-xl text-xs">GRN creates batch + stock ledger entries in same transaction. Supplier invoice matched → payable. Stock valuation updated (FIFO).</div>
        </Card>
      )}

      {tab===3 && (
        <Card className="p-5">
          <div className="font-bold text-navy flex items-center gap-2"><FileText size={16}/> Requisitions & RFQ</div>
          <div className="mt-4 space-y-2">
            <div className="p-3 border rounded-xl flex justify-between"><div><div className="font-medium text-sm">REQ-201 • Flour 10 bags — Bakery Central • Seyi</div><div className="text-xs text-muted">Awaiting budget check • ₦320k</div></div><Badge variant="warn">pending</Badge></div>
            <div className="p-3 border rounded-xl flex justify-between"><div><div className="font-medium text-sm">RFQ-18 • Compare 3 quotes — Nestlé vs Dangote vs Flour Mills</div><div className="text-xs text-muted">Best quote: Dangote • 2.4d lead time</div></div><Button size="sm" variant="outline">Compare</Button></div>
          </div>
        </Card>
      )}
    </div>
  )
}
