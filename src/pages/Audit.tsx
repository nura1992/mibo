import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Tabs, Toolbar, SearchInput, Stat } from '../components/ui-extended'
import { auditLogs } from '../data/mock-extended'
import { ShieldCheck, Webhook, Key, AlertTriangle, Download, Filter, Eye, Ban } from 'lucide-react'

export default function Audit() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy flex items-center gap-2"><ShieldCheck size={20}/> Audit, Security & Platform</h1>
          <p className="text-sm text-muted">Actor • Tenant • Branch • Action • Target • Time • Device • Correlation • Diff • IP — immutable, indexed, alerted</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download size={14} className="mr-1.5"/> Export (watermarked)</Button>
          <Button>Platform health</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Audit events today" value="1,842" sub="p50 query 120ms • indexed" />
        <Stat label="Failed logins" value="7" sub="2 throttled • 1 BOLA probe blocked" />
        <Stat label="Webhooks delivered" value="98.2%" sub="3 retries • 1 idempotent skip" />
        <Stat label="Anomalies" value="2" sub="Mass export attempt + privilege escal." />
      </div>

      <Tabs tabs={['Audit log','Webhooks','API keys & devices','Security alerts']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar left={<><SearchInput placeholder="Search actor, action, target, IP…" /><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All branches</option><option>Ikeja Mall</option></select><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All actions</option><option>sale.create</option><option>login</option></select></>} right={<Button variant="outline" size="sm"><Filter size={14} className="mr-1"/> Column filter</Button>} />
          <Card className="overflow-hidden">
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Time</th><th className="px-4 py-3 text-left">Actor</th><th className="px-4 py-3 text-left">Action</th><th className="px-4 py-3 text-left">Target</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-left">Device / IP</th><th className="px-4 py-3 text-center">Result</th></tr></thead>
                <tbody className="divide-y">
                  {auditLogs.map(a=>(
                    <tr key={a.id} className="hover:bg-soft/40">
                      <td className="px-4 py-3 text-xs mono text-muted">{a.time}</td>
                      <td className="px-4 py-3 text-xs font-medium text-navy">{a.actor}</td>
                      <td className="px-4 py-3"><span className="px-2 py-1 bg-navy text-white rounded-full text-xs mono">{a.action}</span></td>
                      <td className="px-4 py-3 text-xs">{a.target}</td>
                      <td className="px-4 py-3 text-xs">{a.branch}</td>
                      <td className="px-4 py-3 text-xs"><div>{a.device}</div><div className="text-muted mono">{a.ip}</div></td>
                      <td className="px-4 py-3 text-center"><Badge variant={a.result==='success'?'success': a.result.includes('blocked')||a.result.includes('throttled')?'danger':'warn'}>{a.result}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-muted flex justify-between"><span>Every mutation emits AUDIT_LOG + transactional OUTBOX_EVENT. Cross-tenant IDOR tests on every resource type.</span><span>Correlation ID propagated end-to-end</span></div>
          </Card>
        </>
      )}

      {tab===1 && (
        <Card>
          <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy flex items-center gap-2"><Webhook size={16}/> Webhook deliveries</div><Badge variant="success">HMAC verified • Replay protected</Badge></div>
          <div className="overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Event</th><th className="px-4 py-3 text-left">Endpoint</th><th className="px-4 py-3 text-left">Attempt</th><th className="px-4 py-3 text-center">Status</th></tr></thead><tbody className="divide-y">
              <tr><td className="px-4 py-3 mono text-xs">SaleCompleted • EVT-88229</td><td className="px-4 py-3 text-xs">https://api.example.com/hooks/sales</td><td className="px-4 py-3 text-xs">1/3 • 2.1s</td><td className="px-4 py-3 text-center"><Badge variant="success">delivered 200</Badge></td></tr>
              <tr><td className="px-4 py-3 mono text-xs">payment.succeeded • PA-88220</td><td className="px-4 py-3 text-xs">https://api.example.com/hooks/payments</td><td className="px-4 py-3 text-xs">1 (replay blocked)</td><td className="px-4 py-3 text-center"><Badge variant="info">idempotent skip</Badge></td></tr>
            </tbody></table>
          </div>
        </Card>
      )}

      {tab===2 && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Key size={16}/> API keys</div>
            <div className="mt-3 space-y-2 text-sm"><div className="flex justify-between p-3 bg-soft border rounded-xl"><span className="mono">mibo_live_****8821</span><Badge>read/sales.write</Badge></div><div className="flex justify-between p-3 bg-white border rounded-xl"><span className="mono">mibo_test_****1204</span><Badge variant="muted">revoked</Badge></div></div>
            <Button variant="outline" className="w-full mt-3">Manage keys • scopes + rotation</Button>
          </Card>
          <Card className="p-5">
            <div className="font-bold text-navy">Devices & sessions</div>
            <div className="mt-3 space-y-2 text-sm"><div className="flex justify-between p-2 border rounded-xl"><span>Till 01 • LA-POS-8821</span><Badge variant="success">trusted</Badge></div><div className="flex justify-between p-2 border rounded-xl"><span>Tablet 02 • Yaba • user FM-K</span><Badge variant="warn">pending revoke?</Badge></div></div>
            <div className="mt-3 flex gap-2"><Button size="sm" variant="outline"><Ban size={12} className="mr-1"/> Revoke</Button><Button size="sm"><Eye size={12} className="mr-1"/> View sessions</Button></div>
          </Card>
        </div>
      )}

      {tab===3 && (
        <Card className="p-5">
          <div className="font-bold text-navy flex items-center gap-2"><AlertTriangle size={16} className="text-amber"/> Active alerts</div>
          <div className="mt-4 space-y-3">
            <div className="p-4 border border-red-200 bg-red-50 rounded-xl"><div className="font-bold text-danger text-sm">Mass export attempt blocked — 4:12am</div><div className="text-xs text-muted">User emeka@bulkmart.ng tried to export 12k customers without MFA step-up. Action throttled, alert sent to owner.</div></div>
            <div className="p-4 border border-amber-200 bg-amber-50 rounded-xl"><div className="font-bold text-amber-800 text-sm">Unusual discount 18% on Bulk Mart sale INVEST: needs manager approval</div><div className="text-xs text-muted">Per approval matrix, &gt;12% requires manager • flagged for review.</div></div>
          </div>
        </Card>
      )}
    </div>
  )
}
