import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { AlertTriangle, Banknote, ShieldCheck, Plus, Search } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function AccountantDashboard() {
  const store = useStore()
  const [showInvoice,setShowInvoice]=useState(false)
  const [showJournal,setShowJournal]=useState(false)
  const [showCashbook,setShowCashbook]=useState(false)
  const [invoiceForm,setInvoiceForm]=useState({customer:'Bulk Mart Ltd', amount:'312000', due:'2026-12-30'})
  const [journalForm,setJournalForm]=useState({desc:'Correction — sales vs receivable', debit:'42500', credit:'42500'})
  const [cashForm,setCashForm]=useState({account:'Till 01 Cash', type:'out', category:'Expense', desc:'Diesel', amount:'45000'})
  const receivables = store.data.receivables||[]
  const payments = store.data.payments||[]
  const cashbook = store.data.cashbook||[]
  const totalReceiv = receivables.reduce((s:any,r:any)=> s+(r.balance||0),0)
  const totalPayable = (store.data.suppliers||[]).reduce((s:any,sup:any)=> s+(sup.payables||0),0)
  return (
    <DashboardShell role="Accountant" branch="Ikeja Mall • Till 01" title="Accountant — Invoices, Reconciliation & Journals" subtitle="Manage receivables/payables, cashbook, banks and journals. Immutable posted — correct via reversals only, every edit audited.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-l-4 border-l-navy"><div className="text-xs font-bold uppercase text-muted">Receivables</div><div className="text-2xl font-black text-navy mt-1">{formatCurrency(totalReceiv)}</div><div className="text-xs text-muted">{receivables.length} invoices • {receivables.filter((r:any)=> r.aging==='60+').length} 60+ days</div></Card>
        <Card className="p-5 border-l-4 border-l-danger"><div className="text-xs font-bold uppercase text-muted">Payables</div><div className="text-2xl font-black text-navy mt-1">{formatCurrency(totalPayable)}</div><div className="text-xs text-muted">Suppliers • import from Procurement</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Unreconciled</div><div className="text-2xl font-black text-amber mt-1">{payments.filter((p:any)=>p.settlement!=='settled').length}</div><div className="text-xs text-muted">Bank + provider exceptions</div></Card>
        <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70 flex items-center gap-2"><Banknote size={12}/> Cash position</div><div className="text-xl font-black mt-1">₦4.21M</div><div className="text-xs opacity-60">Vault + tills • till-scoped float</div></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Button onClick={()=> setShowInvoice(true)}><Plus size={14} className="mr-1"/> New invoice</Button>
        <Button variant="outline" onClick={()=> setShowCashbook(true)}><Plus size={14} className="mr-1"/> Cashbook entry</Button>
        <Button variant="outline" onClick={()=> setShowJournal(true)}><Plus size={14} className="mr-1"/> New journal</Button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-7"><CardHeader><CardTitle>Receivables — Manage invoices & collections</CardTitle><Badge variant="danger">{receivables.length} invoices</Badge></CardHeader><CardContent className="space-y-2">
          <div className="overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Invoice</th><th className="px-3 py-2 text-left">Customer</th><th className="px-3 py-2 text-right">Balance</th><th className="px-3 py-2 text-left">Due</th><th className="px-3 py-2 text-center">Aging</th><th></th></tr></thead><tbody className="divide-y">
              {receivables.map((r:any)=><tr key={r.invoice} className="hover:bg-soft/40"><td className="px-3 py-2 mono font-bold text-navy">{r.invoice}</td><td className="px-3 py-2 text-xs">{r.customer}<div className="text-muted">{formatCurrency(r.total)} • paid {formatCurrency(r.paid||0)}</div></td><td className="px-3 py-2 text-right font-black text-danger">{formatCurrency(r.balance)}</td><td className="px-3 py-2 text-xs">{r.due}</td><td className="px-3 py-2 text-center"><Badge variant={r.aging==='current'?'success': r.aging==='31-60'?'warn':'danger'}>{r.aging}</Badge></td><td className="px-3 py-2 text-right"><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> { store.update('receivables','invoice',r.invoice,{paid: r.total, balance:0, aging:'paid'}); store.pushToast({title:'Collected', desc:`${r.invoice} • ${formatCurrency(r.balance)}`, variant:'success'})}}>Collect</Button></td></tr>)}
            </tbody></table>
          </div>
          <div className="flex gap-2"><Button size="sm" variant="outline" onClick={()=> store.pushToast({title:'Statements sent', desc:`${receivables.length} WhatsApp reminders queued`, variant:'success'})}>WhatsApp reminders</Button><Link to="/app/crm"><Button size="sm" variant="ghost">Open CRM debt view →</Button></Link></div>
        </CardContent></Card>
        <Card className="col-span-12 xl:col-span-5"><CardHeader><CardTitle>Payment attempts — Dual-state</CardTitle><Badge variant="info">Verified-only = paid</Badge></CardHeader><CardContent className="space-y-2">
          {payments.slice(0,3).map((p:any)=><div key={p.id} className="p-3 rounded-xl border flex justify-between gap-3">
            <div><div className="font-mono font-bold text-xs text-navy">{p.id} • {p.merchantRef}</div><div className="text-xs">{p.provider} • {p.channel} • {formatCurrency(p.amount)}</div><div className="text-xs text-muted">{p.branch} • {p.till}</div></div>
            <div className="text-right space-y-1"><Badge variant={p.status==='succeeded'?'success':p.status==='failed'?'danger':'warn'}>{p.status}</Badge><div><Badge variant={p.settlement==='settled'?'success':'warn'} className="text-[10px]">{p.settlement}</Badge></div><Button size="sm" variant="outline" className="h-6 text-[11px]" onClick={()=> store.update('payments','id',p.id,{settlement:'settled'})}>Mark settled</Button></div>
          </div>)}
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs">Never mark unknown as success without webhook/HMAC verify + amount/currency/ref check + idempotency.</div>
        </CardContent></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 xl:col-span-7"><CardHeader><CardTitle>Cashbook — Manage entries</CardTitle><Button size="sm" onClick={()=> setShowCashbook(true)}><Plus size={12} className="mr-1"/> Entry</Button></CardHeader><CardContent>
          <div className="overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Date</th><th className="px-3 py-2 text-left">Account</th><th className="px-3 py-2 text-left">Desc</th><th className="px-3 py-2 text-right">Amount</th><th className="px-3 py-2 text-right">Balance</th></tr></thead><tbody className="divide-y">
              {cashbook.slice(0,5).map((c:any)=><tr key={c.id} className="hover:bg-soft/40"><td className="px-3 py-2 text-xs">{c.date}</td><td className="px-3 py-2 text-xs font-medium">{c.account}</td><td className="px-3 py-2 text-xs">{c.desc} • {c.by}</td><td className={`px-3 py-2 text-right font-bold ${c.amount>0?'text-teal':'text-danger'}`}>{formatCurrency(c.amount)}</td><td className="px-3 py-2 text-right font-bold">{formatCurrency(c.balance)}</td></tr>)}
            </tbody></table>
          </div>
        </CardContent></Card>
        <Card className="col-span-12 xl:col-span-5 p-5"><div className="font-bold text-navy flex items-center gap-2"><ShieldCheck size={16}/> Accounting guardrails</div><ul className="mt-3 text-xs text-muted list-disc pl-5 space-y-1"><li>Ledger-first • immutable posted • reversal via credit note</li><li>Multi-currency + FX rate • Tax inclusive/exclusive per category</li><li>Period close locks journal — needs owner + accountant approve</li><li>All exports watermarked + audit-logged</li></ul><Button variant="outline" className="w-full mt-4" onClick={()=> store.pushToast({title:'Period close requested', desc:'Dec 2026 • awaiting approvals', variant:'info'})}>Request period close</Button></Card>
      </div>

      <Modal open={showInvoice} onClose={()=> setShowInvoice(false)} title="New invoice — receivable" footer={<><Button variant="outline" onClick={()=> setShowInvoice(false)}>Cancel</Button><Button onClick={()=>{ store.add('receivables',{invoice:`INV-${88200+Math.floor(Math.random()*100)}`, customer: invoiceForm.customer, total: Number(invoiceForm.amount), paid:0, balance: Number(invoiceForm.amount), due: invoiceForm.due, aging:'current', days:0}); setShowInvoice(false)}}>Create invoice</Button></>}>
        <div className="space-y-3"><div><Label>Customer</Label><Input value={invoiceForm.customer} onChange={e=> setInvoiceForm({...invoiceForm, customer:e.target.value})} /></div><div><Label>Amount (₦)</Label><Input value={invoiceForm.amount} onChange={e=> setInvoiceForm({...invoiceForm, amount:e.target.value})} /></div><div><Label>Due date</Label><Input type="date" value={invoiceForm.due} onChange={e=> setInvoiceForm({...invoiceForm, due:e.target.value})} /></div><div className="text-xs bg-soft border rounded-xl p-3">Receivable = SUM(invoices) - SUM(allocations) - credit notes • Overdue triggers manager approval on credit sale</div></div>
      </Modal>
      <Modal open={showCashbook} onClose={()=> setShowCashbook(false)} title="Cashbook entry — idempotent" footer={<><Button variant="outline" onClick={()=> setShowCashbook(false)}>Cancel</Button><Button onClick={()=>{ store.add('cashbook',{id:`CB-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0,10), account: cashForm.account, type: cashForm.type, category: cashForm.category, desc: cashForm.desc, amount: cashForm.type==='out'? -Number(cashForm.amount): Number(cashForm.amount), balance: 420000, by:'You'}); setShowCashbook(false)}}>Post entry</Button></>}>
        <div className="space-y-3"><div className="grid grid-cols-2 gap-3"><div><Label>Account</Label><Select value={cashForm.account} onChange={e=> setCashForm({...cashForm, account:e.target.value})}><option>Till 01 Cash</option><option>Operating Account</option><option>Vault</option></Select></div><div><Label>Type</Label><Select value={cashForm.type} onChange={e=> setCashForm({...cashForm, type:e.target.value})}><option value="in">In</option><option value="out">Out</option></Select></div></div><div><Label>Description</Label><Input value={cashForm.desc} onChange={e=> setCashForm({...cashForm, desc:e.target.value})} /></div><div><Label>Amount</Label><Input value={cashForm.amount} onChange={e=> setCashForm({...cashForm, amount:e.target.value})} /></div></div>
      </Modal>
      <Modal open={showJournal} onClose={()=> setShowJournal(false)} title="Journal entry — double-entry" footer={<><Button variant="outline" onClick={()=> setShowJournal(false)}>Cancel</Button><Button onClick={()=>{ store.audit('journal.create', journalForm.desc); setShowJournal(false); store.pushToast({title:'Journal posted', variant:'success'})}}>Post journal</Button></>}>
        <div className="space-y-3"><div><Label>Particulars</Label><Input value={journalForm.desc} onChange={e=> setJournalForm({...journalForm, desc:e.target.value})} /></div><div className="grid grid-cols-2 gap-3"><div><Label>Debit (₦)</Label><Input value={journalForm.debit} onChange={e=> setJournalForm({...journalForm, debit:e.target.value})} /></div><div><Label>Credit (₦)</Label><Input value={journalForm.credit} onChange={e=> setJournalForm({...journalForm, credit:e.target.value})} /></div></div><div className="text-xs bg-soft border rounded-xl p-2">Debit = Credit • Posted journal is immutable • Correction requires reversal journal</div></div>
      </Modal>
    </DashboardShell>
  )
}
