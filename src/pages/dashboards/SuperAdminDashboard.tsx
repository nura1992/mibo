import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { Server, ShieldCheck, Users, Plus, Lock, AlertTriangle } from 'lucide-react'

export default function SuperAdminDashboard() {
  const store = useStore()
  const [showTenant,setShowTenant]=useState(false)
  const [tenantForm,setTenantForm]=useState({name:'', plan:'Growth', domain:''})
  const branches = store.data.branches||[]
  const tenants = [
    { id:'TN-001', name:'Bulk Mart Ikeja', plan:'Growth', mrr:45000, branches: branches.length, users:14, status:'active', domain:'bulkmart.ng' },
    { id:'TN-002', name:'PharmCare Yaba', plan:'Growth', mrr:18000, branches:1, users:7, status:'grace', domain:'pharmcare.ng' },
    { id:'TN-003', name:'Lekki Boutique', plan:'Starter', mrr:9000, branches:1, users:3, status:'active', domain:'lekkiboutique.ng' },
    ...branches.slice(4).map((b:any)=> ({id:`TN-${b.id}`, name: b.name, plan:'Starter', mrr:9000, branches:1, users: b.staff||2, status:'active', domain:`${b.code.toLowerCase()}.mibo.ng`})),
  ]
  return (
    <DashboardShell role="Super Admin" branch="Ikeja Mall • Till 01" title="Platform Super Admin — SaaS Health & Tenants" subtitle="Manage tenants, plans, subscriptions, support access, feature flags, health and abuse. No default unrestricted tenant data — support is time-bound, reason-coded and audit-logged.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Active tenants</div><div className="text-2xl font-black text-navy mt-1">{tenants.length} <span className="text-sm font-normal text-teal">+{branches.length} local</span></div><div className="text-xs text-muted">MRR ₦{(tenants.reduce((s:any,t:any)=> s+t.mrr,0)/1000).toFixed(0)}k • Churn 2.1%</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Uptime</div><div className="text-2xl font-black text-navy mt-1">99.95%</div><div className="text-xs text-muted">Webhooks 98.2% • p95 180ms</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">Abuse / grace</div><div className="text-2xl font-black text-navy mt-1">{tenants.filter(t=> t.status==='grace').length} flagged</div><div className="text-xs text-muted">Grace → restricted in 3d</div></Card>
        <Card className="p-5 bg-navy text-white flex items-center gap-3"><Lock size={18} className="opacity-60"/><div><div className="text-xs opacity-70">Support audit</div><div className="text-sm font-bold">{(store.data.audit||[]).length} events • 0 violations</div></div></Card>
      </div>

      <Card className="p-3 flex flex-wrap gap-2 bg-soft"><Button onClick={()=> setShowTenant(true)}><Plus size={14} className="mr-1"/> Provision tenant</Button><Button variant="outline" onClick={()=> store.pushToast({title:'Feature flags', desc:'Growth • 5 branches • API 50k/d', variant:'info'})}>Feature flags</Button><Button variant="outline" onClick={()=> store.pushToast({title:'Health check', desc:'All regions green', variant:'success'})}>Run health check</Button><Link to="/app/audit"><Button variant="outline">Audit log →</Button></Link></Card>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-8"><CardHeader><CardTitle>Tenants — Provision, suspend, billing</CardTitle><Badge variant="info">SaaS</Badge></CardHeader><CardContent className="space-y-2">
          {tenants.map(t=><div key={t.id} className="p-3 rounded-xl border flex items-center justify-between bg-white">
            <div><div className="font-bold text-sm text-navy">{t.name} <span className="text-muted font-normal">• {t.id} • {t.domain}</span></div><div className="text-xs text-muted">{t.plan} • {t.branches} branch • {t.users} users • MRR ₦{t.mrr.toLocaleString()}</div></div>
            <div className="flex gap-2 items-center"><Badge variant={t.status==='active'?'success':'warn'}>{t.status}</Badge><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.audit('tenant.support_access', t.id, t.name)}>Support access (audit)</Button><Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.pushToast({title: t.status==='active'?'Suspended':'Restored', desc: t.name, variant: t.status==='active'?'warn':'success'})}>{t.status==='active'?'Suspend':'Restore'}</Button></div>
          </div>)}
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-4"><CardHeader><CardTitle>Service health</CardTitle><Badge variant="success">Healthy</Badge></CardHeader><CardContent className="space-y-2">
          <div className="flex justify-between p-2.5 border rounded-xl"><span className="text-sm flex items-center gap-2"><Server size={14}/> API p95</span><span className="font-bold text-teal">180ms</span></div>
          <div className="flex justify-between p-2.5 border rounded-xl"><span className="text-sm flex items-center gap-2"><ShieldCheck size={14}/> Webhooks delivered</span><span className="font-bold text-teal">98.2%</span></div>
          <div className="flex justify-between p-2.5 border rounded-xl"><span className="text-sm flex items-center gap-2"><AlertTriangle size={14}/> Abuse queue</span><span className="font-bold text-amber">2 pending</span></div>
          <div className="text-xs bg-soft border rounded-xl p-3">Offsite backups • TLS/WAF • RLS + composite FKs • DAST + pen-test scheduled • Secrets in vault with rotation</div>
        </CardContent></Card>
      </div>

      <Modal open={showTenant} onClose={()=> setShowTenant(false)} title="Provision tenant — SaaS" footer={<><Button variant="outline" onClick={()=> setShowTenant(false)}>Cancel</Button><Button onClick={()=>{ store.add('branches',{id:`BR-${Date.now().toString().slice(-3)}`, name: tenantForm.name, code: tenantForm.domain.slice(0,3).toUpperCase()||'NEW', manager:'Owner', staff:1, tills:1, warehouse:`WH-${tenantForm.domain.slice(0,3).toUpperCase()}`, address:'New tenant • onboarding required', status:'active', salesToday:0}); store.pushToast({title:'Tenant provisioned', desc:`${tenantForm.name} • ${tenantForm.plan}`, variant:'success'}); setShowTenant(false)}}>Provision</Button></>}>
        <div className="space-y-3"><div><Label>Business name</Label><Input value={tenantForm.name} onChange={e=> setTenantForm({...tenantForm, name:e.target.value})} placeholder="Bulk Mart Ibadan" /></div><div className="grid grid-cols-2 gap-3"><div><Label>Plan</Label><Select value={tenantForm.plan} onChange={e=> setTenantForm({...tenantForm, plan:e.target.value})}><option>Starter</option><option>Growth</option><option>Scale</option><option>Enterprise</option></Select></div><div><Label>Domain</Label><Input value={tenantForm.domain} onChange={e=> setTenantForm({...tenantForm, domain:e.target.value})} placeholder="bulkmart-ibadan.mibo.ng" /></div></div><div className="text-xs bg-soft border rounded-xl p-3">Creates tenant → subscription → owner user → onboarding email • Isolated by tenant_id + RLS • Grace 14d on payment fail</div></div>
      </Modal>
    </DashboardShell>
  )
}
