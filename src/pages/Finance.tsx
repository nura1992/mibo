import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Tabs, Stat, Toolbar, SearchInput } from '../components/ui-extended'
import { paymentAttempts, cashbook } from '../data/mock-extended'
import { Wallet, Landmark, Receipt, RefreshCw, ArrowUpRight, ArrowDownRight, Shield, Building2 } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Finance() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Finance & Cash Management</h1>
          <p className="text-sm text-muted">Chart of accounts • Cashbook • Wallet ledger • Receivables/Payables • Bank rec • Tax • Journals • Period close — immutable posted</p>
        </div>
        <div className="flex gap-2"><Button variant="outline"><Receipt size={14} className="mr-1.5"/> Close period</Button><Button>New journal</Button></div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-5 bg-navy text-white">
          <div className="text-xs opacity-70 flex items-center gap-1"><Wallet size={12}/> Cash position</div>
          <div className="text-xl font-black mt-1">₦4,210,000</div>
          <div className="text-xs opacity-70">4 branches • 6 tills • Vault + tills</div>
        </Card>
        <Stat label="Receivables" value="₦3,420,000" sub="42 overdue • ₦1.2M >30d" />
        <Stat label="Payables" value="₦1,980,000" sub="Due 7d ₦420k" />
        <Stat label="Wallet ledger" value="₦620,000" sub="Not mutable balance • Moniepoint float" />
      </div>

      <Tabs tabs={['Overview','Payments','Cashbook','Banks & reconciliation','Journals']} active={tab} onChange={setTab} />

      {tab===0 && (
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 p-5">
            <div className="font-bold text-navy">Cashflow — Today</div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between p-3 bg-[#E6F7F4] border border-teal-100 rounded-xl"><span className="flex items-center gap-2"><ArrowUpRight size={14} className="text-teal"/> In — Sales & receipts</span><span className="font-black">₦1,132,000</span></div>
              <div className="flex justify-between p-3 bg-red-50 border border-red-200 rounded-xl"><span className="flex items-center gap-2"><ArrowDownRight size={14} className="text-danger"/> Out — Expenses & payouts</span><span className="font-black">₦342,000</span></div>
              <div className="flex justify-between p-3 bg-navy text-white rounded-xl font-black"><span>Net cashflow</span><span>₦790,000</span></div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Period</div>
            <div className="mt-3 text-sm"><div className="flex justify-between"><span>Fiscal: Jan–Dec 2026</span><Badge variant="success">Open</Badge></div><div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs">Posted transactions are immutable. Correct via reversal/credit note. Period close locks journal.</div></div>
            <Button variant="outline" className="w-full mt-4">View chart of accounts →</Button>
          </Card>
        </div>
      )}

      {tab===1 && (
        <>
          <Toolbar left={<><SearchInput placeholder="Search sale, merchantRef, provider…" /><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All providers</option><option>Moniepoint</option><option>Paystack</option><option>Flutterwave</option></select><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All statuses</option><option>succeeded</option><option>failed</option><option>unknown</option></select></>} right={<Button variant="outline" size="sm"><RefreshCw size={14} className="mr-1"/> Reconcile</Button>} />
          <Card>
            <div className="p-3 border-b flex justify-between"><div className="font-bold text-navy">Payment Attempts • Verified-only = paid</div><Badge variant="info">Dual-state: status ≠ settlement</Badge></div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Attempt</th><th className="px-4 py-3 text-left">Sale / Till / Terminal</th><th className="px-4 py-3 text-left">Provider / Channel</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-center">Status</th><th className="px-4 py-3 text-center">Settlement</th></tr></thead>
                <tbody className="divide-y">
                  {paymentAttempts.map(p=>(
                    <tr key={p.id} className="hover:bg-soft/40">
                      <td className="px-4 py-3"><div className="mono font-bold text-navy text-xs">{p.id}</div><div className="text-xs text-muted">{p.merchantRef}</div><div className="text-xs text-muted">Fee {formatCurrency(p.fee)}</div></td>
                      <td className="px-4 py-3 text-xs"><div className="font-medium text-navy">{p.sale} • {p.branch}</div><div className="text-muted">{p.till} • {p.terminal}</div><div className="text-muted">{p.verifiedAt}</div></td>
                      <td className="px-4 py-3 text-xs"><div className="font-medium">{p.provider}</div><div className="text-muted">{p.channel}</div></td>
                      <td className="px-4 py-3 text-right font-bold">{formatCurrency(p.amount)}</td>
                      <td className="px-4 py-3 text-center"><Badge variant={p.status==='succeeded'?'success': p.status==='failed'?'danger':'warn'}>{p.status}</Badge></td>
                      <td className="px-4 py-3 text-center"><Badge variant={p.settlement==='settled'?'success': p.settlement==='pending_settlement'?'info':'warn'}>{p.settlement.replace('_',' ')}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t grid md:grid-cols-3 gap-3 text-xs">
              <div className="p-2 bg-soft border rounded-lg"><span className="font-bold">Moniepoint flow:</span> push (minor unit) → awaiting_customer → webhook/lookup → verify amount/currency/ref → succeed → allocate.</div>
              <div className="p-2 bg-amber-50 border border-amber-200 rounded-lg"><span className="font-bold">Unknown:</span> keep pending, backoff query, manual reconcile — never duplicate charge.</div>
              <div className="p-2 bg-red-50 border border-red-200 rounded-lg"><span className="font-bold">Security:</span> HMAC verify, idempotency, replay protection, encrypted secrets.</div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Landmark size={16}/> Reconciliation</div>
            <div className="mt-4 grid md:grid-cols-3 gap-3">
              <div className="p-4 bg-[#E6F7F4] border border-teal-100 rounded-xl text-center"><div className="text-2xl font-black text-teal">42</div><div className="text-xs font-bold uppercase tracking-wide">Matched</div></div>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-center"><div className="text-2xl font-black text-amber">3</div><div className="text-xs font-bold uppercase tracking-wide">Unmatched</div></div>
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-center"><div className="text-2xl font-black text-danger">1</div><div className="text-xs font-bold uppercase tracking-wide">Amount mismatch</div></div>
            </div>
          </Card>
        </>
      )}

      {tab===2 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search cashbook…" />} right={<><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All accounts</option><option>Till 01 Cash</option><option>Operating</option></select><Button size="sm">New entry</Button></>} />
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-left">Account</th><th className="px-4 py-3 text-left">Category</th><th className="px-4 py-3 text-left">Description</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-right">Balance</th></tr></thead>
                <tbody className="divide-y">
                  {cashbook.map(c=>(
                    <tr key={c.id} className="hover:bg-soft/40"><td className="px-4 py-3 text-xs">{c.date}</td><td className="px-4 py-3 text-xs font-medium">{c.account}</td><td className="px-4 py-3"><Badge variant={c.type==='in'?'success':'danger'}>{c.category}</Badge></td><td className="px-4 py-3 text-xs">{c.desc} • {c.by}</td><td className={`px-4 py-3 text-right font-bold ${c.amount>0? 'text-teal':'text-danger'}`}>{formatCurrency(c.amount)}</td><td className="px-4 py-3 text-right font-bold">{formatCurrency(c.balance)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {tab===3 && (
        <div className="grid lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Building2 size={16}/> Bank statements</div>
            <div className="mt-3 p-3 border rounded-xl flex justify-between text-sm"><span>GTB • 0123456789 • Import 2026-12-29</span><Badge variant="info">2 unmatched</Badge></div>
            <Button variant="outline" className="w-full mt-3">Auto-match provider settlements → bank credits</Button>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Shield size={16}/> Accounting guardrails</div>
            <ul className="mt-3 text-sm list-disc pl-5 text-muted space-y-1"><li>Ledger-first: every credit/debit has ref, actor, idempotency, reversal link</li><li>Posted = immutable; draft editable with permission</li><li>Multi-currency with explicit FX rate + date</li><li>Tax inclusive/exclusive configurable per product/category</li></ul>
          </Card>
        </div>
      )}

      {tab===4 && (
        <Card className="p-5">
          <div className="font-bold text-navy">Journal entries</div>
          <div className="mt-3 overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">Journal</th><th className="px-4 py-2 text-left">Particulars</th><th className="px-4 py-2 text-right">Debit</th><th className="px-4 py-2 text-right">Credit</th></tr></thead>
            <tbody className="divide-y"><tr><td className="px-4 py-2 mono">JE-1021</td><td className="px-4 py-2">Sales revenue vs receivable</td><td className="px-4 py-2 text-right">₦42,500</td><td className="px-4 py-2 text-right">₦42,500</td></tr></tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
