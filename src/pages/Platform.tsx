import { Card, Badge, Button } from '../components/ui'
import { Stat } from '../components/ui-extended'
import { Building2, Users, CreditCard, AlertTriangle, Server, Shield } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Platform() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy flex items-center gap-2"><Shield size={20}/> Platform • Super Admin</h1>
          <p className="text-sm text-muted">SaaS tenants • Plans • Subscriptions • Health • Support access (time-bound, reason-coded, audited) — no default tenant data access</p>
        </div>
        <div className="flex gap-2"><Button variant="outline">Feature flags</Button><Button>New tenant</Button></div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Tenants" value="342" sub="18 trials • 4 churn risk" icon={<Building2 size={12}/>} />
        <Stat label="MRR" value="₦8.4M" sub="+6.2% MoM" icon={<CreditCard size={12}/>} />
        <Stat label="Active users" value="1,204" sub="42 online now" icon={<Users size={12}/>} />
        <Stat label="Health" value="99.9%" sub="Webhook success 98.2%" icon={<Server size={12}/>} />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="font-bold text-navy">Plan limits enforcement</div>
          <div className="mt-3 space-y-2 text-xs"><div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Over-limits: 4 tenants</span><Badge variant="warn">grace period</Badge></div><div className="flex justify-between p-2 bg-white border rounded-lg"><span>Restricted read-only: 2</span><Badge variant="danger">overdue 7d</Badge></div></div>
          <div className="mt-3 text-xs text-muted">Expiry never deletes data. Limited prototype may run on cPanel but not recommended for production — queue/cron/extension checks required.</div>
        </Card>
        <Card className="p-5">
          <div className="font-bold text-navy">Support access audit</div>
          <div className="mt-3 text-xs space-y-1.5"><div className="flex justify-between"><span>support@manab.ng → Bulk Mart (2h)</span><Badge>reason: txn debug</Badge></div><div className="flex justify-between"><span>Expired • no tenant secret access</span><Badge variant="success">audited</Badge></div></div>
        </Card>
        <Card className="p-5 bg-navy text-white">
          <div className="font-bold">Isolation</div>
          <div className="text-xs opacity-70 mt-1">Row-level security + tenant_id composite FKs + repository scoping + IDOR tests per resource. Platform staff cannot see tenant secrets by default.</div>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b font-bold text-navy">Tenants</div>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Tenant</th><th className="px-4 py-3 text-left">Plan</th><th className="px-4 py-3 text-center">Branches</th><th className="px-4 py-3 text-right">MRR</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
            <tbody className="divide-y">
              <tr><td className="px-4 py-3 font-medium">Bulk Mart Ikeja</td><td className="px-4 py-3"><Badge>Growth</Badge></td><td className="px-4 py-3 text-center">4</td><td className="px-4 py-3 text-right font-bold">₦35,000</td><td className="px-4 py-3 text-center"><Badge variant="success">active</Badge></td></tr>
              <tr><td className="px-4 py-3 font-medium">PharmCare Yaba</td><td className="px-4 py-3"><Badge>Starter</Badge></td><td className="px-4 py-3 text-center">1</td><td className="px-4 py-3 text-right font-bold">₦12,000</td><td className="px-4 py-3 text-center"><Badge variant="warn">trial ends 2d</Badge></td></tr>
              <tr><td className="px-4 py-3 font-medium">BakeWell Ogba</td><td className="px-4 py-3"><Badge>Growth</Badge></td><td className="px-4 py-3 text-center">2</td><td className="px-4 py-3 text-right font-bold">₦35,000</td><td className="px-4 py-3 text-center"><Badge variant="danger">restricted</Badge></td></tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
