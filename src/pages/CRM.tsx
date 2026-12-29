import { Card, Badge, Button, Input } from '../components/ui'
import { customers } from '../data/mock'
import { formatCurrency } from '../lib/utils'
import { Search, Plus, Phone, CreditCard, TrendingUp } from 'lucide-react'

export default function CRM() {
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-black text-navy">Customers & Debt</h1>
          <p className="text-sm text-muted">CRM, loyalty, credit limit, receivable, statements, debt ageing, reminders — customer 1:N sales/invoices</p>
        </div>
        <Button><Plus size={14} className="mr-1.5"/> New Customer</Button>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        <Card className="p-4 lg:col-span-3 flex gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-3 text-muted"/>
            <Input placeholder="Search customers by name, phone, segment..." className="pl-9" />
          </div>
          <select className="px-3 py-2.5 bg-white border rounded-xl text-sm"><option>All segments</option><option>Retail</option><option>Wholesale</option></select>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-danger/10 flex items-center justify-center text-danger"><CreditCard size={18}/></div>
          <div><div className="text-xs text-muted">Total receivables</div><div className="font-black text-navy">₦ 3,420,000</div></div>
        </Card>
      </div>

      <Card>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
              <tr><th className="px-4 py-3 text-left">Customer</th><th className="px-4 py-3 text-left">Phone</th><th className="px-4 py-3 text-left">Branch</th><th className="px-4 py-3 text-left">Segment</th><th className="px-4 py-3 text-right">Balance</th><th className="px-4 py-3 text-right">Credit Limit</th><th className="px-4 py-3 text-center">Risk</th></tr>
            </thead>
            <tbody className="divide-y">
              {customers.map(c=>(
                <tr key={c.id} className="hover:bg-soft/40">
                  <td className="px-4 py-3"><div className="font-semibold text-navy">{c.name}</div><div className="text-xs text-muted mono">{c.id}</div></td>
                  <td className="px-4 py-3 flex items-center gap-1.5"><Phone size={12} className="text-muted"/> {c.phone}</td>
                  <td className="px-4 py-3 text-xs">{c.branch}</td>
                  <td className="px-4 py-3"><Badge variant="muted">{c.segment}</Badge></td>
                  <td className={`px-4 py-3 text-right font-bold ${c.balance>0? 'text-danger':'text-navy'}`}>{formatCurrency(c.balance)}</td>
                  <td className="px-4 py-3 text-right text-muted">{formatCurrency(c.creditLimit)}</td>
                  <td className="px-4 py-3 text-center">{c.balance > c.creditLimit*0.8 ? <Badge variant="danger">High</Badge> : c.balance>0 ? <Badge variant="warn">Watch</Badge> : <Badge variant="success">Clear</Badge>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="font-bold text-navy flex items-center gap-2"><TrendingUp size={16} className="text-teal"/> Debt Ageing</div>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span>Current</span><span className="font-bold">₦ 1,820,000</span></div>
            <div className="flex justify-between"><span>1-30 days</span><span className="font-bold">₦ 400,000</span></div>
            <div className="flex justify-between"><span>31-60 days</span><span className="font-bold text-amber">₦ 620,000</span></div>
            <div className="flex justify-between"><span>60+ days</span><span className="font-bold text-danger">₦ 580,000</span></div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="font-bold text-navy">Customer Statement • Bulk Mart Ltd</div>
          <div className="mt-3 text-xs text-muted">INV-88419 • ₦312,000 • Credit • Due 2026-12-30 • Allocated ₦0 • Balance ₦312,000</div>
          <Button variant="outline" size="sm" className="mt-3">Send WhatsApp reminder</Button>
        </Card>
      </div>
    </div>
  )
}
