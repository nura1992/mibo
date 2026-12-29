import { useState } from 'react'
import { Card, Button, Input, Label, Badge } from '../components/ui'
import { Tabs, Stat } from '../components/ui-extended'
import { planEntitlements } from '../data/mock-extended'
import { Building2, CreditCard, Shield, Key, Plug, Smartphone, Globe, Database, Lock } from 'lucide-react'

export default function SettingsPage() {
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5 max-w-[1200px]">
      <h1 className="text-[22px] font-black text-navy">Settings & Platform</h1>
      <p className="text-sm text-muted">Business profile • Industry template • Branches • Users/RBAC • Plans • Payment connections • Hardware • Architecture</p>

      <Tabs tabs={['Business & branches','Users & RBAC','Subscription','Integrations','Hardware & offline','Security & architecture']} active={tab} onChange={setTab} />

      {tab===0 && (
        <div className="grid lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Building2 size={16}/> Business profile</div>
            <div className="mt-4 grid md:grid-cols-2 gap-3">
              <div><Label>Business name</Label><Input defaultValue="Bulk Mart Ikeja" /></div>
              <div><Label>Industry template</Label><select className="w-full px-3.5 py-2.5 bg-white border rounded-xl text-sm"><option>Retail / Supermarket</option><option>Pharmacy</option><option>Bakery</option></select></div>
              <div><Label>Currency</Label><Input defaultValue="NGN — Nigerian Naira" /></div>
              <div><Label>Timezone</Label><Input defaultValue="Africa/Lagos (WAT)" /></div>
              <div className="md:col-span-2"><Label>Business domain</Label><Input defaultValue="bulkmart.manab-ibo.ng" /></div>
            </div>
            <Button className="mt-4">Save profile</Button>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Branches / warehouses / tills</div>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Ikeja Mall • MAIN-IKE • 3 tills</span><Badge>4 branches</Badge></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Tills: Till 01 (LA-POS-8821), Till 02, Tablet 02</span><Badge variant="success">active</Badge></div>
            </div>
            <Button variant="outline" className="w-full mt-3">Manage hierarchy →</Button>
          </Card>
        </div>
      )}

      {tab===1 && (
        <div className="grid lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy">Roles & permissions — RBAC</div>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-soft rounded-lg"><span>Owner — all * + approvals + audit</span><Badge>1</Badge></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Manager — branch ops + limited approvals</span><span className="text-muted">4</span></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Cashier — pos, own shift, receipt</span><span className="text-muted">6</span></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Accountant — invoice, reconcile, no payroll</span><span className="text-muted">2</span></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Warehouse/Inventory — receipt, transfer, count</span><span className="text-muted">3</span></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Marketer — customers/leads + commission</span><span className="text-muted">2</span></div>
            </div>
            <div className="mt-3 p-3 bg-navy text-white rounded-xl text-xs">Permissions: action + resource (e.g., inventory.adjust, sale.refund, payroll.approve). Deny-by-default + server + object checks. Scoped to branch/dept/resource.</div>
            <Button variant="outline" className="w-full mt-3">Open permission matrix</Button>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Invites & memberships</div>
            <div className="mt-3 space-y-2 text-sm"><div className="flex justify-between p-2 bg-soft border rounded-lg"><span>tola@bulkmart.ng — Cashier • Ikeja</span><Badge variant="success">active</Badge></div><div className="flex justify-between p-2 bg-white border rounded-lg"><span>invite pending — accountant@bulkmart.ng</span><Badge variant="warn">pending</Badge></div></div>
            <Button className="w-full mt-3">Invite user</Button>
          </Card>
        </div>
      )}

      {tab===2 && (
        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-black text-navy flex items-center gap-2"><CreditCard size={16}/> Growth Plan • ₦35,000/mo</div>
                <div className="text-xs text-muted">Billed monthly • Renews 2027-01-15 • Grace period 7d then restricted read-only • Never delete data</div>
              </div>
              <Badge variant="success">active</Badge>
            </div>
            <div className="mt-4 grid md:grid-cols-3 lg:grid-cols-5 gap-3">
              {planEntitlements.map(f=>(
                <div key={f.feature} className="bg-soft border rounded-xl p-3 text-center"><div className="text-xs text-muted">{f.feature}</div><div className="font-black text-navy text-sm">{f.used} / {f.limit}</div><div className="text-xs text-muted">{f.plan}</div></div>
              ))}
            </div>
            <div className="mt-4 flex gap-2"><Button variant="outline">Upgrade</Button><Button variant="outline">Billing history</Button></div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Industry packs</div>
            <div className="mt-3 flex flex-wrap gap-2"><Badge>Retail • enabled</Badge><Badge>Pharmacy • enabled</Badge><Badge>Bakery • enabled</Badge><Badge variant="muted">Wholesale • add-on ₦5k/mo</Badge></div>
          </Card>
        </div>
      )}

      {tab===3 && (
        <div className="space-y-4">
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Plug size={16}/> Payment providers — encrypted credential vault</div>
            <div className="mt-4 grid md:grid-cols-3 gap-4">
              {[
                { name:'Moniepoint (POS push)', terminal:'LA-POS-8821 • Ikeja Till 01', fee:'0.5% cap ₦1k', status:'connected' },
                { name:'Paystack (online)', terminal:'— online', fee:'1.5% + ₦100', status:'connected' },
                { name:'Flutterwave', terminal:'— online', fee:'1.4% cap ₦2k', status:'test mode' },
                { name:'ErcasPay', terminal:'— pending docs', fee:'—', status:'pending' },
              ].map(p=>(
                <div key={p.name} className="p-4 border rounded-xl">
                  <div className="font-bold text-navy text-sm">{p.name}</div>
                  <div className="text-xs text-muted">{p.terminal} • fee {p.fee}</div>
                  <div className="mt-2"><Badge variant={p.status==='connected'?'success': p.status==='test mode'?'warn':'muted'}>{p.status}</Badge></div>
                  <Button variant="outline" size="sm" className="w-full mt-3">Configure</Button>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-soft border rounded-xl text-xs text-muted">Connection wizard: choose provider → prerequisites → secure credentials → test → terminal discover → branch/till map → sandbox test → live approval. Webhook HMAC, replay protection, amount/currency verification, idempotency. <span className="font-bold">Never expose secrets to browser.</span></div>
          </Card>
        </div>
      )}

      {tab===4 && (
        <div className="grid lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Smartphone size={16}/> Hardware matrix — certified devices</div>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Barcode scanner • Honeywell Voyager</span><Badge variant="success">certified</Badge></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Receipt printer • Epson TM-T20</span><Badge variant="success">certified</Badge></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Moniepoint POS • WisePOS Plus</span><Badge variant="success">certified</Badge></div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Offline config</div>
            <div className="mt-3 text-xs space-y-2">
              <div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Offline POS</span><Badge variant="success">enabled</Badge></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Max offline</span><span className="font-bold">24h</span></div>
              <div className="flex justify-between p-2 border rounded-lg"><span>Payroll offline</span><Badge variant="danger">blocked (security)</Badge></div>
            </div>
          </Card>
        </div>
      )}

      {tab===5 && (
        <div className="space-y-4">
          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Shield size={16}/> Security</div><div className="mt-3 text-xs space-y-2"><div className="flex justify-between"><span>MFA</span><Badge variant="success">enforced</Badge></div><div className="flex justify-between"><span>Password hashing</span><span>Argon2id</span></div><div className="flex justify-between"><span>Rate limit</span><span>100 req/min/tenant</span></div></div></Card>
            <Card className="p-5"><div className="font-bold text-navy flex items-center gap-2"><Database size={16}/> Data</div><div className="mt-3 text-xs space-y-2"><div className="flex justify-between"><span>Primary DB</span><span>PostgreSQL + RLS</span></div><div className="flex justify-between"><span>Cache/queue</span><span>Redis</span></div><div className="flex justify-between"><span>Storage</span><span>S3 CDN</span></div></div></Card>
            <Card className="p-5 bg-navy text-white"><div className="font-bold flex items-center gap-2"><Lock size={14}/> Defence in depth</div><div className="text-xs opacity-70 mt-2">tenant_id + composite FKs + RLS + tenant-scoped repos + IDOR tests + audit log + encrypted secrets + signed webhooks.</div></Card>
          </div>
          <Card className="p-5">
            <div className="font-bold text-navy">Architecture & ERD — reference</div>
            <div className="mt-3 grid lg:grid-cols-2 gap-6">
              <div><div className="text-xs font-bold uppercase tracking-wide text-muted mb-2">Entity-relationship (condensed)</div><img src="/assets/erd.png" alt="ERD" className="border rounded-xl w-full bg-white" /><div className="text-xs text-muted mt-2">Every business-owned record has tenant_id; branch-scoped also branch_id. Tenant resolved via membership + domain, never browser tenant_id.</div></div>
              <div><div className="text-xs font-bold uppercase tracking-wide text-muted mb-2">System architecture view</div><img src="/assets/architecture.png" alt="Architecture" className="border rounded-xl w-full bg-white" /><div className="text-xs text-muted mt-2">Modular monolith • versioned API • outbox → workers → notifications/integrations • EC2 • BackOffice portal • AWS Aurora/Dynamo/S3/SNS/Glacier.</div></div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="font-bold text-navy">About MANAB-IBO</div>
            <p className="text-sm text-muted mt-2">MANAB-IBO — Intelligent Business Operations. One tenant-aware platform, universal dashboard shell; industry packs change configuration not codebase. Ledger-first invariants, reconciliation & audit are foundations, not add-ons.</p>
            <div className="mt-4 flex items-center gap-3"><img src="/assets/primary-logo.png" className="w-10 h-10 rounded-xl" alt="MIBO"/><div><div className="font-black text-navy">MANAB-IBO</div><div className="text-xs text-teal font-bold tracking-widest">INTELLIGENT BUSINESS OPERATIONS</div><div className="text-xs text-muted">Powered by Manab Technologies • © 2026</div></div></div>
          </Card>
        </div>
      )}
    </div>
  )
}
