import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Stat, Tabs, Toolbar, SearchInput } from '../components/ui-extended'
import { commissionRules, commissionEntries } from '../data/mock-extended'
import { Users, Wallet, TrendingUp, RefreshCcw, AlertTriangle } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Commissions() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Commissions & Sales Team</h1>
          <p className="text-sm text-muted">Marketer attribution • Rules by product/category/branch • Accrual → Approval → Payout • Reversal on returns</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Commission statement</Button>
          <Button>New rule</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Accrued (unpaid)" value="₦342,600" sub="42 entries • This month" icon={<Wallet size={12}/>} trend="+8.2% vs last month" />
        <Stat label="Approved to pay" value="₦186,400" sub="18 entries • Awaiting payout" icon={<TrendingUp size={12}/>} />
        <Stat label="Paid this month" value="₦624,000" sub="62 entries • Reconciled" icon={<Users size={12}/>} />
        <Stat label="Reversals" value="₦12,800" sub="3 returned sales • auto" icon={<RefreshCcw size={12}/>} />
      </div>

      <Tabs tabs={['Marketer overview','Rules','Entries & payouts']} active={tab} onChange={setTab} />

      {tab===0 && (
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <div className="p-4 border-b font-bold text-navy">Marketer leaderboard — Dec 2026</div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Marketer</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-right">Sales attributed</th><th className="px-4 py-3 text-right">Commission</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
                <tbody className="divide-y">
                  <tr className="hover:bg-soft/40"><td className="px-4 py-3 font-semibold text-navy">Ngozi Eze</td><td className="px-4 py-3 text-xs">Lekki Phase 1</td><td className="px-4 py-3 text-right font-bold">₦1,420,000</td><td className="px-4 py-3 text-right font-black text-teal">₦52,400</td><td className="px-4 py-3 text-center"><Badge variant="warn">2 pending approval</Badge></td></tr>
                  <tr className="hover:bg-soft/40"><td className="px-4 py-3 font-semibold text-navy">Ayo Mensah</td><td className="px-4 py-3 text-xs">Ikeja Mall</td><td className="px-4 py-3 text-right font-bold">₦890,000</td><td className="px-4 py-3 text-right font-black text-navy">₦31,200</td><td className="px-4 py-3 text-center"><Badge variant="success">paid</Badge></td></tr>
                  <tr className="hover:bg-soft/40"><td className="px-4 py-3 font-semibold text-navy">Kelechi N.</td><td className="px-4 py-3 text-xs">Yaba Outlet</td><td className="px-4 py-3 text-right font-bold">₦410,000</td><td className="px-4 py-3 text-right font-black text-navy">₦18,400</td><td className="px-4 py-3 text-center"><Badge variant="info">accrued</Badge></td></tr>
                </tbody>
              </table>
            </div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Attribution model</div>
            <p className="text-xs text-muted mt-1">Sale line → marketer link at checkout. Customer assignment rules with branch scope. Self-attribution blocked if manager policy forbids.</p>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs">
              <div className="font-bold text-amber-800 flex items-center gap-1"><AlertTriangle size={12}/> Reversal on returns</div>
              <div className="text-muted mt-1">If a sale is returned/exchanged, the linked commission is auto-reversed with reason, approval, and audit.</div>
            </div>
            <Button variant="outline" className="w-full mt-4">View attribution log</Button>
          </Card>
        </div>
      )}

      {tab===1 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search rules…" />} right={<Button size="sm">New rule builder</Button>} />
          <div className="grid md:grid-cols-3 gap-4">
            {commissionRules.map(r=>(
              <Card key={r.id} className="p-5">
                <div className="flex justify-between"><Badge>{r.branch}</Badge><Badge variant={r.status==='active'?'success':'muted'}>{r.status}</Badge></div>
                <div className="font-bold text-navy mt-3">{r.name}</div>
                <div className="text-xs text-muted mt-1">{r.scope} • {r.product}</div>
                <div className="mt-3 p-2 bg-soft border rounded-xl flex justify-between"><span className="text-xs text-muted">Rate</span><span className="font-black text-teal">{r.rate}</span></div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab===2 && (
        <Card>
          <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy">Commission entries — Ledger</div><Badge variant="info">Reversals linked to returns</Badge></div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Entry</th><th className="px-4 py-3 text-left">Marketer</th><th className="px-4 py-3 text-left">Sale → Product</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
              <tbody className="divide-y">
                {commissionEntries.map(e=>(
                  <tr key={e.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-semibold text-navy">{e.id}</td><td className="px-4 py-3 font-medium">{e.marketer}</td><td className="px-4 py-3"><div className="font-medium text-navy text-xs">{e.sale} → {e.product}</div><div className="text-xs text-muted">{e.customer}</div></td><td className="px-4 py-3 text-right font-bold">{formatCurrency(e.amount)}</td><td className="px-4 py-3 text-xs text-muted">{e.date}</td><td className="px-4 py-3 text-center"><Badge variant={e.status==='paid'?'success': e.status==='approved'?'info':'warn'}>{e.status}</Badge></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t flex gap-2 justify-end"><Button variant="outline">Export statements</Button><Button>Run payout batch</Button></div>
        </Card>
      )}
    </div>
  )
}
