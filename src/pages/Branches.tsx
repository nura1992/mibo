import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Stat, Toolbar, SearchInput } from '../components/ui-extended'
import { branches } from '../data/mock-extended'
import { Building2, Warehouse, MonitorSmartphone, Users, TrendingUp, Shield } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Branches() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Branches & Multi-branch</h1>
          <p className="text-sm text-muted">Tenant → Brand → Branch → Warehouse → Till/Device • User N:N roles via scoped assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Transfer stock</Button>
          <Button><Building2 size={14} className="mr-1.5"/> New branch</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Branches" value="4" sub="All active • Growth plan 5/5" icon={<Building2 size={12}/>} />
        <Stat label="Warehouses" value="4" sub="1 per branch • bins configured" icon={<Warehouse size={12}/>} />
        <Stat label="Tills / devices" value="6" sub="2 offline-capable tablets" icon={<MonitorSmartphone size={12}/>} />
        <Stat label="Branch sales today" value="₦1,247,500" sub="Consolidated • +12.4%" icon={<TrendingUp size={12}/>} />
      </div>

      <Toolbar left={<SearchInput placeholder="Search branches…" />} right={<Button variant="outline" size="sm">Hierarchy view</Button>} />

      <div className="grid md:grid-cols-2 gap-4">
        {branches.map(b=>(
          <Card key={b.id} className="p-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-black text-navy">{b.name} <span className="mono text-muted font-normal">{b.code}</span></div>
                <div className="text-xs text-muted">{b.address} • Manager {b.manager}</div>
              </div>
              <Badge variant="success">active</Badge>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <div className="bg-soft border rounded-xl p-2.5 text-center"><div className="text-xs text-muted">Staff</div><div className="font-bold">{b.staff}</div></div>
              <div className="bg-soft border rounded-xl p-2.5 text-center"><div className="text-xs text-muted">Tills</div><div className="font-bold">{b.tills}</div></div>
              <div className="bg-[#E6F7F4] border border-teal-100 rounded-xl p-2.5 text-center"><div className="text-xs text-muted">Sales today</div><div className="font-bold text-navy">{formatCurrency(b.salesToday)}</div></div>
            </div>
            <div className="mt-3 flex gap-2 text-xs">
              <span className="px-2.5 py-1 bg-white border rounded-full flex items-center gap-1"><Warehouse size={12}/> {b.warehouse}</span>
              <span className="px-2.5 py-1 bg-white border rounded-full flex items-center gap-1"><Users size={12}/> Roles scoped</span>
              <span className="px-2.5 py-1 bg-white border rounded-full flex items-center gap-1"><Shield size={12}/> Owner-audited</span>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <div className="font-bold text-navy">Owner consolidated report — Today</div>
        <div className="mt-3 overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">Branch</th><th className="px-4 py-2 text-right">Sales</th><th className="px-4 py-2 text-right">Margin</th><th className="px-4 py-2 text-right">Stock value</th><th className="px-4 py-2 text-right">Receivables</th></tr></thead>
            <tbody className="divide-y">
              <tr><td className="px-4 py-2 font-medium">Ikeja Mall</td><td className="px-4 py-2 text-right font-bold">₦542k</td><td className="px-4 py-2 text-right text-teal font-bold">18.2%</td><td className="px-4 py-2 text-right">₦4.2M</td><td className="px-4 py-2 text-right">₦342k</td></tr>
              <tr><td className="px-4 py-2 font-medium">Lekki Phase 1</td><td className="px-4 py-2 text-right font-bold">₦398k</td><td className="px-4 py-2 text-right text-teal font-bold">19.1%</td><td className="px-4 py-2 text-right">₦2.8M</td><td className="px-4 py-2 text-right">₦12k</td></tr>
              <tr><td className="px-4 py-2 font-medium">Yaba Outlet</td><td className="px-4 py-2 text-right font-bold">₦187k</td><td className="px-4 py-2 text-right text-amber font-bold">14.0%</td><td className="px-4 py-2 text-right">₦1.1M</td><td className="px-4 py-2 text-right">₦87k</td></tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 text-xs text-muted">Branch comparison respects permission scope — managers see only their branch, owners see all. Export is permission-checked.</div>
      </Card>
    </div>
  )
}
