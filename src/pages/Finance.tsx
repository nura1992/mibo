import { Card, Badge, Button } from '../components/ui'
import { formatCurrency } from '../lib/utils'
import { Wallet, ArrowUpRight, ArrowDownRight, Landmark, Receipt, RefreshCw } from 'lucide-react'

export default function Finance() {
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-black text-navy">Finance & Cash Management</h1>
          <p className="text-sm text-muted">Wallet ledger, cashbook, receivables/payables, expenses, bank reconciliation — period immutable</p>
        </div>
        <Button variant="outline"><Receipt size={14} className="mr-1.5"/> Close Period</Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-5 bg-navy text-white">
          <div className="text-xs opacity-70 flex items-center gap-1"><Wallet size={12}/> Cash position</div>
          <div className="text-xl font-black mt-1">₦ 4,210,000</div>
          <div className="text-xs opacity-70">Across 4 branches • 6 tills</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Receivables</div>
          <div className="text-xl font-black text-navy">₦ 3,420,000</div>
          <div className="text-xs text-danger flex items-center gap-1"><ArrowUpRight size={12}/> 42 overdue</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Payables</div>
          <div className="text-xl font-black text-navy">₦ 1,980,000</div>
          <div className="text-xs text-muted flex items-center gap-1"><ArrowDownRight size={12}/> Due in 7 days ₦ 420k</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Wallet (Moniepoint float)</div>
          <div className="text-xl font-black text-teal">₦ 620,000</div>
          <div className="text-xs text-muted">Ledger • Not mutable balance</div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <div className="p-4 border-b flex items-center justify-between">
            <div className="font-bold text-navy">Payment Attempts • Today</div>
            <Badge variant="success">Verified only = paid</Badge>
          </div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
                <tr><th className="px-4 py-3 text-left">Time</th><th className="px-4 py-3 text-left">Invoice</th><th className="px-4 py-3 text-left">Provider</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-left">Status</th></tr>
              </thead>
              <tbody className="divide-y">
                {[
                  {t:'14:21', inv:'INV-88421', prov:'Moniepoint • LA-POS-8821', amt:42500, status:'succeeded', settle:'settled'},
                  {t:'13:44', inv:'INV-88420', prov:'Paystack', amt:18200, status:'succeeded', settle:'pending'},
                  {t:'13:02', inv:'INV-88419', prov:'Moniepoint', amt:12000, status:'failed', settle:'—'},
                  {t:'12:18', inv:'INV-88418', prov:'Flutterwave', amt:8750, status:'unknown', settle:'reconciliation required'},
                ].map(r=>(
                  <tr key={r.t} className="hover:bg-soft/40">
                    <td className="px-4 py-3 text-xs">{r.t}</td>
                    <td className="px-4 py-3 font-medium">{r.inv}</td>
                    <td className="px-4 py-3 text-xs">{r.prov}</td>
                    <td className="px-4 py-3 text-right font-bold">{formatCurrency(r.amt)}</td>
                    <td className="px-4 py-3"><Badge variant={r.status==='succeeded'?'success': r.status==='failed'?'danger':'warn'}>{r.status}</Badge><span className="ml-1 text-xs text-muted hidden lg:inline">• {r.settle}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-4">
          <div className="font-bold text-navy flex items-center gap-2"><Landmark size={16}/> Reconciliation</div>
          <p className="text-xs text-muted mt-1">Matched vs provider settlement • Never auto-resolve amount mismatch as success</p>
          <div className="mt-4 space-y-2">
            <div className="p-3 rounded-xl bg-[#E6F7F4] border border-teal-100 flex justify-between"><span className="text-sm font-medium">Matched</span><span className="font-bold text-teal">42</span></div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex justify-between"><span className="text-sm font-medium">Unmatched</span><span className="font-bold text-amber">3</span></div>
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex justify-between"><span className="text-sm font-medium">Amount mismatch</span><span className="font-bold text-danger">1</span></div>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-3"><RefreshCw size={14} className="mr-1.5"/> Run reconciliation</Button>
        </Card>
      </div>
    </div>
  )
}
