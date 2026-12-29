import { Card, Button, Input, Badge } from '../components/ui'
import { products } from '../data/mock'
import { Search, Filter, Plus, QrCode, Upload, MoreHorizontal, AlertTriangle } from 'lucide-react'
import { formatCurrency } from '../lib/utils'
import { useState } from 'react'

export default function Products() {
  const [q,setQ]=useState('')
  const filtered = products.filter(p=> p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Product Catalogue</h1>
          <p className="text-sm text-muted">SKU, variants, barcodes, prices, tax class, supplier mapping — tenant-scoped • Ledger-backed stock</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Upload size={14} className="mr-1.5"/> Import CSV</Button>
          <Button size="sm"><Plus size={14} className="mr-1.5"/> New Product</Button>
        </div>
      </div>

      <Card className="p-4 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[260px] relative">
          <Search size={16} className="absolute left-3 top-3 text-muted"/>
          <Input placeholder="Search by name, SKU, barcode..." className="pl-9" value={q} onChange={e=>setQ(e.target.value)} />
        </div>
        <select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm">
          <option>All categories</option><option>Beverages</option><option>Pharmacy</option><option>Bakery</option>
        </select>
        <Button variant="outline" size="sm"><Filter size={14} className="mr-1.5"/> Filters</Button>
        <Button variant="outline" size="sm"><QrCode size={14} className="mr-1.5"/> Print labels</Button>
      </Card>

      <Card>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Product</th>
                <th className="text-left px-4 py-3 font-semibold">Category</th>
                <th className="text-right px-4 py-3 font-semibold">Price</th>
                <th className="text-right px-4 py-3 font-semibold">Cost</th>
                <th className="text-right px-4 py-3 font-semibold">Stock</th>
                <th className="text-left px-4 py-3 font-semibold">Barcode</th>
                <th className="text-center px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(p=>(
                <tr key={p.id} className="hover:bg-soft/50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-navy">{p.name}</div>
                    <div className="text-xs text-muted mono">{p.id}</div>
                  </td>
                  <td className="px-4 py-3"><Badge variant="muted">{p.category}</Badge></td>
                  <td className="px-4 py-3 text-right font-bold text-navy">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-3 text-right text-muted">{formatCurrency(p.cost)}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={`font-bold ${p.status==='low'? 'text-danger':'text-navy'}`}>{p.stock}</span>
                    {p.status==='low' && <AlertTriangle size={12} className="inline ml-1 text-danger"/>}
                  </td>
                  <td className="px-4 py-3 mono text-xs">{p.barcode}</td>
                  <td className="px-4 py-3 text-center"><Badge variant={p.status==='low'? 'danger':'success'}>{p.status}</Badge></td>
                  <td className="px-4 py-3 text-right"><button className="p-1.5 hover:bg-soft rounded-lg"><MoreHorizontal size={14}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 flex items-center justify-between text-xs text-muted border-t">
          <span>Showing {filtered.length} of {products.length} products • PostgreSQL row-level security • Tenant-scoped unique constraints</span>
          <span>Page 1 of 1</span>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Valuation</div>
          <div className="text-xl font-black text-navy mt-1">₦ 8,475,000</div>
          <div className="text-xs text-muted">FIFO • Derived from immutable stock ledger</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Low stock</div>
          <div className="text-xl font-black text-danger mt-1">12 SKUs</div>
          <div className="text-xs text-muted">Reorder suggestions available</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Expiring soon</div>
          <div className="text-xl font-black text-amber mt-1">8 batches • 7 days</div>
          <div className="text-xs text-muted">FEFO picking enabled for pharmacy</div>
        </Card>
      </div>
    </div>
  )
}
