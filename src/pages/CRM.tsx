import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Tabs, Stat, Toolbar, SearchInput } from '../components/ui-extended'
import { customers } from '../data/mock'
import { leads, receivablesAging } from '../data/mock-extended'
import { Phone, Users, TrendingUp, Mail, MessageSquare, Gift, AlertTriangle, Calendar, Star } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function CRM() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Customers & CRM</h1>
          <p className="text-sm text-muted">Profile • Contacts • Addresses • Segments • History • Loyalty • Credit & debt ledger • Tasks • Service notes</p>
        </div>
        <div className="flex gap-2"><Button variant="outline">Import customers</Button><Button>New customer</Button></div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Customers" value="1,342" sub="48 wholesale • 1,294 retail" icon={<Users size={12}/>} />
        <Stat label="Receivables" value="₦3.42M" sub="42 overdue • ₦1.2M >30d" icon={<TrendingUp size={12}/>} />
        <Stat label="Loyalty members" value="892" sub="₦42k points liability" icon={<Gift size={12}/>} />
        <Stat label="Leads" value="18" sub="5 qualified • 2 proposals" icon={<Star size={12}/>} />
      </div>

      <Tabs tabs={['Customers','Leads & pipeline','Debt & statements','Loyalty & segments']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar left={<><SearchInput placeholder="Search customers by name, phone, segment…" /><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All segments</option><option>Retail</option><option>Wholesale</option><option>Pharmacy</option></select></>} right={<Button variant="outline" size="sm">Debt ageing report</Button>} />
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
                  <tr><th className="px-4 py-3 text-left">Customer</th><th className="px-4 py-3 text-left">Phone / Contact</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-left">Segment</th><th className="px-4 py-3 text-right">Balance</th><th className="px-4 py-3 text-right">Credit</th><th className="px-4 py-3 text-center">Risk</th></tr>
                </thead>
                <tbody className="divide-y">
                  {customers.map(c=>(
                    <tr key={c.id} className="hover:bg-soft/40">
                      <td className="px-4 py-3"><div className="font-semibold text-navy flex items-center gap-1">{c.name} {c.segment==='Wholesale' && <Star size={10} className="text-amber"/>}</div><div className="text-xs text-muted mono">{c.id}</div></td>
                      <td className="px-4 py-3 flex items-center gap-1.5"><Phone size={12} className="text-muted"/> <span>{c.phone}</span></td>
                      <td className="px-4 py-3 text-xs">{c.branch}</td>
                      <td className="px-4 py-3"><Badge variant="muted">{c.segment}</Badge></td>
                      <td className={`px-4 py-3 text-right font-bold ${c.balance>0? 'text-danger':'text-navy'}`}>{formatCurrency(c.balance)}</td>
                      <td className="px-4 py-3 text-right text-muted">{formatCurrency(c.creditLimit)}</td>
                      <td className="px-4 py-3 text-center">{c.balance > c.creditLimit*0.8 ? <Badge variant="danger">High</Badge> : c.balance>0 ? <Badge variant="warn">Watch</Badge> : <Badge variant="success">Clear</Badge>}</td>
                    </tr>
                  ))}
                  <tr className="hover:bg-soft/40"><td className="px-4 py-3"><div className="font-semibold text-navy">Grace Supermarket</div><div className="text-xs text-muted mono">C-005</div></td><td className="px-4 py-3">0805 300 4001</td><td className="px-4 py-3 text-xs">Ikeja Mall</td><td className="px-4 py-3"><Badge variant="muted">Wholesale</Badge></td><td className="px-4 py-3 text-right font-bold text-danger">₦142,000</td><td className="px-4 py-3 text-right">₦200,000</td><td className="px-4 py-3 text-center"><Badge variant="warn">Watch</Badge></td></tr>
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-muted">Credit check at checkout: if credit limit / overdue → manager approval. Receivable = SUM(invoices) - SUM(allocations) - credit notes. Unallocated cash stays unapplied.</div>
          </Card>
        </>
      )}

      {tab===1 && (
        <Card>
          <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy">Sales pipeline</div><Button size="sm">New lead</Button></div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Lead</th><th className="px-4 py-3 text-left">Phone</th><th className="px-4 py-3 text-right">Value</th><th className="px-4 py-3 text-left">Stage</th><th className="px-4 py-3 text-left">Owner</th><th className="px-4 py-3 text-left">Next action</th></tr></thead>
              <tbody className="divide-y">
                {leads.map(l=>(
                  <tr key={l.id} className="hover:bg-soft/40"><td className="px-4 py-3 font-medium text-navy">{l.name}<div className="text-xs text-muted mono">{l.id}</div></td><td className="px-4 py-3 text-xs">{l.phone}</td><td className="px-4 py-3 text-right font-bold">{formatCurrency(l.value)}</td><td className="px-4 py-3"><Badge variant={l.stage==='qualified'?'info': l.stage==='proposal'?'warn':'muted'}>{l.stage}</Badge></td><td className="px-4 py-3 text-xs">{l.owner}</td><td className="px-4 py-3 text-xs">{l.nextAction}<div className="text-muted">Due {l.due}</div></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab===2 && (
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <div className="p-4 border-b font-bold text-navy">Debt ageing — Receivables ledger</div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">Invoice</th><th className="px-4 py-2 text-left">Customer</th><th className="px-4 py-2 text-right">Balance</th><th className="px-4 py-2 text-left">Due</th><th className="px-4 py-2 text-center">Aging</th></tr></thead>
                <tbody className="divide-y">
                  {receivablesAging.map(r=>(
                    <tr key={r.invoice} className="hover:bg-soft/40"><td className="px-4 py-2 mono font-bold text-navy">{r.invoice}</td><td className="px-4 py-2 text-xs">{r.customer}<div className="text-muted">{formatCurrency(r.total)} • paid {formatCurrency(r.paid)}</div></td><td className="px-4 py-2 text-right font-bold text-danger">{formatCurrency(r.balance)}</td><td className="px-4 py-2 text-xs">{r.due}</td><td className="px-4 py-2 text-center"><Badge variant={r.aging==='current'?'success': r.aging==='31-60'?'warn':'danger'}>{r.aging} {r.days? `• ${r.days}d`:''}</Badge></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t flex gap-2"><Button size="sm" variant="outline"><MessageSquare size={12} className="mr-1"/> WhatsApp reminder</Button><Button size="sm" variant="outline"><Mail size={12} className="mr-1"/> Email statement</Button></div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Calendar size={16}/> Statement preview</div>
            <div className="mt-3 text-xs bg-soft border rounded-xl p-3 mono leading-6">
             Bulk Mart Ltd • C-001<br/>Outstanding: ₦342,000<br/>INV-88419 ₦312,000 • Due 2026-12-30 • Unallocated: ₦0<br/>INV-88300 ₦30,000 • Due 2027-01-05
            </div>
            <Button className="w-full mt-3">Send statement</Button>
            <div className="mt-3 p-3 bg-navy text-white rounded-xl text-xs">Follow-ups: tasks, complaints, service notes, marketing attribution — all tenant scoped, consent logged.</div>
          </Card>
        </div>
      )}

      {tab===3 && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy">Loyalty</div>
            <div className="mt-3 text-sm"><div className="flex justify-between"><span>Points earned today</span><span className="font-bold">1,240</span></div><div className="flex justify-between"><span>Redemptions</span><span className="font-bold">₦2,400</span></div><div className="flex justify-between border-t pt-2 mt-2"><span>Liability</span><span className="font-black">₦42k</span></div></div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Segments</div>
            <div className="mt-3 flex flex-wrap gap-2"><Badge>Wholesale (48)</Badge><Badge>Retail (1,294)</Badge><Badge variant="info">Pharmacy (88)</Badge><Badge variant="warn">Debt risk (42)</Badge></div>
          </Card>
        </div>
      )}
    </div>
  )
}
