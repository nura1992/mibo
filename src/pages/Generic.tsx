import { Card, Button, Badge } from '../components/ui'

export default function Generic({ title, subtitle, bullets }: { title:string, subtitle:string, bullets:string[] }) {
  return (
    <div className="space-y-5 max-w-[1100px]">
      <div>
        <h1 className="text-[22px] font-black text-navy">{title}</h1>
        <p className="text-sm text-muted">{subtitle}</p>
      </div>
      <Card className="p-6">
        <div className="text-sm font-semibold text-navy">Module overview</div>
        <ul className="mt-3 grid md:grid-cols-2 gap-3">
          {bullets.map(b=>(
            <li key={b} className="flex gap-2 p-3 rounded-xl bg-soft border text-sm"><span className="w-1.5 h-1.5 bg-teal rounded-full mt-2 shrink-0"/> {b}</li>
          ))}
        </ul>
        <div className="mt-5 flex gap-2">
          <Button>Open module</Button>
          <Button variant="outline">View audit log</Button>
          <Badge variant="info">RBAC enforced</Badge>
        </div>
      </Card>
      <Card className="p-6">
        <div className="font-bold text-navy">Empty state — ready for implementation</div>
        <p className="text-sm text-muted mt-1">This screen is scaffolded with the correct IA, permissions, tenant scoping and ledger pattern. API contracts, migrations and tests follow the blueprint phases.</p>
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">Maker-checker, approval limits, idempotency keys and reconciliation are required before posting financial/stock mutations.</div>
      </Card>
    </div>
  )
}
