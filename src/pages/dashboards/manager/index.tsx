import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../../components/ui'
import { DashboardShell } from '../_shared'
import { useRole } from '../../../context/RoleContext'
import { Store, Pill, ChefHat, Shirt, Factory, Wheat, ShoppingBag, Building2, ArrowRight, ShieldCheck } from 'lucide-react'

const managerPacks = [
  { key: 'supermarket-mall', title: 'Supermarket & Mall', desc: '1,200+ SKUs • perishables FEFO • promos & bundles • tills & SCO • shrinkage', icon: Store, color: 'bg-navy text-white', to: '/app/dashboards/manager/supermarket-mall', status: 'Live', branches: ['Ikeja Mall','Lekki Phase 1'] },
  { key: 'pharmacy', title: 'Pharmacy & Chemist', desc: 'Batches/lots • expiry • controlled • prescriptions • NAFDAC', icon: Pill, color: 'bg-teal text-white', to: '/app/dashboards/manager/pharmacy', status: 'Soon' },
  { key: 'bakery', title: 'Bakery & QSR', desc: 'BOM • work orders • yield/wastage • QC • outlet allocation', icon: ChefHat, color: 'bg-orange-600 text-white', to: '/app/dashboards/bakery', status: 'Live' },
  { key: 'boutique', title: 'Boutique & Fashion', desc: 'Variants (size/color) • GRN by style • markdowns • consignment', icon: Shirt, color: 'bg-purple-600 text-white', to: '/app/dashboards/manager/boutique', status: 'Soon' },
  { key: 'wholesale', title: 'Wholesale & Factory', desc: 'Volume pricing tiers • credit limits • waybills • commissions', icon: Factory, color: 'bg-amber-600 text-white', to: '/app/dashboards/manager/wholesale', status: 'Soon' },
  { key: 'agri', title: 'Agro & Mill', desc: 'Silos/batches • tonnage • moisture • mill conversion', icon: Wheat, color: 'bg-emerald-700 text-white', to: '/app/dashboards/manager/agro', status: 'Soon' },
]

export default function ManagerHub() {
  const { branch } = useRole()
  return (
    <DashboardShell role="Manager" branch={branch} title="Manager — Industry Packs" subtitle="Every target business has its own manager dashboard — same ledger-first core, industry overlay for SKU taxonomy, workflows, compliance and hardware. Start with Supermarket & Mall below.">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-800 flex gap-3">
        <ShieldCheck size={16} className="shrink-0"/> <span><b>Architecture note:</b> One tenant-aware platform + one universal shell. Industry packs change configuration/workflows/validation/rules — not the entire codebase. Same immutable ledger, RLS & audit everywhere.</span>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {managerPacks.map(p=> (
          <Link key={p.key} to={p.status==='Live' ? p.to : '#'} onClick={e=> { if(p.status!=='Live') e.preventDefault() }} className={`rounded-2xl border bg-white p-5 flex flex-col gap-3 hover:shadow-card-hover transition ${p.status!=='Live' ? 'opacity-60' : ''}`}>
            <div className="flex items-center justify-between"><div className={`w-11 h-11 rounded-xl flex items-center justify-center ${p.color}`}><p.icon size={20}/></div><Badge variant={p.status==='Live' ? 'success' : 'default'}>{p.status}</Badge></div>
            <div><div className="font-black text-navy">{p.title} • Manager</div><div className="text-xs text-muted mt-1">{p.desc}</div></div>
            <div className="text-xs text-muted">{p.branches ? `Branches: ${p.branches.join(' • ')}` : 'All branches • role-scoped'}</div>
            <div className={`mt-auto inline-flex items-center gap-1 text-sm font-bold ${p.status==='Live' ? 'text-teal' : 'text-muted'}`}>{p.status==='Live' ? 'Open dashboard' : 'Blueprint ready'} <ArrowRight size={14}/></div>
          </Link>
        ))}
      </div>
      <Card className="p-4 bg-navy text-white">
        <div className="font-bold flex items-center gap-2"><Building2 size={16}/> How packs differ for a Manager</div>
        <div className="mt-2 grid md:grid-cols-3 gap-4 text-xs opacity-80">
          <div><b className="text-white">Supermarket:</b> expiry ≤3d, shrink 1.2%, basket 4.2, OOS, SCO, promos, cooler temp logs, aisle counts.</div>
          <div><b className="text-white">Pharmacy:</b> batch trace, FEFO quarantine, controlled log, prescription link, NAFDAC recapture.</div>
          <div><b className="text-white">Boutique:</b> matrix variants, markdown ladder, consignment, lookbook, alterations.</div>
        </div>
      </Card>
    </DashboardShell>
  )
}
