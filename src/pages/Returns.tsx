import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Tabs, Stat, Toolbar, SearchInput } from '../components/ui-extended'
import { returns } from '../data/mock-extended'
import { RefreshCw, AlertTriangle, CheckCircle2, Package } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Returns() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Returns & After-sales</h1>
          <p className="text-sm text-muted">Locate original sale → validate window → inspect → approve refund/exchange → reverse stock/commission • Audit trail</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Supplier return</Button>
          <Button><RefreshCw size={14} className="mr-1.5"/> New return</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Pending inspection" value="1" sub="RT-201 • Quarantine" icon={<AlertTriangle size={12}/>} />
        <Stat label="Approved" value="1" sub="RT-200 • Ready for refund" icon={<CheckCircle2 size={12}/>} />
        <Stat label="Restockable" value="42%" sub="Avg last 30 days" icon={<Package size={12}/>} />
        <Stat label="Refund value (pending)" value="₦2,500" sub="Credit note linked" icon={<RefreshCw size={12}/>} />
      </div>

      <Tabs tabs={['Customer returns','Supplier returns','Policy & reasons']} active={tab} onChange={setTab} />

      {(tab===0 || tab===1) && (
        <>
          <Toolbar left={<SearchInput placeholder="Search return, invoice, customer…" />} right={<><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All statuses</option><option>Pending inspection</option></select><Button variant="outline" size="sm">Export</Button></>} />
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Return</th><th className="px-4 py-3 text-left">Original</th><th className="px-4 py-3 text-left">Customer/Supplier</th><th className="px-4 py-3 text-left">Product</th><th className="px-4 py-3 text-center">Qty</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-left">Restock decision</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
                <tbody className="divide-y">
                  {(tab===0? returns.filter(r=>r.customer!=='— (Supplier)') : returns.filter(r=>r.customer==='— (Supplier)')).map(r=>(
                    <tr key={r.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-bold text-navy">{r.id}<div className="text-xs text-muted">{r.date}</div></td><td className="px-4 py-3 text-xs font-semibold">{r.original}</td><td className="px-4 py-3 text-xs">{r.customer}</td><td className="px-4 py-3"><div className="font-medium text-navy text-xs">{r.product}</div><div className="text-xs text-muted">{r.reason}</div></td><td className="px-4 py-3 text-center">{r.qty}</td><td className="px-4 py-3 text-right font-bold">{formatCurrency(r.amount)}</td><td className="px-4 py-3"><Badge variant={r.restock==='quarantine'?'warn': r.restock==='damaged'?'danger':'info'}>{r.restock.replace('_',' ')}</Badge></td><td className="px-4 py-3 text-center"><Badge variant={r.status==='completed'?'success': r.status==='approved'?'info':'warn'}>{r.status.replace('_',' ')}</Badge></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-muted">Every return creates linked stock ledger reversal + payment credit note + commission reversal + audit event. Original invoice is never edited.</div>
          </Card>
        </>
      )}

      {tab===2 && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy">Policy</div>
            <ul className="mt-3 space-y-2 text-sm list-disc pl-5 text-muted"><li>Return window: 7 days retail, 14 days wholesale (configurable)</li><li>Inspection required for restock; quarantine for pharma/bakery</li><li>Refund needs manager + accountant approval over ₦50k</li><li>Credit note auto-linked to invoice & payment allocation</li></ul>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Reason codes</div>
            <div className="mt-3 flex flex-wrap gap-2"><Badge>Wrong item</Badge><Badge>Damaged</Badge><Badge>Expired</Badge><Badge>Short delivery</Badge><Badge variant="danger">Quality fail</Badge><Badge>Customer cancel</Badge></div>
            <Button variant="outline" className="w-full mt-4">Manage reason codes</Button>
          </Card>
        </div>
      )}
    </div>
  )
}
