import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui'
import { TableSkeleton, EmptyState, ErrorState } from '../components/Skeletons'
import { useAsync, simulateFetch } from '../hooks/useAsync'
import { Stat, Tabs, Toolbar, SearchInput } from '../components/ui-extended'
import { waybillsExtended } from '../data/mock-extended'
import { MapPinned, Truck, Package, Clock, CheckCircle2, Navigation, User, Shield } from 'lucide-react'

export default function Logistics() {
  const _async = useAsync(()=> simulateFetch(true, {delay:480}), [])
  if(_async.isLoading) return <div className="space-y-5"><div className="h-7 w-48 bg-[#E5E7EB]/70 rounded animate-pulse"/><TableSkeleton rows={5} cols={6} /></div>
  if(_async.isError) return <ErrorState title="Failed to load" desc={_async.error||'Ledger unavailable — tenant isolation preserved.'} retry={_async.reload} correlationId={_async.correlationId} />
  const [tab,setTab]=useState(0)
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy flex items-center gap-2"><MapPinned size={20}/> Logistics & Waybill</h1>
          <p className="text-sm text-muted">Delivery request • Dispatch • Waybill • Carrier/driver/vehicle • POD • Interstate • Reconciliation</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Import waybills</Button>
          <Button><Truck size={14} className="mr-1.5"/> New waybill</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Pending dispatch" value="2" sub="Approval required for Ibadan" icon={<Clock size={12}/>} />
        <Stat label="In transit" value="1" sub="WB-8821 • 62% done" icon={<Truck size={12}/>} />
        <Stat label="Delivered today" value="8" sub="POD captured 7" icon={<CheckCircle2 size={12}/>} />
        <Stat label="Value in transit" value="₦640,000" sub="4 waybills active" icon={<Package size={12}/>} />
      </div>

      <Tabs tabs={['Waybills','Fleet','POD & exceptions']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar left={<SearchInput placeholder="Search WB, order, driver, route…" />} right={<><select className="px-3 py-2 bg-white border rounded-xl text-sm"><option>All statuses</option><option>In transit</option><option>Pending dispatch</option></select><Button variant="outline" size="sm">Track on map</Button></>} />
          <div className="grid gap-4">
            {waybillsExtended.map(w=>(
              <Card key={w.id} className="p-4">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <div className="font-black text-navy">{w.id} • {w.order}</div>
                    <div className="text-xs text-muted">{w.from} → {w.to} • {w.customer}</div>
                  </div>
                  <div className="text-right">
                    <Badge variant={w.status==='in_transit'?'info': w.status==='delivered'?'success': w.status==='pending_dispatch'?'warn':'muted'}>{w.status.replace('_',' ')}</Badge>
                    <div className="text-xs text-muted mt-1">{w.eta}</div>
                  </div>
                </div>
                <div className="mt-3 grid md:grid-cols-4 gap-3 text-sm">
                  <div className="bg-soft border rounded-xl p-3"><div className="text-xs text-muted">Driver</div><div className="font-bold text-navy flex items-center gap-1"><User size={12}/> {w.driver}</div></div>
                  <div className="bg-soft border rounded-xl p-3"><div className="text-xs text-muted">Vehicle</div><div className="font-bold">{w.vehicle}</div></div>
                  <div className="bg-soft border rounded-xl p-3"><div className="text-xs text-muted">Items / Value</div><div className="font-bold">{w.items} • ₦{w.value.toLocaleString()}</div></div>
                  <div className="bg-soft border rounded-xl p-3"><div className="text-xs text-muted">Route progress</div><div className="mt-1 h-2 bg-white border rounded-full overflow-hidden"><div className="h-full bg-teal rounded-full" style={{width:`${w.progress}%`}}/></div><div className="text-xs font-bold mt-1">{w.progress}%</div></div>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline"><Navigation size={12} className="mr-1"/> Track</Button>
                  <Button size="sm" variant="outline"><Package size={12} className="mr-1"/> View manifest</Button>
                  {w.status==='in_transit' && <Button size="sm">Confirm POD</Button>}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab===1 && (
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { v:'LA 234 AAA', t:'Van • 2T', d:'Musa Ibrahim', s:'On route Ikeja→Ibadan' },
            { v:'LA 881 KJA', t:'Bike', d:'Kelechi N.', s:'Available' },
            { v:'LA 122 MNB', t:'Van • 1.5T', d:'Ayo B.', s:'Loading Bakery' },
          ].map(f=>(
            <Card key={f.v} className="p-5">
              <div className="font-black text-navy">{f.v}</div>
              <div className="text-xs text-muted">{f.t} • Driver {f.d}</div>
              <div className="mt-3 p-2 bg-soft border rounded-xl text-xs"><Shield size={12} className="inline mr-1"/> Status: {f.s}</div>
            </Card>
          ))}
        </div>
      )}

      {tab===2 && (
        <Card className="p-5">
          <div className="font-bold text-navy">Proof of Delivery — WB-8820</div>
          <div className="mt-3 grid md:grid-cols-2 gap-4">
            <div className="bg-soft border rounded-xl p-4"><div className="text-xs text-muted">Delivered at</div><div className="font-bold text-navy">2026-12-29 10:12am • Ikorodu • Signed by A. Bello (receiver)</div><div className="mt-3 w-full h-24 bg-white border border-dashed rounded-xl flex items-center justify-center text-xs text-muted">📸 POD photo + signature captured</div></div>
            <div className="space-y-2">
              <div className="p-3 border rounded-xl flex justify-between text-sm"><span>Quantity match?</span><span className="font-bold text-teal">Yes • 18/18</span></div>
              <div className="p-3 border rounded-xl flex justify-between text-sm"><span>Stock ledger posted?</span><span className="font-bold">GRN-style in-transit → received</span></div>
              <Button variant="outline" className="w-full">Reconcile custody & liability</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
