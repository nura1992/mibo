import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../../components/ui'
import { recentSales, lowStock } from '../../data/mock'
import { formatCurrency } from '../../lib/utils'
import { ShoppingBag, Clock, Banknote, Pause, Receipt, ShieldCheck } from 'lucide-react'
import { useAsync, simulateFetch } from '../../hooks/useAsync'
import { KPISkeleton, TableSkeleton, ErrorState } from '../../components/Skeletons'
import { useRole } from '../../context/RoleContext'
import { DashboardShell } from './_shared'

export default function CashierDashboard() {
  const { branch } = useRole()
  const d = useAsync(()=> simulateFetch({ recentSales, lowStock }, { delay: 400 }), [])
  if (d.isLoading) return <div className="space-y-5"><KPISkeleton/><TableSkeleton/></div>
  if (d.isError) return <ErrorState title="Cashier dashboard failed" desc={d.error!} retry={d.reload} correlationId={d.correlationId} />
  const data = d.data!
  return (
    <DashboardShell role="Cashier" branch={branch} title="Cashier — POS & Own Shift" subtitle="Your shift only: POS, allowed discounts, receipts, one suspended cart and shift close. No access to payroll, global reports or unrestricted customer data — least privilege.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/app/pos"><Card className="p-5 bg-navy text-white hover:shadow-lg"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><ShoppingBag size={18}/></div><div><div className="text-sm opacity-80">Your shift sales • today</div><div className="text-2xl font-black">₦92,400</div><div className="text-xs opacity-60">9 txns • Till 01 • F2 → POS</div></div></div></Card></Link>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase tracking-wide text-muted">Allowed discount</div><div className="text-2xl font-black text-navy mt-1">12.0% max</div><div className="text-xs text-muted">Above → manager approval required. No self-approval over limit.</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase tracking-wide text-muted">Shift clock</div><div className="text-2xl font-black text-navy mt-1">06:42 open</div><div className="text-xs text-muted flex items-center gap-2"><Clock size={12}/> 4h 12m elapsed today • {branch}</div></Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-8"><CardHeader><CardTitle>Your recent receipts • Till 01</CardTitle><Link to="/app/pos"><Badge variant="info">Go to POS →</Badge></Link></CardHeader><CardContent className="space-y-2">{data.recentSales.slice(0,3).map((s:any)=><div key={s.id} className="flex items-center gap-3 p-2.5 rounded-xl border bg-soft/30"><div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center text-xs font-bold">{s.customer.slice(0,2).toUpperCase()}</div><div className="flex-1"><div className="text-sm font-semibold text-navy">{s.id} • {s.customer}</div><div className="text-xs text-muted">{s.branch} • {s.time} • {s.cashier}</div></div><div className="text-right"><div className="text-sm font-bold text-navy">{formatCurrency(s.amount)}</div><Badge variant={s.status==='paid'?'success':'warn'} className="text-[10px]">{s.status}</Badge></div></div>)}
          <div className="flex gap-2 mt-3"><Link to="/app/pos" className="flex-1"><Button className="w-full"><Receipt size={14}/> New sale</Button></Link><Button variant="outline" className="flex-1"><Pause size={14}/> Suspended (1)</Button></div>
        </CardContent></Card>

        <div className="col-span-12 lg:col-span-4 space-y-4">
          <Card className="p-4"><CardHeader className="p-0 pb-3"><CardTitle>Suspended cart</CardTitle><Badge variant="warn">1</Badge></CardHeader><div className="bg-soft rounded-xl p-3 text-sm"><div className="font-semibold text-navy">Cart #S-04 • Walk-in</div><div className="text-xs text-muted">Coca-Cola 50cl x2 • Indomie x1 • ₦9,100</div><div className="flex gap-2 mt-3"><Button size="sm" className="flex-1">Resume (F4)</Button><Button variant="outline" size="sm" className="flex-1">Discard</Button></div></div></Card>
          <Card className="p-4 bg-amber-50 border-amber-200"><div className="text-xs font-bold uppercase tracking-wide text-amber flex items-center gap-2"><ShieldCheck size={14}/> Least privilege</div><div className="text-xs text-amber-800 mt-2">You cannot access payroll, global branch reports, unrestricted customer exports or stock ledger adjustments. All actions are device + till-scoped and audit-logged.</div></Card>
          <Card className="p-4"><div className="text-xs font-bold uppercase tracking-wide text-muted">Shift close</div><div className="text-sm text-navy mt-1">Cash counted: ₦48,200 • Card ₦42,000 • Transfer ₦2,200</div><Link to="/app/pos"><Button variant="outline" size="sm" className="w-full mt-3">Print Z-report</Button></Link></Card>
        </div>
      </div>
    </DashboardShell>
  )
}
