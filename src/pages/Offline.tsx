import { Card, Badge, Button } from '../components/ui'
import { Stat, Toolbar, SearchInput } from '../components/ui-extended'
import { offlineQueue } from '../data/mock-extended'
import { Wifi, WifiOff, RefreshCw, AlertTriangle, CheckCircle2, Clock, Smartphone } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export default function Offline() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy flex items-center gap-2"><Wifi size={20}/> Offline & Sync</h1>
          <p className="text-sm text-muted">PWA queue • Encrypted/local-protected where supported • Idempotent sync • Conflict policy — pending vs confirmed always visible</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Clock size={14} className="mr-1.5"/> Sync history</Button>
          <Button><RefreshCw size={14} className="mr-1.5"/> Retry failed (1)</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Connection" value="Offline" sub="Last sync 14:10 • 4G lost" icon={<WifiOff size={12}/>} />
        <Stat label="Pending" value="2" sub="2 sales queued • unique idempotency keys" icon={<Clock size={12}/>} />
        <Stat label="Failed" value="1" sub="Stock conflict — price changed" icon={<AlertTriangle size={12}/>} />
        <Stat label="Synced today" value="48" sub="0 lost • outbox persisted" icon={<CheckCircle2 size={12}/>} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy">Sync queue — Device queue</div><Badge variant="warn">Encrypted where supported</Badge></div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Event</th><th className="px-4 py-3 text-left">Branch/Till</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-center">Attempts</th><th className="px-4 py-3 text-center">Status</th></tr></thead>
              <tbody className="divide-y">
                {offlineQueue.map(q=>(
                  <tr key={q.id} className="hover:bg-soft/40"><td className="px-4 py-3"><div className="mono font-semibold text-navy text-xs">{q.id} • seq {q.localSeq}</div><div className="text-xs text-muted mono">{q.idempotencyKey}</div><div className="text-xs text-muted">{q.type} • {q.time}</div></td><td className="px-4 py-3 text-xs">{q.branch} • {q.till}</td><td className="px-4 py-3 text-right font-bold">{q.amount? formatCurrency(q.amount):'—'}</td><td className="px-4 py-3 text-center">{q.attempts}</td><td className="px-4 py-3 text-center"><Badge variant={q.sync==='synced'?'success': q.sync==='failed_conflict'?'danger':'warn'}>{q.sync.replace('_',' ')}</Badge></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t text-xs text-muted">Queue fields per blueprint §14: event_id, tenant_id, branch_id, device_id, local_sequence, created_at, schema_version, idempotency_key, payload_hash, sync_status. Never silently overwrite posted records.</div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="font-bold text-navy">Device policy</div>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Allowed offline duration</span><span className="font-bold">24h</span></div>
              <div className="flex justify-between p-2 bg-white border rounded-lg"><span>Stale price rule</span><span className="font-bold">Require confirm</span></div>
              <div className="flex justify-between p-2 bg-white border rounded-lg"><span>Offline credit sales</span><span className="font-bold text-danger">Blocked</span></div>
              <div className="flex justify-between p-2 bg-soft border rounded-lg"><span>Cached catalog</span><span className="font-bold">1,248 SKUs</span></div>
            </div>
            <div className="mt-4 p-3 bg-navy text-white rounded-xl text-xs"><span className="opacity-70">Security:</span> Device registration + revocation, short offline entitlement window, no payroll cached, queue integrity, no trust in client totals.</div>
          </Card>

          <Card className="p-5">
            <div className="font-bold text-navy flex items-center gap-2"><Smartphone size={14}/> Registered devices</div>
            <div className="mt-3 space-y-2 text-sm"><div className="flex justify-between p-2.5 border rounded-xl"><span>Till 01 • Ikeja • POS</span><Badge variant="success">online</Badge></div><div className="flex justify-between p-2.5 border rounded-xl"><span>Tablet 02 • Yaba</span><Badge variant="warn">offline</Badge></div></div>
          </Card>
        </div>
      </div>
    </div>
  )
}
