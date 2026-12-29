import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Stat, Tabs, Toolbar, SearchInput, Drawer } from '../components/ui-extended'
import { employeesExtended, payrollRuns } from '../data/mock-extended'
import { Users, Clock, Calendar, Banknote, CheckCircle2, AlertCircle, UserPlus, Fingerprint, Timer, Award } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function HR() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  const [drawer,setDrawer]=useState<string|null>(null)
  const [q,setQ]=useState('')
  const filtered = employeesExtended.filter(e=> !q || e.name.toLowerCase().includes(q.toLowerCase()) || e.role.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">HR & Payroll</h1>
          <p className="text-sm text-muted">Employees • Shifts • Attendance • Leave • Payroll • Least-privilege — maker-checker required</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Calendar size={14} className="mr-1.5"/> Leave requests (3)</Button>
          <Button><UserPlus size={14} className="mr-1.5"/> Add employee</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Active staff" value="42" sub="4 branches • 12 on shift now" icon={<Users size={12}/>} />
        <Stat label="On shift" value="12" sub="2 late arrivals today" icon={<Timer size={12}/>} trend="Shift open 06:42" />
        <Stat label="Payroll Dec" value="₦7.3M net" sub="₦8.42M gross • ₦1.12M deductions" icon={<Banknote size={12}/>} />
        <Stat label="Pending approvals" value="4" sub="Leave 3 • Payroll 1" icon={<Clock size={12}/>} />
      </div>

      <Tabs tabs={['Employees','Shifts & Attendance','Leave','Payroll runs']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar
            left={<><SearchInput placeholder="Search employees, role, branch…" value={q} onChange={e=>setQ(e.target.value)} /><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All branches</option><option>Ikeja Mall</option><option>Lekki Phase 1</option><option>Yaba Outlet</option><option>Bakery Central</option></select><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All roles</option><option>Cashier</option><option>Baker</option><option>Accountant</option></select></>}
            right={<><Button variant="outline" size="sm"><Award size={14} className="mr-1"/> Export</Button><Button size="sm">Invite by email</Button></>}
          />
          <Card className="overflow-hidden">
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Employee</th><th className="px-4 py-3 text-left">Role / Dept</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-left">Type</th><th className="px-4 py-3 text-left">Hire date</th><th className="px-4 py-3 text-right">Pay</th><th className="px-4 py-3 text-center">Status</th><th className="px-4 py-3 text-right">Attendance</th></tr></thead>
                <tbody className="divide-y">
                  {filtered.map(e=>(
                    <tr key={e.id} className="hover:bg-soft/40 cursor-pointer" onClick={()=>setDrawer(e.id)}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold">{e.avatar}</div>
                          <div><div className="font-semibold text-navy">{e.name}</div><div className="text-xs text-muted mono">{e.id} • {e.phone}</div></div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><div className="font-medium text-navy">{e.role}</div><div className="text-xs text-muted">{e.dept} • {e.shift}</div></td>
                      <td className="px-4 py-3 text-xs">{e.branch}</td>
                      <td className="px-4 py-3"><Badge variant={e.type==='salary'?'info':'muted'}>{e.type}</Badge></td>
                      <td className="px-4 py-3 text-xs text-muted">{e.hireDate}</td>
                      <td className="px-4 py-3 text-right font-bold text-navy">{e.type==='salary'? formatCurrency((e as any).salary): `₦${(e as any).wage}/hr`}</td>
                      <td className="px-4 py-3 text-center"><Badge variant={e.status==='active'?'success': e.status==='on_leave'?'warn':'muted'}>{e.status.replace('_',' ')}</Badge></td>
                      <td className="px-4 py-3 text-right"><span className={`font-bold ${e.attendance>95? 'text-teal':'text-amber'}`}>{e.attendance}%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-muted flex justify-between"><span>Tenant-scoped • Payroll fields restricted by role • MFA required for payroll approval</span><span>8 of 42 shown</span></div>
          </Card>
        </>
      )}

      {tab===1 && (
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Clock size={16}/> Today's attendance — Ikeja Mall</div>
            <div className="mt-4 space-y-2">
              {employeesExtended.slice(0,5).map(e=>(
                <div key={e.id} className="flex items-center justify-between p-3 border rounded-xl">
                  <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-soft border flex items-center justify-center text-xs font-bold">{e.avatar}</div><div><div className="font-medium text-navy text-sm">{e.name}</div><div className="text-xs text-muted">{e.shift}</div></div></div>
                  <div className="text-right"><Badge variant={Math.random()>0.3?'success':'warn'}>{Math.random()>0.3?'✓ In • 07:02':'Late • 07:48'}</Badge><div className="text-xs text-muted">Fingerprint • Till 01</div></div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Shift coverage</div>
            <div className="mt-3 space-y-3">
              <div className="p-3 bg-[#E6F7F4] border border-teal-100 rounded-xl flex justify-between"><span className="text-sm font-medium">Morning (7-3)</span><span className="font-bold">6/6</span></div>
              <div className="p-3 bg-soft border rounded-xl flex justify-between"><span className="text-sm font-medium">Afternoon (1-9)</span><span className="font-bold">4/5</span></div>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex justify-between"><span className="text-sm font-medium">Bakery early (4-12)</span><span className="font-bold">2/3</span></div>
            </div>
            <Button variant="outline" className="w-full mt-4"><Fingerprint size={14} className="mr-1.5"/> Open attendance log</Button>
          </Card>
        </div>
      )}

      {tab===2 && (
        <Card>
          <div className="p-4 border-b flex justify-between items-center"><div className="font-bold text-navy">Leave requests</div><Badge variant="warn">3 pending</Badge></div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Employee</th><th className="px-4 py-3 text-left">Type</th><th className="px-4 py-3 text-left">Dates</th><th className="px-4 py-3 text-left">Reason</th><th className="px-4 py-3 text-left">Status</th></tr></thead>
              <tbody className="divide-y">
                <tr className="hover:bg-soft/40"><td className="px-4 py-3 font-medium">Seyi Akinwale</td><td className="px-4 py-3"><Badge>Annual</Badge></td><td className="px-4 py-3 text-xs">2026-12-30 → 2027-01-05</td><td className="px-4 py-3 text-xs">Family event</td><td className="px-4 py-3"><Badge variant="warn">pending • manager</Badge></td></tr>
                <tr className="hover:bg-soft/40"><td className="px-4 py-3 font-medium">Fatima Yusuf</td><td className="px-4 py-3"><Badge>Sick</Badge></td><td className="px-4 py-3 text-xs">2026-12-29 → 2026-12-30</td><td className="px-4 py-3 text-xs">Medical</td><td className="px-4 py-3"><Badge variant="success">approved</Badge></td></tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab===3 && (
        <div className="space-y-4">
          <Card>
            <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy">Payroll runs</div><Button size="sm">Create payroll • Dec 2026</Button></div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Run</th><th className="px-4 py-3 text-left">Period</th><th className="px-4 py-3 text-right">Employees</th><th className="px-4 py-3 text-right">Gross</th><th className="px-4 py-3 text-right">Deductions</th><th className="px-4 py-3 text-right">Net pay</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
                <tbody className="divide-y">
                  {payrollRuns.map(p=>(
                    <tr key={p.id} className="hover:bg-soft/40"><td className="px-4 py-3 mono font-semibold text-navy">{p.id}</td><td className="px-4 py-3">{p.period}</td><td className="px-4 py-3 text-right">{p.employees}</td><td className="px-4 py-3 text-right">{formatCurrency(p.gross)}</td><td className="px-4 py-3 text-right text-danger">-{formatCurrency(p.deductions)}</td><td className="px-4 py-3 text-right font-black text-navy">{formatCurrency(p.net)}</td><td className="px-4 py-3 text-center"><Badge variant={p.status==='paid'?'success': p.status==='approved'?'info':'warn'}>{p.status}</Badge></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Maker-checker</div>
              <div className="mt-2 text-sm text-navy">Prepared by HR • Reviewed by Accountant • Approved by Owner. Self-approval blocked for &gt;₦500k.</div>
              <div className="mt-3 flex gap-2"><Badge variant="success"><CheckCircle2 size={10} className="mr-1"/> Audit logged</Badge><Badge variant="info">Least-privilege</Badge></div>
            </Card>
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Payslip preview</div>
              <div className="mt-3 text-sm"><div className="flex justify-between"><span>Basic</span><span className="font-bold">₦300,000</span></div><div className="flex justify-between"><span>Housing</span><span>₦80,000</span></div><div className="flex justify-between"><span>Transport</span><span>₦40,000</span></div><div className="flex justify-between border-t pt-2 mt-2 font-black"><span>Net</span><span>₦385,000</span></div></div>
            </Card>
            <Card className="p-5 bg-navy text-white">
              <div className="text-xs opacity-60">Security rule</div>
              <div className="font-bold mt-1">Payroll is online-only. Never cache payroll data for offline. Export is permission-checked + watermarked.</div>
              <div className="mt-3 text-xs opacity-70">Per blueprint §9, §12</div>
            </Card>
          </div>
        </div>
      )}

      <Drawer open={!!drawer} onClose={()=>setDrawer(null)} title={`Employee ${drawer}`}>
        <div className="space-y-4">
          <div className="bg-soft border rounded-xl p-4">
            <div className="text-sm font-bold text-navy">Salary structure is permission-restricted</div>
            <div className="text-xs text-muted">Only owner, HR & accountant (scoped) can view. Accessed data is audited.</div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white border rounded-xl p-3"><div className="text-xs text-muted">Basic</div><div className="font-black">₦280,000</div></div>
              <div className="bg-white border rounded-xl p-3"><div className="text-xs text-muted">Allowances</div><div className="font-black">₦120,000</div></div>
            </div>
          </div>
          <Button variant="outline" className="w-full">View full profile →</Button>
          <div className="text-xs text-muted">Hire date, SSN (encrypted), email, manager, emergency contact hidden for privacy in this prototype.</div>
        </div>
      </Drawer>
    </div>
  )
}
