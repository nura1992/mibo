import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { Award, PhoneCall, TrendingUp, Users, Plus, ArrowRight } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'
import { FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer } from 'recharts'

export default function MarketerDashboard() {
  const store = useStore()
  const [showLead,setShowLead]=useState(false)
  const [leadForm,setLeadForm]=useState({name:'', phone:'', value:'850000', stage:'qualified', owner:'Ngozi Eze'})
  const leads = store.data.leads||[]
  const customers = store.data.customers||[]
  const entries = store.data.commissionEntries||[]
  const totalAttributed = leads.filter((l:any)=> l.stage==='negotiation' || l.stage==='proposal').reduce((s:any,l:any)=> s+l.value,0)
  const moveStage=(id:string, dir:1|-1)=>{
    const order=['qualified','proposal','negotiation','won']
    const cur = leads.find((l:any)=> l.id===id)
    if(!cur) return
    const idx = order.indexOf(cur.stage)
    const next = order[idx+dir]
    if(next) store.update('leads','id',id,{stage: next})
  }
  return (
    <DashboardShell role="Marketer" branch="Lekki Phase 1 • Till 02" title="Marketer — Assigned Pipeline & Commissions" subtitle="Manage your assigned customers/leads, move pipeline stages, log follow-ups and track commissions. No access to unrelated payroll/finance.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 bg-teal text-white"><div className="text-xs opacity-80 uppercase font-bold">Attributed sales • month</div><div className="text-2xl font-black mt-1">{formatCurrency(totalAttributed)}</div><div className="text-xs opacity-70">{leads.filter((l:any)=> l.stage==='won').length} won • rules applied</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Commission accrued</div><div className="text-2xl font-black text-navy mt-1">{formatCurrency(entries.reduce((s:any,e:any)=> s+e.amount,0))}</div><div className="text-xs text-muted">{entries.filter((e:any)=> e.status==='approved').length} approved • {entries.filter((e:any)=> e.status==='paid').length} paid</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Assigned leads</div><div className="text-2xl font-black text-navy mt-1">{leads.length}</div><div className="text-xs text-muted">{leads.filter((l:any)=> l.stage==='qualified').length} qualified • {leads.filter((l:any)=> l.stage==='proposal').length} proposals</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Conversion</div><div className="text-2xl font-black text-navy mt-1">33%</div><div className="text-xs text-muted">Qualified → won • attribution locked to you</div></Card>
      </div>

      <div className="flex gap-2"><Button onClick={()=> setShowLead(true)}><Plus size={14} className="mr-1"/> New lead</Button><Link to="/app/crm"><Button variant="outline">CRM →</Button></Link><Link to="/app/commissions"><Button variant="outline"><Award size={14} className="mr-1"/> Commission statement</Button></Link></div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Pipeline — Move stages</CardTitle><Badge variant="info">Drag-free • click arrows</Badge></CardHeader><CardContent>
          <div className="space-y-2">
            {leads.map((l:any)=><div key={l.id} className="p-3 rounded-xl border bg-white flex items-center justify-between">
              <div><div className="font-bold text-sm text-navy">{l.name}</div><div className="text-xs text-muted">{l.phone} • {formatCurrency(l.value)} • <Badge variant={l.stage==='qualified'?'info': l.stage==='proposal'?'warn':'success'} className="text-[10px]">{l.stage}</Badge></div><div className="text-xs text-muted">Owner {l.owner} • due {l.due}</div></div>
              <div className="flex flex-col gap-1"><Button size="sm" variant="outline" className="h-6 text-xs" onClick={()=> moveStage(l.id,-1)}>←</Button><Button size="sm" variant="outline" className="h-6 text-xs" onClick={()=> moveStage(l.id,1)}>→</Button></div>
            </div>)}
          </div>
          <div className="text-xs bg-soft border rounded-xl p-2 mt-3">Won → creates attributed sale → commission entry (accrued) → manager approve → payout • Return creates reversal</div>
        </CardContent></Card>

        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Assigned customers — Manage</CardTitle><Badge variant="success">{customers.length} assigned</Badge></CardHeader><CardContent className="space-y-2">
          {customers.map((c:any)=><div key={c.id} className="flex items-center gap-3 p-3 rounded-xl border hover:bg-soft">
            <div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{c.name.slice(0,2).toUpperCase()}</div>
            <div className="flex-1"><div className="text-sm font-bold text-navy">{c.name} • {c.segment}</div><div className="text-xs text-muted">{c.phone} • Receivable {formatCurrency(c.balance)}</div></div>
            <div className="flex gap-1"><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.pushToast({title:'Activity logged', desc:`Follow-up for ${c.name}`, variant:'success'})}><PhoneCall size={12}/> Log</Button><Button size="sm" className="h-7 text-xs" onClick={()=> store.audit('customer.visit', c.id, c.branch)}>Visit</Button></div>
          </div>)}
          <div className="grid grid-cols-2 gap-2 mt-2"><Button size="sm" onClick={()=> store.pushToast({title:'Follow-ups', desc:'7 due today — WhatsApp queued', variant:'info'})}>Follow-ups due (7)</Button><Button size="sm" variant="outline" onClick={()=> setShowLead(true)}>Add lead</Button></div>
        </CardContent></Card>
      </div>

      <Card className="p-4"><CardHeader className="p-0 pb-3"><CardTitle>Commissions — Accrual → approved → paid</CardTitle><Link to="/app/commissions"><Badge variant="info">Full statement →</Badge></Link></CardHeader><div className="overflow-auto">
        <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase text-muted"><tr><th className="px-3 py-2 text-left">Entry</th><th className="px-3 py-2 text-left">Sale / Customer</th><th className="px-3 py-2 text-right">Amount</th><th className="px-3 py-2 text-center">Status</th><th className="px-3 py-2"></th></tr></thead><tbody className="divide-y">
          {entries.map((e:any)=><tr key={e.id} className="hover:bg-soft/40"><td className="px-3 py-2 mono font-bold text-navy">{e.id}</td><td className="px-3 py-2 text-xs">{e.sale} • {e.customer} • {e.product}<div className="text-muted">{e.marketer} • {e.date}</div></td><td className="px-3 py-2 text-right font-bold">{formatCurrency(e.amount)}</td><td className="px-3 py-2 text-center"><Badge variant={e.status==='paid'?'success': e.status==='approved'?'info':'warn'}>{e.status}</Badge></td><td className="px-3 py-2 text-right">{e.status==='accrued' && <Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.update('commissionEntries','id',e.id,{status:'approved'})}>Approve</Button>}</td></tr>)}
        </tbody></table>
      </div></Card>

      <Modal open={showLead} onClose={()=> setShowLead(false)} title="New lead — assigned to you" footer={<><Button variant="outline" onClick={()=> setShowLead(false)}>Cancel</Button><Button onClick={()=>{ store.add('leads',{id:`LD-${Date.now().toString().slice(-4)}`, name: leadForm.name||'New Lead', phone: leadForm.phone||'0805 000 0000', value: Number(leadForm.value)||0, stage: leadForm.stage, owner: leadForm.owner, nextAction:'Qualify + quote', due: new Date().toISOString().slice(0,10)}); setShowLead(false)}}>Create lead</Button></>}>
        <div className="space-y-3"><div><Label>Company / Lead name</Label><Input value={leadForm.name} onChange={e=> setLeadForm({...leadForm, name:e.target.value})} placeholder="Grace Supermarket — Oshodi" /></div><div className="grid grid-cols-2 gap-3"><div><Label>Phone</Label><Input value={leadForm.phone} onChange={e=> setLeadForm({...leadForm, phone:e.target.value})} /></div><div><Label>Value (₦)</Label><Input value={leadForm.value} onChange={e=> setLeadForm({...leadForm, value:e.target.value})} /></div></div><div className="grid grid-cols-2 gap-3"><div><Label>Stage</Label><Select value={leadForm.stage} onChange={e=> setLeadForm({...leadForm, stage:e.target.value})}><option>qualified</option><option>proposal</option><option>negotiation</option></Select></div><div><Label>Owner</Label><Input value={leadForm.owner} onChange={e=> setLeadForm({...leadForm, owner:e.target.value})} /></div></div></div>
      </Modal>
    </DashboardShell>
  )
}
