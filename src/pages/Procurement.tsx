import { Card, Badge, Button } from '../components/ui'
import { purchases } from '../data/mock'
import { formatCurrency } from '../lib/utils'

export default function Procurement() {
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-black text-navy">Procurement & Suppliers</h1>
          <p className="text-sm text-muted">Requisition → Approval → PO → Goods receipt → Supplier invoice → Payable • Maker-checker</p>
        </div>
        <Button>Create Purchase Order</Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {[
          { title:'Reorder suggestions', count:12, desc:'Low stock triggers • Based on 14-day velocity', color:'bg-amber-50 border-amber-200' },
          { title:'Pending approvals', count:3, desc:'POs over ₦300k need manager', color:'bg-soft border-[#E5E7EB]' },
          { title:'Goods to receive', count:5, desc:'Ordered but not yet inspected', color:'bg-teal-50 border-teal-100' },
        ].map(k=>(
          <Card key={k.title} className={`p-5 border ${k.color}`}>
            <div className="text-xs font-bold uppercase tracking-wide text-muted">{k.title}</div>
            <div className="text-2xl font-black text-navy mt-1">{k.count}</div>
            <div className="text-xs text-muted">{k.desc}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="p-4 border-b flex items-center justify-between">
          <div className="font-bold text-navy">Purchase Orders</div>
          <Badge variant="info">Maker-checker enabled</Badge>
        </div>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
              <tr><th className="px-4 py-3 text-left">PO #</th><th className="px-4 py-3 text-left">Supplier</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Date</th></tr>
            </thead>
            <tbody className="divide-y">
              {purchases.map(p=>(
                <tr key={p.id} className="hover:bg-soft/40">
                  <td className="px-4 py-3 font-semibold text-navy">{p.id}</td>
                  <td className="px-4 py-3">{p.supplier}</td>
                  <td className="px-4 py-3 text-xs">{p.branch}</td>
                  <td className="px-4 py-3 text-right font-bold">{formatCurrency(p.amount)}</td>
                  <td className="px-4 py-3"><Badge variant={p.status==='received'?'success': p.status==='ordered'?'info':'warn'}>{p.status.replace('_',' ')}</Badge></td>
                  <td className="px-4 py-3 text-xs text-muted">{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-5">
        <div className="font-bold text-navy">Supplier Statement Preview • Dangote Flour Mills</div>
        <div className="mt-3 grid md:grid-cols-4 gap-4 text-sm">
          <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Payable balance</div><div className="font-black text-navy">₦ 1,200,000</div></div>
          <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Last payment</div><div className="font-bold">₦ 450k • 2026-12-20</div></div>
          <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">Avg lead time</div><div className="font-bold">2.4 days</div></div>
          <div className="bg-soft rounded-xl p-3"><div className="text-xs text-muted">On-time rate</div><div className="font-bold text-teal">96%</div></div>
        </div>
      </Card>
    </div>
  )
}
