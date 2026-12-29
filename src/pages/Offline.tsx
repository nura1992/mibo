import { useState, useEffect } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { Stat } from '../components/ui-extended'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { Wifi, WifiOff, RefreshCw, AlertTriangle, CheckCircle2, Clock, Smartphone, Copy, Shield } from 'lucide-react'
import { formatCurrency } from '../lib/utils'
import { loadQueue, simulateSync, retryFailed, getLastSync, enqueue, nextSeq } from '../lib/idempotency'

export default function Offline() {
  const [queue, setQueue] = useState(()=> loadQueue())
  const [online, setOnline] = useState(navigator.onLine)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)

  const pending = queue.filter(q=> q.status==='pending'||q.status==='retrying').length
  const failed = queue.filter(q=> q.status==='failed_conflict').length
  const synced = queue.filter(q=> q.status==='synced').length

  useEffect(()=>{
    const onO = ()=> setOnline(true)
    const off = ()=> setOnline(false)
    window.addEventListener('online', onO); window.addEventListener('offline', off)
    return ()=> { window.removeEventListener('online', onO); window.removeEventListener('offline', off)}
  },[])

  const doSync = ()=>{
    setLoading(true); setError(null)
    setTimeout(()=>{
      try{
        if(!navigator.onLine) throw new Error('Still offline — queue preserved, no data loss. Will retry when online.')
        const r = simulateSync()
        setQueue(loadQueue())
        if(r.failed>0) setError(`${r.failed} conflict(s) — price changed, require cashier confirmation per policy.`)
      } catch(e:any){ setError(e.message)}
      setLoading(false)
    }, 800)
  }

  const doRetry = ()=>{
    retryFailed(); setQueue(loadQueue()); setLoading(true)
    setTimeout(()=>{ simulateSync(); setQueue(loadQueue()); setLoading(false) }, 600)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy flex items-center gap-2">{online? <Wifi size={20} className="text-teal"/> : <WifiOff size={20} className="text-amber"/>} Offline & Sync</h1>
          <p className="text-sm text-muted">PWA queue • Encrypted where supported • Idempotent sync • Conflict policy — pending vs confirmed always visible</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={doSync} disabled={loading}><RefreshCw size={14} className={`mr-1.5 ${loading?'animate-spin':''}`}/> {online? 'Sync now':'Queue preserved (offline)'}</Button>
          <Button onClick={doRetry} disabled={failed===0}>Retry failed ({failed})</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Connection" value={online? 'Online':'Offline'} sub={online? `Last sync ${getLastSync()? new Date(getLastSync()!).toLocaleTimeString(): '—'}` : 'Last sync 14:10 • 4G lost'} icon={<WifiOff size={12}/>} />
        <Stat label="Pending" value={String(pending)} sub="Unique idempotency keys" icon={<Clock size={12}/>} />
        <Stat label="Failed" value={String(failed)} sub="Price changed • need confirm" icon={<AlertTriangle size={12}/>} />
        <Stat label="Synced today" value={String(synced)} sub="0 lost • outbox persisted" icon={<CheckCircle2 size={12}/>} />
      </div>

      {error && <ErrorState title="Sync conflict" desc={error} retry={doRetry} correlationId={`corr-${Math.random().toString(36).slice(2,8)}`} />}

      {loading ? <TableSkeleton rows={4} cols={5} /> : queue.length===0 ? (
        <EmptyState icon="📱" title="Queue empty — all caught up" desc="Offline sales are queued with event_id, local_seq, schema_version, idempotency_key, payload_hash. Local queue cleared only after server ACK. Sensitive payroll never cached." action={<Button variant="outline" onClick={()=>{ const seq = Math.floor(Math.random()*9000); const id=`EVT-${Date.now()}`; enqueue({ id, localSeq: nextSeq('Till 01'), type:'sale.create', branch:'Ikeja Mall', till:'Till 01', amount: 5200, payload:{ test:true}} as any); setQueue(loadQueue()) }}>Simulate offline sale</Button>} />
      ) : (
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 overflow-hidden">
            <div className="p-4 border-b flex justify-between"><div className="font-bold text-navy">Sync queue — Device queue</div><Badge variant={online? 'success':'warn'}>{online? 'Live':'Encrypted where supported'}</Badge></div>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3 text-left">Event</th><th className="px-4 py-3 text-left">Branch/Till</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-center">Attempts</th><th className="px-4 py-3 text-center">Status</th><th className="px-4 py-3" /></tr></thead>
                <tbody className="divide-y">
                  {queue.map(q=>(
                    <tr key={q.id} className="hover:bg-soft/40">
                      <td className="px-4 py-3"><div className="mono font-semibold text-navy text-xs">{q.id} • seq {q.localSeq}</div><div className="text-xs text-muted mono flex items-center gap-1">{q.idempotencyKey.slice(0,28)}… <Copy size={10} className="cursor-pointer" onClick={()=>navigator.clipboard.writeText(q.idempotencyKey)}/></div><div className="text-xs text-muted">{q.type} • {new Date(q.createdAt).toLocaleTimeString()}</div>{q.error && <div className="text-xs text-danger">{q.error}</div>}</td>
                      <td className="px-4 py-3 text-xs">{q.branch} • {q.till}</td>
                      <td className="px-4 py-3 text-right font-bold">{q.amount? formatCurrency(q.amount):'—'}</td>
                      <td className="px-4 py-3 text-center">{q.attempts}</td>
                      <td className="px-4 py-3 text-center"><Badge variant={q.status==='synced'?'success': q.status==='failed_conflict'?'danger':'warn'}>{q.status.replace('_',' ')}</Badge></td>
                      <td className="px-4 py-3 text-right"><Button variant="ghost" size="sm" onClick={()=>{ navigator.clipboard.writeText(q.payloadHash);}}>Copy hash</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-muted">Queue fields per blueprint §14: event_id, tenant_id, branch_id, device_id, local_sequence, created_at, schema_version, idempotency_key, payload_hash, sync_status. Never silently overwrite posted records. Retry with backoff, preserve original device event.</div>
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
              <div className="mt-4 p-3 bg-navy text-white rounded-xl text-xs flex gap-2"><Shield size={12} className="shrink-0 mt-0.5"/> <span>Device registration + revocation, short offline entitlement, no payroll cached, queue integrity, no trust in client totals.</span></div>
            </Card>

            <Card className="p-5">
              <div className="font-bold text-navy flex items-center gap-2"><Smartphone size={14}/> Registered devices</div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between p-2.5 border rounded-xl"><span>Till 01 • Ikeja • POS</span><Badge variant="success">trusted • online</Badge></div>
                <div className="flex justify-between p-2.5 border rounded-xl"><span>Tablet 02 • Yaba</span><Badge variant={online? 'success':'warn'}>{online? 'online':'offline'}</Badge></div>
              </div>
              <div className="mt-3 text-xs text-muted">Service worker: <span className="mono font-bold text-navy">{'serviceWorker' in navigator? 'active':'unsupported'}</span> • PWA: <span className="mono">{window.matchMedia('(display-mode: standalone)').matches? 'installed':'browser'}</span></div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
