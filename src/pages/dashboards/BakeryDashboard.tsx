import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Select } from '../../components/ui'
import { Modal } from '../../components/ui-extended'
import { useStore } from '../../lib/store'
import { DashboardShell } from './_shared'
import { ChefHat, Plus, ClipboardCheck, AlertTriangle } from 'lucide-react'
import { formatCurrency } from '../../lib/utils'
import { useRole } from '../../context/RoleContext'

export default function BakeryDashboard() {
  const { branch, role } = useRole()
  const store = useStore()
  const [showRecipe,setShowRecipe]=useState(false)
  const [showWO,setShowWO]=useState(false)
  const [recipeForm,setRecipeForm]=useState({name:'Butter Bread (Std)', output:'Butter Bread Loaf', outputQty:'40', cost:'920', sell:'1500'})
  const [woForm,setWoForm]=useState({recipe:'Butter Bread (Standard)', plan:'40'})
  const orders = store.data.productionOrders||[]
  const recipes = store.data.recipes||[]
  const title = role==='Bakery Owner' ? 'Bakery Owner — Profitability & Approvals' : role==='Bakery Manager' ? 'Bakery Manager — Production & Outlets' : 'Bakery BDO — Assigned Tasks'
  const subtitle = role==='Bakery Owner' ? 'Manage recipe costing, approve production, view outlet profitability and waste.' : role==='Bakery Manager' ? 'Create work orders, record yield/wastage, QC and allocate outlets.' : 'Your assigned production/sales/dispatch tasks — manage your queue.'
  return (
    <DashboardShell role={role} branch={branch} title={title} subtitle={subtitle}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 bg-navy text-white"><div className="text-xs opacity-70 uppercase font-bold">Today production</div><div className="text-2xl font-black mt-1">{orders.reduce((s:any,o:any)=> s+ (o.produced||0),0)} units</div><div className="text-xs opacity-60">{orders.length} work orders • {recipes.length} recipes</div></Card>
        <Card className="p-5 border-l-4 border-l-teal"><div className="text-xs font-bold uppercase text-muted">Avg yield</div><div className="text-2xl font-black text-navy mt-1">92%</div><div className="text-xs text-muted">Wastage 8% • flour 2kg over — manage</div></Card>
        <Card className="p-5 border-l-4 border-l-amber"><div className="text-xs font-bold uppercase text-muted">QC pending</div><div className="text-2xl font-black text-navy mt-1">{orders.filter((o:any)=> o.status==='qc_pending').length} batches</div><div className="text-xs text-muted">Needs manager approval</div></Card>
        <Card className="p-5"><div className="text-xs font-bold uppercase text-muted">Profitability</div><div className="text-2xl font-black text-navy mt-1">₦86,400</div><div className="text-xs text-muted">Today • margin 42%</div></Card>
      </div>

      <div className="flex gap-2"><Button onClick={()=> setShowWO(true)}><Plus size={14} className="mr-1"/> New work order</Button><Button variant="outline" onClick={()=> setShowRecipe(true)}><ChefHat size={14} className="mr-1"/> New recipe / BOM</Button><Link to="/app/bakery"><Button variant="outline">Bakery console →</Button></Link></div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-7"><CardHeader><CardTitle>Work orders — Manage yield / wastage</CardTitle><Badge variant="info">{orders.length} WOs</Badge></CardHeader><CardContent className="space-y-2">
          {orders.map((o:any)=><div key={o.id} className="p-3 rounded-xl border flex items-center justify-between bg-white">
            <div><div className="font-bold text-sm text-navy">{o.id} • {o.recipe} • plan {o.plan} → produced {o.produced} • {o.status}</div><div className="text-xs text-muted">Branch {o.branch} • cost {formatCurrency(o.cost||0)} • wastage {o.wastage}</div></div>
            <div className="flex gap-1"><Badge variant={o.status==='completed'?'success': o.status==='in_progress'?'info':'warn'}>{o.status.replace('_',' ')}</Badge>
              {o.status!=='completed' && <Button size="sm" variant="outline" className="h-7 text-xs" onClick={()=> store.update('productionOrders','id',o.id,{status:'completed', produced: o.plan, wastage: Math.max(0, (o.plan||0) - (o.produced||0))})}>Complete</Button>}
              {o.status==='qc_pending' && <Button size="sm" className="h-7 text-xs" onClick={()=> store.update('productionOrders','id',o.id,{status:'completed'})}>QC approve</Button>}
            </div>
          </div>)}
        </CardContent></Card>
        <Card className="col-span-12 lg:col-span-5"><CardHeader><CardTitle>Recipes — BOM costing manage</CardTitle><Badge variant="default">{recipes.length} recipes</Badge></CardHeader><CardContent className="space-y-2">
          {recipes.map((r:any)=><div key={r.id} className="p-3 rounded-xl border bg-soft/50 flex justify-between">
            <div><div className="font-bold text-sm text-navy">{r.name} → {r.output} x{r.outputQty}</div><div className="text-xs text-muted">Cost {formatCurrency(r.cost)} • Sell {formatCurrency(r.sell)} • Yield {r.yield||'96%'} • {r.branch}</div><div className="text-xs text-muted">{(r.ingredients||[]).map((ing:any)=> `${ing.name} ${ing.qty}`).join(' • ')}</div></div>
            <Badge variant="success">{r.status}</Badge>
          </div>)}
          <Button variant="outline" size="sm" className="w-full" onClick={()=> setShowRecipe(true)}>Create recipe</Button>
          <div className="text-xs bg-white border rounded-xl p-2">BOM → forecast → reserve ingredients → WO → actual usage/yield/wastage → QC → finished batch + expiry → outlets</div>
        </CardContent></Card>
      </div>

      <Modal open={showRecipe} onClose={()=> setShowRecipe(false)} title="New recipe — BOM" footer={<><Button variant="outline" onClick={()=> setShowRecipe(false)}>Cancel</Button><Button onClick={()=>{ store.add('recipes',{id:`RCP-${Date.now().toString().slice(-4)}`, name: recipeForm.name, output: recipeForm.output, outputQty: Number(recipeForm.outputQty), cost: Number(recipeForm.cost), sell: Number(recipeForm.sell), yield:'95%', branch:'Bakery Central', status:'active', ingredients:[{name:'Flour', qty:'1 bag', cost:450},{name:'Sugar', qty:'5kg', cost:180}]}); setShowRecipe(false)}}>Create recipe</Button></>}>
        <div className="space-y-3"><div><Label>Recipe name</Label><Input value={recipeForm.name} onChange={e=> setRecipeForm({...recipeForm, name:e.target.value})} /></div><div className="grid grid-cols-2 gap-3"><div><Label>Output item</Label><Input value={recipeForm.output} onChange={e=> setRecipeForm({...recipeForm, output:e.target.value})} /></div><div><Label>Output qty</Label><Input value={recipeForm.outputQty} onChange={e=> setRecipeForm({...recipeForm, outputQty:e.target.value})} /></div></div><div className="grid grid-cols-2 gap-3"><div><Label>Cost (BOM total)</Label><Input value={recipeForm.cost} onChange={e=> setRecipeForm({...recipeForm, cost:e.target.value})} /></div><div><Label>Sell price</Label><Input value={recipeForm.sell} onChange={e=> setRecipeForm({...recipeForm, sell:e.target.value})} /></div></div><div className="text-xs bg-soft border rounded-xl p-2">Add ingredients after creation in Bakery console — each ingredient links to product variant + unit</div></div>
      </Modal>
      <Modal open={showWO} onClose={()=> setShowWO(false)} title="New work order" footer={<><Button variant="outline" onClick={()=> setShowWO(false)}>Cancel</Button><Button onClick={()=>{ store.add('productionOrders',{id:`WO-${Date.now().toString().slice(-3)}`, recipe: woForm.recipe, branch:'Bakery Central', plan: Number(woForm.plan), produced:0, wastage:0, status:'in_progress', date: new Date().toISOString().slice(0,10), cost: Number(woForm.plan)*920}); setShowWO(false)}}>Create WO</Button></>}>
        <div className="space-y-3"><div><Label>Recipe</Label><Select value={woForm.recipe} onChange={e=> setWoForm({...woForm, recipe:e.target.value})}>{recipes.map((r:any)=><option key={r.id}>{r.name}</option>)}</Select></div><div><Label>Plan qty</Label><Input value={woForm.plan} onChange={e=> setWoForm({...woForm, plan:e.target.value})} /></div><div className="text-xs bg-soft border rounded-xl p-2">Reserves ingredients • Tracks consumption → yield → wastage → QC → outlet allocation</div></div>
      </Modal>
    </DashboardShell>
  )
}
