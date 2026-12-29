import { Card, Button, Input, Label, Badge } from '../components/ui'

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-[1100px]">
      <h1 className="text-[22px] font-black text-navy">Settings</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-5">
          <div className="font-bold text-navy">Tenant & subscription</div>
          <div className="text-xs text-muted">Plan Growth • 3/5 branches • 12/15 users</div>
          <div className="mt-4 space-y-3">
            <div><Label>Business name</Label><Input defaultValue="Bulk Mart Ikeja" /></div>
            <div><Label>Domain</Label><Input defaultValue="bulkmart.manab-ibo.ng" /></div>
            <Badge variant="success">Active • Renews 2027-01-15</Badge>
          </div>
        </Card>
        <Card className="p-5">
          <div className="font-bold text-navy">Roles & RBAC</div>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between p-2 bg-soft rounded-lg"><span>Owner</span><span className="text-muted">All *</span></div>
            <div className="flex justify-between p-2 border rounded-lg"><span>Cashier</span><span className="text-muted">sale.*, receipt</span></div>
            <div className="flex justify-between p-2 border rounded-lg"><span>Accountant</span><span className="text-muted">invoice, reconcile, no payroll</span></div>
          </div>
          <Button variant="outline" size="sm" className="mt-3 w-full">Manage permissions</Button>
        </Card>
        <Card className="p-5">
          <div className="font-bold text-navy">Security</div>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span>MFA for owners</span><Badge variant="success">Enforced</Badge></div>
            <div className="flex justify-between"><span>Session timeout</span><span>30m</span></div>
            <div className="flex justify-between"><span>Audit log</span><span className="text-teal font-semibold">View</span></div>
          </div>
          <div className="mt-4 p-3 bg-navy text-white rounded-xl text-xs">Support access is time-bound, reason-coded, audited. No default tenant data access.</div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="font-bold text-navy">Architecture & database — reference</div>
        <div className="mt-3 grid lg:grid-cols-2 gap-6">
          <img src="/assets/erd.png" alt="ERD" className="border rounded-xl w-full" />
          <img src="/assets/architecture.png" alt="Architecture" className="border rounded-xl w-full" />
        </div>
        <div className="mt-4 text-xs text-muted">Modular monolith, versioned API, outbox + queue workers, PostgreSQL + Redis + object storage. Tenant_id on every business-owned row with composite FKs and RLS (defence in depth).</div>
      </Card>
    </div>
  )
}
