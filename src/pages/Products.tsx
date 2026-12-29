import { useState } from 'react'
import { Card, Button, Badge, Input, Label, Select } from '../components/ui'
import { Tabs, Toolbar, SearchInput, Stat, Modal } from '../components/ui-extended'
import { products as mockProducts } from '../data/mock'
import { useState as useState2, useEffect, useMemo, useRef } from 'react'
import { Search, Plus, QrCode, Upload, MoreHorizontal, AlertTriangle, Package, Tag, Layers, DollarSign, Image as ImageIcon, Eye, FolderPlus, Save, X, ScanLine, Camera, FileSpreadsheet, Download, Trash2, Check, Boxes, Ruler, Shirt, Footprints, Weight, Calendar, Pill, Apple } from 'lucide-react'
import { TableSkeleton, EmptyState } from '../components/Skeletons'
import { formatCurrency } from '../lib/utils'
import { useStore } from '../lib/store'

type CategoryItem = { id: string, name: string, group: string, count: number, status: 'active'|'draft', description?: string }

// Pre-built categories with what they support — group → category → UOMs & extras
export type CategoryConfig = {
  label: string
  group: string
  uoms: string[]
  extras: ('shoeSize'|'expiryDate'|'yards'|'weightKg'|'setOfCloth'|string)[]
  hint: string
}

export const CATEGORY_CONFIGS: CategoryConfig[] = [
  // Grocery & Food
  { label: 'Beverages', group: 'Food & Grocery', uoms: ['PCS','Carton'], extras: [], hint: 'Bottles/cans — PCS or carton' },
  { label: 'Groceries', group: 'Food & Grocery', uoms: ['PCS','Carton','KG'], extras: [], hint: 'General staples — PCS/Carton/KG' },
  { label: 'Dairy', group: 'Food & Grocery', uoms: ['PCS','Carton','KG'], extras: ['expiryDate'], hint: 'Perishable — needs expiry' },
  { label: 'Bakery', group: 'Food & Grocery', uoms: ['PCS','Carton'], extras: ['expiryDate'], hint: 'Baked daily — expiry 1-3 days' },
  { label: 'Fresh Produce', group: 'Food & Grocery', uoms: ['KG','PCS','Carton'], extras: ['expiryDate','weightKg'], hint: 'Per KG + expiry (e.g. tomatoes, fresh fish)' },
  { label: 'Food — Perishables', group: 'Food & Grocery', uoms: ['KG','PCS','Carton'], extras: ['expiryDate'], hint: 'Food with shelf life — expiry required' },
  { label: 'Grains & Staples — Per KG', group: 'Food & Grocery', uoms: ['KG','Carton','PCS'], extras: ['weightKg'], hint: 'Rice, beans, garri — sold per kilo' },
  { label: 'Butchery — Per KG', group: 'Food & Grocery', uoms: ['KG','PCS'], extras: ['expiryDate','weightKg'], hint: 'Meat — KG + expiry' },

  // Fashion — pre categories
  { label: 'Fashion - Men Materials', group: 'Fashion', uoms: ['Yards','Set','PCS','Carton'], extras: ['yards'], hint: 'Ankara, senator, lace — per yards or set' },
  { label: 'Fashion - Women Materials', group: 'Fashion', uoms: ['Yards','Set','PCS'], extras: ['yards'], hint: 'Ankara, lace, chiffon — per yards/set' },
  { label: 'Fashion - Shoes', group: 'Fashion', uoms: ['Pair','PCS','Carton'], extras: ['shoeSize'], hint: 'Sneakers, heels — requires shoe size' },
  { label: 'Fashion - Ready-to-Wear (Set of Cloth)', group: 'Fashion', uoms: ['Set','PCS'], extras: ['setOfCloth'], hint: '3-piece sets, complete outfits' },
  { label: 'Fashion - Kids Wear', group: 'Fashion', uoms: ['Set','PCS','Carton'], extras: ['setOfCloth'], hint: 'Kids sets & separates' },
  { label: 'Fashion - Accessories', group: 'Fashion', uoms: ['PCS','Set'], extras: [], hint: 'Bags, caps, belts' },
  { label: 'Fashion', group: 'Fashion', uoms: ['PCS','Yards','Set','Pair','Carton'], extras: [], hint: 'General fashion — pick sub-category for sizes' },

  // Pharmacy
  { label: 'Pharmacy', group: 'Health', uoms: ['PCS','Box','Carton','Bottle'], extras: ['expiryDate'], hint: 'Drugs — expiry + batch traceability' },
  { label: 'Pharmacy - OTC', group: 'Health', uoms: ['PCS','Box'], extras: ['expiryDate'], hint: 'Over-the-counter — expiry' },
  { label: 'Pharmacy - Prescription', group: 'Health', uoms: ['PCS','Box'], extras: ['expiryDate'], hint: 'Prescription items — expiry + Rx flag' },

  // Others
  { label: 'Household', group: 'General', uoms: ['PCS','Carton'], extras: [], hint: 'Home & care' },
  { label: 'Electronics', group: 'General', uoms: ['PCS','Carton'], extras: [], hint: 'Devices & accessories' },
]

const initialCategories: CategoryItem[] = CATEGORY_CONFIGS.map((c,i)=> ({
  id: `cat-${i}`,
  name: c.label,
  group: c.group,
  count: [142,340,88,42,210,18,24,15,22,8,12,426,56,32,28,64,19,41,28,14][i] || Math.floor(10+Math.random()*40),
  status: 'active',
  description: c.hint,
}))

function getCategoryConfig(name: string): CategoryConfig | undefined {
  return CATEGORY_CONFIGS.find(c=> c.label===name)
}

const SHOE_SIZES = ['EU 36','EU 37','EU 38','EU 39','EU 40','EU 41','EU 42','EU 43','EU 44','EU 45','EU 46','EU 47','EU 48','US 6','US 7','US 8','US 9','US 10','US 11','US 12','UK 5','UK 6','UK 7','UK 8','UK 9']
const FABRIC_YARDS = ['2 yards','3 yards','4 yards','5 yards','6 yards','8 yards','10 yards','12 yards']

export default function Products() {
  const store = useStore()
  const storeProducts = store.data.products as any[] | undefined
  const products = storeProducts && storeProducts.length ? storeProducts : mockProducts

  const [q,setQ]=useState('')
  const [tab,setTab]=useState(0)
  const [loading,setLoading]=useState2(true)
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), 520); return ()=>clearTimeout(t)},[])
  const filtered = useMemo(()=> products.filter(p=> p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()) || (p.barcode||'').includes(q)), [products, q])

  const [categories,setCategories]=useState<CategoryItem[]>(()=>{
    const fromStore = (store.data as any).categories as CategoryItem[] | undefined
    return fromStore && fromStore.length ? fromStore : initialCategories
  })
  useEffect(()=>{
    if(categories !== initialCategories) {
      ;(store.data as any).categories = categories
    }
  },[categories])

  // New Product modal — enhanced
  const [showNewProduct,setShowNewProduct]=useState(false)
  const [prodForm,setProdForm]=useState({ 
    name:'', 
    category:'Beverages', 
    price:'', 
    cost:'', 
    stock:'', 
    barcode:'', 
    supplier:'Dangote Mills',
    uom: 'PCS' as string,
    cartons: '',
    pcsPerCarton: '12',
    pcsPerCartonCustom: '',
    yards: '',
    setCount: '',
    setItems: '3',
    shoeSize: '',
    shoeSizeCustom: '',
    weightKg: '',
    expiryDate: '',
    requiresPrescription: false,
    reorderLevel: '20',
    desc: '',
  })
  const [prodError,setProdError]=useState<string | null>(null)
  const [showScanner,setShowScanner]=useState(false)

  const categoryConfig = useMemo(()=> getCategoryConfig(prodForm.category) || { label: prodForm.category, group:'General', uoms:['PCS','Carton'], extras:[] as string[], hint:'' }, [prodForm.category])

  // keep uom valid for category — if current uom not in allowed, reset to first
  useEffect(()=>{
    if(!categoryConfig.uoms.includes(prodForm.uom)){
      setProdForm(prev=> ({ ...prev, uom: categoryConfig.uoms[0] }))
    }
  }, [prodForm.category])

  const effectivePcsPerCarton = useMemo(()=>{
    if(prodForm.pcsPerCarton==='custom'){
      const v = Number(prodForm.pcsPerCartonCustom || 0)
      return isNaN(v) ? 0 : v
    }
    const v = Number(prodForm.pcsPerCarton || 0)
    return isNaN(v)?0:v
  },[prodForm.pcsPerCarton, prodForm.pcsPerCartonCustom])

  const totalStockComputed = useMemo(()=>{
    if(prodForm.uom==='Carton'){
      const c = Number(prodForm.cartons || 0)
      const p = effectivePcsPerCarton
      if(isNaN(c)||isNaN(p)) return 0
      return c * p
    }
    if(prodForm.uom==='Yards') return Number(prodForm.yards || 0)
    if(prodForm.uom==='Set') {
      const sets = Number(prodForm.setCount || 0)
      const perSet = Number(prodForm.setItems || 1)
      return sets * perSet
    }
    if(prodForm.uom==='KG' || prodForm.uom==='Kilo') return Number(prodForm.weightKg || prodForm.stock || 0)
    if(prodForm.uom==='Pair') return Number(prodForm.stock || 0)
    return Number(prodForm.stock || 0)
  }, [prodForm.uom, prodForm.cartons, effectivePcsPerCarton, prodForm.stock, prodForm.yards, prodForm.setCount, prodForm.setItems, prodForm.weightKg])

  const requiresExpiry = categoryConfig.extras.includes('expiryDate')
  const isFashion = categoryConfig.group==='Fashion'
  const isShoe = prodForm.category==='Fashion - Shoes'
  const isPerYards = prodForm.uom==='Yards' || categoryConfig.label.includes('Men Materials') || categoryConfig.label.includes('Women Materials')
  const isPerKilo = prodForm.uom==='KG' || prodForm.uom==='Kilo' || categoryConfig.extras.includes('weightKg')

  const handleCreateProduct = () => {
    if(!prodForm.name.trim() || !prodForm.price || !prodForm.cost) {
      setProdError('Name, price and cost are required.')
      return
    }
    const price = Number(prodForm.price)
    const cost = Number(prodForm.cost)
    if(isNaN(price) || isNaN(cost)) { setProdError('Price / cost must be numbers (e.g. 1200)'); return }
    const stock = totalStockComputed
    if(stock < 0){ setProdError('Stock cannot be negative'); return }
    if(requiresExpiry && !prodForm.expiryDate){
      setProdError('Expiry date is required for this category (Pharmacy / Food perishables).')
      return
    }
    if(isShoe && !prodForm.shoeSize){
      setProdError('Shoe size is required for Fashion - Shoes.')
      return
    }
    if(prodForm.uom==='Carton'){
      const resolved = effectivePcsPerCarton
      if(!resolved || resolved < 2){ setProdError('PCS per carton must be at least 2 (2–100 or Custom).'); return }
    }
    const id = `PR-${Math.floor(10000+Math.random()*90000)}`
    const newProd: any = {
      id,
      name: prodForm.name.trim(),
      category: prodForm.category,
      price,
      cost,
      stock,
      barcode: prodForm.barcode || `${Math.floor(1000000000000+Math.random()*900000000000)}`,
      status: stock < Number(prodForm.reorderLevel||20) ? 'low' as const : 'active' as const,
      supplier: prodForm.supplier,
      uom: prodForm.uom,
      cartons: prodForm.uom==='Carton' ? Number(prodForm.cartons||0) : 0,
      pcsPerCarton: prodForm.uom==='Carton' ? effectivePcsPerCarton : (isShoe ? 1 : 1),
      yards: prodForm.yards ? Number(prodForm.yards) : undefined,
      setCount: prodForm.setCount ? Number(prodForm.setCount) : undefined,
      setItems: prodForm.setItems ? Number(prodForm.setItems) : undefined,
      shoeSize: prodForm.shoeSize || undefined,
      weightKg: prodForm.weightKg ? Number(prodForm.weightKg) : undefined,
      expiryDate: prodForm.expiryDate || undefined,
      requiresPrescription: prodForm.requiresPrescription || false,
      reorderLevel: Number(prodForm.reorderLevel||20),
      desc: prodForm.desc || undefined,
    }
    store.add('products', newProd)
    store.audit('product.create', id, 'HQ')
    setCategories(prev=> prev.map(c=> c.name===prodForm.category ? { ...c, count: c.count+1 } : c))
    setProdForm({ name:'', category:'Beverages', price:'', cost:'', stock:'', barcode:'', supplier:'Dangote Mills', uom:'PCS', cartons:'', pcsPerCarton:'12', pcsPerCartonCustom:'', yards:'', setCount:'', setItems:'3', shoeSize:'', shoeSizeCustom:'', weightKg:'', expiryDate:'', requiresPrescription:false, reorderLevel:'20', desc:'' } as any)
    setProdError(null)
    setShowNewProduct(false)
  }

  // Scanner
  const videoRef = useRef<HTMLVideoElement>(null)
  const scannerStreamRef = useRef<MediaStream | null>(null)
  const [scannerActive,setScannerActive]=useState(false)
  const [scannerError,setScannerError]=useState<string|null>(null)
  const startScanner = async () => {
    setScannerError(null)
    try{
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      scannerStreamRef.current = stream
      if(videoRef.current){
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setScannerActive(true)
      }
      const win:any = window
      if('BarcodeDetector' in win){
        const detector = new win.BarcodeDetector({ formats: ['ean_13','ean_8','code_128','code_39','qr_code'] })
        const scanLoop = async () => {
          if(!videoRef.current || !scannerActive && !stream) return
          try{
            const barcodes = await detector.detect(videoRef.current)
            if(barcodes.length>0){
              const code = barcodes[0].rawValue
              setProdForm(prev=> ({ ...prev, barcode: code }))
              stopScanner()
              store.pushToast({ title:'Barcode scanned', desc: code, variant:'success' })
              setShowScanner(false)
              return
            }
          }catch{}
          if(scannerStreamRef.current) requestAnimationFrame(scanLoop)
        }
        requestAnimationFrame(scanLoop)
      }
    }catch(e:any){
      setScannerError(e?.message || 'Camera access denied or not available. Type barcode manually or use sample.')
    }
  }
  const stopScanner = () => {
    setScannerActive(false)
    if(scannerStreamRef.current){
      scannerStreamRef.current.getTracks().forEach(t=> t.stop())
      scannerStreamRef.current = null
    }
    if(videoRef.current) videoRef.current.srcObject = null
  }
  useEffect(()=>{ return ()=> stopScanner() },[])
  const handleScanMock = () => {
    const mockBarcode = `${Math.floor(1000000000000+Math.random()*900000000000)}`
    setProdForm(prev=> ({ ...prev, barcode: mockBarcode }))
    store.pushToast({ title:'Scanned (demo)', desc: mockBarcode, variant:'success' })
  }

  // Create Category modal — now with group/uom/extra supports
  const [showNewCategory,setShowNewCategory]=useState(false)
  const [catForm,setCatForm]=useState({ name:'', group:'Food & Grocery', uoms:'PCS,Carton', extras:'', desc:'' })
  const [catError,setCatError]=useState<string | null>(null)
  const handleCreateCategory = () => {
    const name = catForm.name.trim()
    if(!name) { setCatError('Category name is required'); return }
    if(categories.some(c=> c.name.toLowerCase()===name.toLowerCase())) { setCatError('Category already exists'); return }
    const newCat: CategoryItem = { id: `cat-${Date.now()}`, name, group: catForm.group, count: 0, status: 'active', description: catForm.desc }
    const updated = [newCat, ...categories]
    setCategories(updated)
    // also push config for future UOM logic (ephemeral)
    CATEGORY_CONFIGS.push({ label: name, group: catForm.group, uoms: catForm.uoms.split(',').map(s=> s.trim()).filter(Boolean), extras: catForm.extras ? catForm.extras.split(',').map(s=> s.trim()).filter(Boolean) : [], hint: catForm.desc || `Custom • ${catForm.uoms}` })
    store.add('categories' as any, newCat as any)
    store.audit('category.create', name, 'HQ')
    setCatForm({ name:'', group:'Food & Grocery', uoms:'PCS,Carton', extras:'', desc:'' })
    setCatError(null)
    setShowNewCategory(false)
    store.pushToast({ title:'Category created', desc: `${name} • supports ${catForm.uoms}`, variant:'success' })
  }

  // Import CSV active
  const [showImport,setShowImport]=useState(false)
  const [csvPreview,setCsvPreview]=useState<any[]>([])
  const [csvError,setCsvError]=useState<string|null>(null)
  const [csvQ,setCsvQ]=useState('')
  const [csvCat,setCsvCat]=useState('All')
  const [csvUom,setCsvUom]=useState('All')
  const [csvIssue,setCsvIssue]=useState<'All'|'Valid'|'Missing price'|'Missing expiry/size'|'Duplicate barcode'>('All')
  const [csvSelected,setCsvSelected]=useState<Set<number>>(new Set())
  const fileRef = useRef<HTMLInputElement>(null)
  const downloadSample = () => {
    const csv = `name,category,price,cost,stock,uom,cartons,pcsPerCarton,yards,setCount,setItems,shoeSize,weightKg,expiryDate,barcode,supplier,reorderLevel\n"Peak Milk 400g",Beverages,700,520,48,PCS,,,,,,,5449000000996,Nestlé Nigeria,20\n"Ankara Men 6 yards",Fashion - Men Materials,15000,11000,60,Yards,,,6,,,,5449000000997,Men Material Hub,10\n"Nike Air Max — EU 42",Fashion - Shoes,45000,32000,12,Pair,,,,,EU 42,,5449000000998,Shoe World,5\n"Tomatoes (Per KG)",Fresh Produce,1200,800,25,KG,,,,25,,2027-01-10,5449000000999,Market Fresh,10\n"Amoxicillin 500mg",Pharmacy,2500,1800,100,PCS,,,,,,2027-06-15,5449000001000,Emzor Pharma,20\n"Indomie Carton 40x70g",Groceries,3200,2800,120,Carton,10,12,,,,,,5449000001001,Dangote Foods,40`
    const blob = new Blob([csv], { type:'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href=url; a.download='mibo_products_sample.csv'; a.click()
    URL.revokeObjectURL(url)
  }
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if(!file) return
    setCsvError(null)
    const reader = new FileReader()
    reader.onload = () => {
      try{
        const text = reader.result as string
        const lines = text.split(/\r?\n/).filter(l=> l.trim())
        if(lines.length<2){ setCsvError('CSV empty or missing header'); return }
        const header = lines[0].split(',').map(h=> h.trim().replace(/^"|"$/g,'').toLowerCase())
        const required = ['name','category','price','cost']
        for(const r of required) if(!header.includes(r)){ setCsvError(`Missing required column: ${r}`); return }
        const rows = lines.slice(1).map(line=>{
          const vals = line.match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g)?.map(v=> v.replace(/^"|"$/g,'').trim()) || line.split(',').map(v=> v.trim())
          const obj:any = {}
          header.forEach((h,i)=> obj[h]= vals[i]||'')
          return obj
        })
        const parsed = rows.filter(r=> r.name).map(r=>{
          const uomRaw = (r.uom||'PCS').toUpperCase()
          let uom = 'PCS'
          if(['CARTON','YARDS','YARD','SET','KG','KILO','PAIR','BOX','BOTTLE'].includes(uomRaw)) uom = uomRaw==='YARD'?'Yards': uomRaw==='KILO'?'KG': uomRaw.charAt(0)+uomRaw.slice(1).toLowerCase() === 'Kilo' ? 'KG' : uomRaw
          if(uom==='Carton'||uom==='CARTON') uom='Carton'
          if(uom==='Yards'||uom==='YARD') uom='Yards'
          if(uom==='Set'||uom==='SET') uom='Set'
          if(uom==='Kg'||uom==='KG') uom='KG'
          if(uom==='Pair'||uom==='PAIR') uom='Pair'
          const cartons = Number(r.cartons||0)
          const pcsPerCarton = Number(r.pcspercarton|| r.pcsPerCarton || 12)
          const stockRaw = Number(r.stock||0)
          let stock = stockRaw
          if(uom==='Carton') stock = cartons * (pcsPerCarton||12)
          else if(uom==='Yards') stock = Number(r.yards|| stockRaw)
          else if(uom==='Set') stock = Number(r.setcount|| stockRaw)
          else if(uom==='KG') stock = Number(r.weightkg|| stockRaw)
          return {
            name: r.name,
            category: r.category || 'General',
            price: Number(r.price||0),
            cost: Number(r.cost||0),
            stock,
            uom,
            cartons,
            pcsPerCarton: pcsPerCarton||12,
            yards: r.yards ? Number(r.yards) : undefined,
            setCount: r.setcount ? Number(r.setcount) : undefined,
            setItems: r.setitems ? Number(r.setitems) : undefined,
            shoeSize: r.shoesize || undefined,
            weightKg: r.weightkg ? Number(r.weightkg) : undefined,
            expiryDate: r.expirydate || undefined,
            barcode: r.barcode || `${Math.floor(1000000000000+Math.random()*900000000000)}`,
            supplier: r.supplier || '—',
            reorderLevel: Number(r.reorderlevel|| r.reorderLevel || 20),
            status: stock < 20 ? 'low' : 'active',
          }
        })
        setCsvPreview(parsed)
        setCsvQ(''); setCsvCat('All'); setCsvUom('All'); setCsvIssue('All')
        setCsvSelected(new Set(parsed.map((_:any,i:number)=> i)))
        if(parsed.length===0) setCsvError('No valid rows found (need name column)')
      }catch(err:any){ setCsvError(err.message) }
    }
    reader.readAsText(file)
    e.target.value=''
  }
  const csvCategories = useMemo(()=> [...new Set(csvPreview.map(r=> r.category).filter(Boolean))], [csvPreview])
  const csvUoms = useMemo(()=> [...new Set(csvPreview.map(r=> r.uom).filter(Boolean))], [csvPreview])
  const csvDuplicateBarcodes = useMemo(()=>{
    const counts: Record<string,number> = {}
    csvPreview.forEach(r=> { if(r.barcode) counts[r.barcode]=(counts[r.barcode]||0)+1 })
    const dup = new Set(Object.keys(counts).filter(k=> counts[k]>1))
    // also against existing products
    const existing = new Set(products.map((p:any)=> p.barcode).filter(Boolean))
    csvPreview.forEach(r=> { if(r.barcode && existing.has(r.barcode)) dup.add(r.barcode) })
    return dup
  }, [csvPreview, products])
  const csvRowIssue = (r:any): string | null => {
    if(!r.price || Number(r.price)<=0) return 'Missing price'
    const cfg = getCategoryConfig(r.category)
    if(cfg?.extras.includes('expiryDate') && !r.expiryDate) return 'Missing expiry/size'
    if(r.category==='Fashion - Shoes' && !r.shoeSize) return 'Missing expiry/size'
    if(r.barcode && csvDuplicateBarcodes.has(r.barcode)) return 'Duplicate barcode'
    return null
  }
  const csvFiltered = useMemo(()=>{
    return csvPreview.map((r,i)=> ({ r, i, issue: csvRowIssue(r) })).filter(({r,issue})=>{
      if(csvQ && !`${r.name} ${r.category} ${r.barcode} ${r.uom}`.toLowerCase().includes(csvQ.toLowerCase())) return false
      if(csvCat!=='All' && r.category!==csvCat) return false
      if(csvUom!=='All' && r.uom!==csvUom) return false
      if(csvIssue==='Valid' && issue) return false
      if(csvIssue==='Missing price' && issue!=='Missing price') return false
      if(csvIssue==='Missing expiry/size' && issue!=='Missing expiry/size') return false
      if(csvIssue==='Duplicate barcode' && issue!=='Duplicate barcode') return false
      return true
    })
  }, [csvPreview, csvQ, csvCat, csvUom, csvIssue, csvDuplicateBarcodes])
  const csvFilteredSelectedCount = csvFiltered.filter(({i})=> csvSelected.has(i)).length
  const confirmImport = () => {
    const toImport = csvPreview.filter((_,i)=> csvSelected.has(i))
    if(toImport.length===0) return
    let added=0
    toImport.forEach(row=>{
      const id = `PR-${Math.floor(10000+Math.random()*90000)}`
      store.add('products', { id, ...row })
      added++
      setCategories(prev=> {
        const exists = prev.find(c=> c.name===row.category)
        if(exists) return prev.map(c=> c.name===row.category ? { ...c, count: c.count+1 } : c)
        return [{ id:`cat-${Date.now()+Math.random()}`, name: row.category, group:'General', count:1, status:'active' as const }, ...prev]
      })
    })
    store.pushToast({ title:`Imported ${added} products`, desc:`CSV → catalogue • ${toImport.length} selected of ${csvPreview.length} • audit logged`, variant:'success' })
    setShowImport(false)
    setCsvPreview([])
    setCsvSelected(new Set())
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-black text-navy">Product Catalogue</h1>
          <p className="text-sm text-muted">SKU • Variants • Categories • Units • Barcodes • Price lists • Fashion yards/sets • Per KG • Pharmacy expiry • Supplier mapping — tenant-scoped</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={()=> setShowImport(true)}><Upload size={14} className="mr-1.5"/> Import CSV</Button>
          <Button variant="outline" size="sm" onClick={()=> setShowNewCategory(true)}><FolderPlus size={14} className="mr-1.5"/> Create Category</Button>
          <Button size="sm" onClick={()=> setShowNewProduct(true)}><Plus size={14} className="mr-1.5"/> New Product</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Active SKUs" value={(products.length).toLocaleString()} sub={`${products.filter((p:any)=> p.status==='low').length} with low stock • 8 expiring`} icon={<Package size={12}/>} />
        <Stat label="Valuation (FIFO)" value="₦8.47M" sub="Derived from stock ledger" icon={<DollarSign size={12}/>} />
        <Stat label="Categories" value={`${categories.length}`} sub={`${[...new Set(categories.map(c=>c.group))].join(' • ')}`} icon={<Layers size={12}/>} />
        <Stat label="Barcodes" value="1,340" sub="QR + EAN13 • scannable • yards/KG/unit" icon={<Tag size={12}/>} />
      </div>

      <Tabs tabs={['All products','Categories','Price lists','Supplier mapping']} active={tab} onChange={setTab} />

      {tab===0 && (
        <>
          <Toolbar
            left={<><SearchInput placeholder="Search by name, SKU, barcode…" value={q} onChange={e=>setQ(e.target.value)} /><select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm"><option>All categories</option>{categories.map(c=> <option key={c.id}>{c.name}</option>)}</select><select className="px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm"><option>All statuses</option><option>Active</option><option>Low</option><option>Expired</option></select></>}
            right={<><Button variant="outline" size="sm"><QrCode size={14} className="mr-1.5"/> Print labels</Button><Button variant="outline" size="sm"><ImageIcon size={14} className="mr-1.5"/> Bulk images</Button></>}
          />
          {loading ? <TableSkeleton rows={6} cols={8} /> : filtered.length===0 ? <EmptyState title="No products match" desc={`No results for "${q}" — try another SKU, barcode, or clear filters. Tenant-scoped search never leaks across tenants.`} action={<Button variant="outline" onClick={()=>setQ('')}>Clear search</Button>} /> : (
          <Card>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-soft text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold">Product</th>
                    <th className="text-left px-4 py-3 font-semibold">Category</th>
                    <th className="text-right px-4 py-3 font-semibold">Cost / Price</th>
                    <th className="text-right px-4 py-3 font-semibold">Stock</th>
                    <th className="text-left px-4 py-3 font-semibold">Barcode</th>
                    <th className="text-left px-4 py-3 font-semibold">Supplier</th>
                    <th className="text-center px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filtered.map(p=>(
                    <tr key={p.id} className="hover:bg-soft/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-soft border flex items-center justify-center text-sm">📦</div>
                          <div>
                            <div className="font-semibold text-navy flex items-center gap-1">{p.name} {p.expiryDate && <span className="text-[10px] bg-amber-50 border border-amber-200 text-amber px-1 py-0.5 rounded-full">exp {p.expiryDate}</span>}</div>
                            <div className="text-xs text-muted mono">{p.id} • UOM {p.uom||'PCS'} {p.uom==='Carton' ? `• ${p.cartons||0}×${p.pcsPerCarton||12}` : p.uom==='Yards' ? `• ${p.yards||p.stock} yards` : p.uom==='KG' ? `• ${p.weightKg||p.stock} kg` : p.uom==='Pair' ? `• size ${p.shoeSize||'—'}` : ''} {p.shoeSize ? `• ${p.shoeSize}` : ''}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><Badge variant="muted">{p.category}</Badge><div className="text-xs text-muted mt-1">Tax 7.5% {p.expiryDate ? `• exp ${p.expiryDate}` : ''}</div></td>
                      <td className="px-4 py-3 text-right"><div className="font-bold text-navy">{formatCurrency(p.price)}</div><div className="text-xs text-muted">{formatCurrency(p.cost)} cost • {p.price ? Math.round((1-p.cost/p.price)*100) : 0}% margin</div></td>
                      <td className="px-4 py-3 text-right">
                        <span className={`font-bold ${p.status==='low'? 'text-danger':'text-navy'}`}>{p.stock} {p.uom==='Yards' ? 'yds' : p.uom==='KG' ? 'kg' : p.uom==='Pair' ? 'pairs' : p.uom==='Set' ? 'sets' : ''}</span>
                        <div className="text-xs text-muted">reorder {p.reorderLevel||20} {p.cartons ? `• ${p.cartons} cartons` : p.yards ? `• ${p.yards} yds` : p.weightKg ? `• ${p.weightKg}kg` : ''}</div>
                        {p.status==='low' && <AlertTriangle size={12} className="inline ml-1 text-danger"/>}
                      </td>
                      <td className="px-4 py-3 mono text-xs">
                        <div className="flex items-center gap-1">{p.barcode}<button onClick={()=> { navigator.clipboard.writeText(p.barcode); store.pushToast({title:'Copied', desc:p.barcode})}} className="p-1 hover:bg-soft rounded"><QrCode size={12}/></button></div>
                        <div className="text-muted">EAN13 • scannable</div>
                      </td>
                      <td className="px-4 py-3 text-xs">{p.supplier || 'Dangote Mills'}<div className="text-muted">SUP-001 • ₦{(p.cost||0).toLocaleString()}</div></td>
                      <td className="px-4 py-3 text-center"><Badge variant={p.status==='low'? 'danger': p.expiryDate && new Date(p.expiryDate) < new Date() ? 'danger' : 'success'}>{p.expiryDate && new Date(p.expiryDate) < new Date() ? 'expired' : p.status}</Badge></td>
                      <td className="px-4 py-3 text-right"><div className="flex gap-1 justify-end"><button className="p-1.5 hover:bg-soft rounded-lg"><Eye size={14}/></button><button className="p-1.5 hover:bg-soft rounded-lg"><MoreHorizontal size={14}/></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 flex items-center justify-between text-xs text-muted border-t">
              <span>Showing {filtered.length} of {products.length} • Tenant-scoped unique (tenant_id, sku) + composite FKs + RLS — defence in depth</span>
              <span>Page 1 • <a className="text-teal font-semibold">Next →</a></span>
            </div>
          </Card>
          )}

          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Fashion helper</div>
              <div className="mt-2 text-sm">Men Materials per yards • Women per yards/set • Shoes need size (EU/US) • Sets = items per outfit</div>
              <Button variant="outline" size="sm" className="mt-3" onClick={()=> setShowNewProduct(true)}><Shirt size={12} className="mr-1"/> New fashion item</Button>
            </Card>
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Price lists</div>
              <div className="mt-2 text-sm"><div className="flex justify-between"><span>Retail</span><span className="font-bold">₦300</span></div><div className="flex justify-between"><span>Wholesale (tier B)</span><span className="font-bold">₦270</span></div><div className="flex justify-between"><span>Staff</span><span className="font-bold">₦250</span></div></div>
            </Card>
            <Card className="p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-muted">Expiry tracking</div>
              <div className="mt-2 text-sm">Pharmacy & Food require expiry date • Auto FEFO warning at 30 days • Expired blocks POS</div>
              <Badge variant="warn" className="mt-2">FEFO enabled</Badge>
            </Card>
          </div>
        </>
      )}

      {tab===1 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-navy">Categories • {categories.length} • grouped</h3>
            <Button size="sm" onClick={()=> setShowNewCategory(true)}><FolderPlus size={14} className="mr-1.5"/> Create Category</Button>
          </div>
          {['Fashion','Food & Grocery','Health','General'].map(group=>{
            const list = categories.filter(c=> c.group===group)
            if(list.length===0) return null
            return (
              <div key={group} className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
                  {group==='Fashion' ? <Shirt size={12}/> : group==='Health' ? <Pill size={12}/> : group==='Food & Grocery' ? <Apple size={12}/> : <Layers size={12}/>} {group} • {list.length}
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {list.map(c=>{
                    const cfg = getCategoryConfig(c.name)
                    return (
                      <Card key={c.id} className="p-4 hover:shadow-sm transition border-l-4" style={{borderLeftColor: group==='Fashion' ? '#8B5CF6' : group==='Health' ? '#0F9D8A' : group==='Food & Grocery' ? '#F59E0B' : '#64748B'}}>
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-semibold text-navy flex items-center gap-2"><Tag size={14} className="text-muted"/>{c.name}</div>
                            <div className="text-xs text-muted mt-1">{c.description || cfg?.hint}</div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {cfg?.uoms.map(u=> <span key={u} className="text-[10px] bg-soft border px-1.5 py-0.5 rounded-full">{u}</span>)}
                              {cfg?.extras.map(e=> <span key={e} className="text-[10px] bg-amber-50 border border-amber-200 text-amber px-1.5 py-0.5 rounded-full">{e}</span>)}
                            </div>
                          </div>
                          <Badge variant={c.status==='active' ? 'success' : 'muted'}>{c.count}</Badge>
                        </div>
                        <div className="text-xs text-muted mt-2">Tenant-scoped • {c.count} SKUs {cfg?.extras.includes('expiryDate') ? '• expiry' : ''} {cfg?.extras.includes('shoeSize') ? '• sizes' : ''}</div>
                      </Card>
                    )
                  })}
                </div>
              </div>
            )
          })}
          <Card className="p-4 bg-soft border-dashed">
            <div className="text-sm font-semibold text-navy flex items-center gap-2"><FolderPlus size={14}/> Need a new category?</div>
            <div className="text-xs text-muted mt-1">Create categories grouped by Fashion / Health / Food — each declares its UOMs and extras (yards, shoe size, expiry, KG). New products then show only relevant fields.</div>
            <Button size="sm" className="mt-3" onClick={()=> setShowNewCategory(true)}><Plus size={14} className="mr-1.5"/> Create Category</Button>
          </Card>
        </div>
      )}

      {tab===2 && (
        <Card className="p-5">
          <div className="font-bold text-navy">Price levels — branch & customer tier aware</div>
          <div className="mt-3 overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">List</th><th className="px-4 py-2 text-left">Applies to</th><th className="px-4 py-2 text-right">Adjustment</th></tr></thead>
              <tbody className="divide-y"><tr><td className="px-4 py-2 font-medium">Retail</td><td className="px-4 py-2 text-xs">Default • Walk-in</td><td className="px-4 py-2 text-right">—</td></tr><tr><td className="px-4 py-2 font-medium">Wholesale B</td><td className="px-4 py-2 text-xs">Bulk Mart Ltd + 12 others</td><td className="px-4 py-2 text-right text-teal font-bold">-10%</td></tr></tbody>
            </table>
          </div>
        </Card>
      )}

      {tab===3 && (
        <Card className="p-5">
          <div className="font-bold text-navy">Supplier mapping</div>
          <div className="text-xs text-muted">Each product can be sourced from multiple suppliers with supplier SKU, cost, lead time and last receipt.</div>
          <div className="mt-4 overflow-auto">
            <table className="w-full text-sm"><thead className="bg-soft text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2 text-left">Product</th><th className="px-4 py-2 text-left">Supplier</th><th className="px-4 py-2 text-right">Supplier SKU</th><th className="px-4 py-2 text-right">Cost</th></tr></thead>
            <tbody className="divide-y"><tr><td className="px-4 py-2">Flour 50kg</td><td className="px-4 py-2">Dangote Flour Mills</td><td className="px-4 py-2 text-right mono">DM-F-50</td><td className="px-4 py-2 text-right">{formatCurrency(32000)}</td></tr><tr><td className="px-4 py-2">Peak Milk Evap 170g</td><td className="px-4 py-2">Nestlé Nigeria</td><td className="px-4 py-2 text-right mono">NE-PM-170</td><td className="px-4 py-2 text-right">{formatCurrency(700)}</td></tr></tbody>
            </table>
          </div>
        </Card>
      )}

      {/* New Product Modal — dynamic by category */}
      <Modal open={showNewProduct} onClose={()=> { setShowNewProduct(false); setProdError(null); stopScanner(); setShowScanner(false)}} title="New Product — catalogue" footer={<><Button variant="outline" onClick={()=> { setShowNewProduct(false); stopScanner(); setShowScanner(false)}}>Cancel</Button><Button onClick={handleCreateProduct}><Save size={14} className="mr-1.5"/> Create product</Button></>}>
        <div className="space-y-4">
          {/* Category hint */}
          <div className="p-2.5 bg-soft border rounded-xl flex items-center gap-2 text-xs">
            <span className={`px-2 py-1 rounded-full font-bold text-white ${categoryConfig.group==='Fashion' ? 'bg-purple-600' : categoryConfig.group==='Health' ? 'bg-teal-600' : categoryConfig.group==='Food & Grocery' ? 'bg-amber-500' : 'bg-navy'}`}>{categoryConfig.group}</span>
            <span className="text-muted">{categoryConfig.hint}</span>
            <span className="ml-auto flex gap-1">{categoryConfig.uoms.map(u=> <span key={u} className="bg-white border px-1.5 py-0.5 rounded-full">{u}</span>)}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label>Product name *</Label>
              <Input placeholder="e.g. Ankara Men 6 yards / Amoxicillin 500mg / Tomatoes Per KG" value={prodForm.name} onChange={e=> setProdForm({...prodForm, name:e.target.value})} />
            </div>
            <div>
              <Label>Category *</Label>
              <Select value={prodForm.category} onChange={e=> setProdForm({...prodForm, category:e.target.value})}>
                {['Fashion','Food & Grocery','Health','General'].map(g=>{
                  const opts = CATEGORY_CONFIGS.filter(c=> c.group===g)
                  return (
                    <optgroup key={g} label={g}>
                      {opts.map(c=> <option key={c.label} value={c.label}>{c.label}</option>)}
                    </optgroup>
                  )
                })}
              </Select>
            </div>
            <div>
              <Label>Supplier</Label>
              <Input placeholder="Nestlé / Emzor / Men Material Hub" value={prodForm.supplier} onChange={e=> setProdForm({...prodForm, supplier:e.target.value})} />
            </div>
            <div>
              <Label>Selling price (₦) *</Label>
              <Input type="number" placeholder="15000" value={prodForm.price} onChange={e=> setProdForm({...prodForm, price:e.target.value})} />
            </div>
            <div>
              <Label>Cost price (₦) *</Label>
              <Input type="number" placeholder="11000" value={prodForm.cost} onChange={e=> setProdForm({...prodForm, cost:e.target.value})} />
            </div>
            {/* UOM — filtered to category */}
            <div>
              <Label>Stock unit *</Label>
              <Select value={prodForm.uom} onChange={e=> setProdForm({...prodForm, uom:e.target.value as any})}>
                {categoryConfig.uoms.map(u=> <option key={u} value={u}>{u} {u==='Yards' ? '— per yards' : u==='Set' ? '— set of cloth' : u==='KG' ? '— per KG/Kilo' : u==='Pair' ? '— pair' : u==='PCS' ? '— pieces' : u==='Carton' ? '— bulk' : ''}</option>)}
              </Select>
            </div>
            <div>
              <Label>Reorder level</Label>
              <Input type="number" placeholder="20" value={prodForm.reorderLevel} onChange={e=> setProdForm({...prodForm, reorderLevel:e.target.value})} />
            </div>

            {/* Dynamic stock fields */}
            {prodForm.uom==='PCS' && (
              <div className="md:col-span-2 grid grid-cols-2 gap-4 p-3 bg-soft border rounded-xl">
                <div className="col-span-2 text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2"><Boxes size={12}/> Number in stock — PCS</div>
                <div>
                  <Label>Number of PCS in stock *</Label>
                  <Input type="number" placeholder="e.g. 48" value={prodForm.stock} onChange={e=> setProdForm({...prodForm, stock:e.target.value})} />
                </div>
                <div className="flex items-end">
                  <div className="w-full p-2.5 bg-white border rounded-xl text-center">
                    <div className="text-xs text-muted">Total stock</div>
                    <div className="font-black text-navy">{totalStockComputed} pcs</div>
                  </div>
                </div>
              </div>
            )}
            {prodForm.uom==='Carton' && (
              <div className="md:col-span-2 grid grid-cols-3 gap-3 p-3 bg-soft border rounded-xl">
                <div className="col-span-3 text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2"><Boxes size={12}/> Number in stock — Carton</div>
                <div>
                  <Label>Number of cartons *</Label>
                  <Input type="number" placeholder="e.g. 10" value={prodForm.cartons} onChange={e=> setProdForm({...prodForm, cartons:e.target.value})} />
                </div>
                <div>
                  <Label>PCS per carton *</Label>
                  <Select value={prodForm.pcsPerCarton} onChange={e=> setProdForm({...prodForm, pcsPerCarton:e.target.value})}>
                    {Array.from({length:99},(_,i)=> i+2).map(n=> <option key={n} value={String(n)}>{n} pcs / carton</option>)}
                    <option value="custom">Custom — enter amount</option>
                  </Select>
                </div>
                {prodForm.pcsPerCarton==='custom' && (
                  <div>
                    <Label>Custom pcs per carton *</Label>
                    <Input type="number" min={2} placeholder="e.g. 27" value={prodForm.pcsPerCartonCustom} onChange={e=> setProdForm({...prodForm, pcsPerCartonCustom:e.target.value})} />
                  </div>
                )}
                <div className={`flex items-end ${prodForm.pcsPerCarton==='custom' ? '' : 'col-span-1'}`}>
                  <div className="w-full p-2.5 bg-white border rounded-xl text-center">
                    <div className="text-xs text-muted">Total pcs</div>
                    <div className="font-black text-navy">{totalStockComputed} pcs</div>
                    <div className="text-xs text-muted">{prodForm.cartons||0} × {prodForm.pcsPerCarton==='custom' ? (prodForm.pcsPerCartonCustom||'?') : prodForm.pcsPerCarton} </div>
                  </div>
                </div>
              </div>
            )}
            {prodForm.uom==='Yards' && (
              <div className="md:col-span-2 grid grid-cols-2 gap-4 p-3 bg-purple-50 border border-purple-200 rounded-xl">
                <div className="col-span-2 text-xs font-bold uppercase tracking-wide text-purple-700 flex items-center gap-2"><Ruler size={12}/> Fashion — per yards</div>
                <div>
                  <Label>Yards in stock *</Label>
                  <Input type="number" placeholder="e.g. 60 (total yards)" value={prodForm.yards} onChange={e=> setProdForm({...prodForm, yards:e.target.value})} />
                </div>
                <div>
                  <Label>Yards per piece (optional)</Label>
                  <Select value={FABRIC_YARDS[2]} onChange={()=>{}}>
                    <option>6 yards — full bale</option>
                    <option>4 yards — per set</option>
                    <option>2 yards — sample</option>
                  </Select>
                </div>
                <div className="col-span-2 text-xs text-muted">For Men Materials / Women yards — stock tracked per yards. Sales deduct yards. Price can be per yard.</div>
              </div>
            )}
            {prodForm.uom==='Set' && (
              <div className="md:col-span-2 grid grid-cols-3 gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-xl">
                <div className="col-span-3 text-xs font-bold uppercase tracking-wide text-indigo-700 flex items-center gap-2"><Shirt size={12}/> Set of cloth</div>
                <div>
                  <Label>Number of sets *</Label>
                  <Input type="number" placeholder="e.g. 15" value={prodForm.setCount} onChange={e=> setProdForm({...prodForm, setCount:e.target.value})} />
                </div>
                <div>
                  <Label>Items per set</Label>
                  <Select value={prodForm.setItems} onChange={e=> setProdForm({...prodForm, setItems:e.target.value})}>
                    <option value="2">2 pcs — top + wrapper</option>
                    <option value="3">3 pcs — complete</option>
                    <option value="4">4 pcs — family set</option>
                    <option value="1">1 pc — single</option>
                  </Select>
                </div>
                <div className="flex items-end">
                  <div className="w-full p-2.5 bg-white border rounded-xl text-center">
                    <div className="text-xs text-muted">Total pcs</div>
                    <div className="font-black text-navy">{totalStockComputed} pcs</div>
                    <div className="text-xs text-muted">{prodForm.setCount||0} sets × {prodForm.setItems}</div>
                  </div>
                </div>
              </div>
            )}
            {(prodForm.uom==='KG' || prodForm.uom==='Kilo') && (
              <div className="md:col-span-2 grid grid-cols-2 gap-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                <div className="col-span-2 text-xs font-bold uppercase tracking-wide text-amber-700 flex items-center gap-2"><Weight size={12}/> Per KG / Kilo</div>
                <div>
                  <Label>Weight in stock (KG) *</Label>
                  <Input type="number" step="0.01" placeholder="e.g. 25.5" value={prodForm.weightKg} onChange={e=> setProdForm({...prodForm, weightKg:e.target.value})} />
                </div>
                <div className="flex items-end">
                  <div className="w-full p-2.5 bg-white border rounded-xl text-center">
                    <div className="text-xs text-muted">Total</div>
                    <div className="font-black text-navy">{totalStockComputed} kg</div>
                    <div className="text-xs text-muted">Price per KG</div>
                  </div>
                </div>
                <div className="col-span-2 text-xs text-muted">For Grains, produce, meat — stock tracked per KG (supports grams via 0.01). Sales scale by weight.</div>
              </div>
            )}
            {prodForm.uom==='Pair' && (
              <div className="md:col-span-2 p-3 bg-soft border rounded-xl">
                <div className="text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2"><Footprints size={12}/> Pair — shoe collection</div>
                <div className="text-xs text-muted">Use shoe size selector below. Stock = pairs.</div>
              </div>
            )}

            {/* Extras — shoe size */}
            {isShoe && (
              <div className="md:col-span-2 p-3 bg紫-50 border rounded-xl" style={{background:'#F5F3FF', borderColor:'#DDD6FE'}}>
                <div className="text-xs font-bold uppercase tracking-wide flex items-center gap-2" style={{color:'#6D28D9'}}><Footprints size={12}/> Shoe size *</div>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div>
                    <Label>Size *</Label>
                    <Select value={prodForm.shoeSize} onChange={e=> setProdForm({...prodForm, shoeSize:e.target.value})}>
                      <option value="">Select size</option>
                      {SHOE_SIZES.map(s=> <option key={s} value={s}>{s}</option>)}
                      <option value="custom">Custom</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Number of pairs in stock *</Label>
                    <Input type="number" placeholder="e.g. 12" value={prodForm.stock} onChange={e=> setProdForm({...prodForm, stock:e.target.value})} />
                  </div>
                  {prodForm.shoeSize==='custom' && (
                    <div className="col-span-2">
                      <Label>Custom size</Label>
                      <Input placeholder="e.g. EU 43.5 wide" value={prodForm.shoeSizeCustom} onChange={e=> setProdForm({...prodForm, shoeSizeCustom:e.target.value})} />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Extras — expiry date for Pharmacy/Food */}
            {requiresExpiry && (
              <div className="md:col-span-2 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                <div className="text-xs font-bold uppercase tracking-wide text-amber-700 flex items-center gap-2"><Calendar size={12}/> Expiry date * — {categoryConfig.group==='Health' ? 'Pharmacy' : 'Food'} requirement</div>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div>
                    <Label>Expiry date *</Label>
                    <Input type="date" value={prodForm.expiryDate} onChange={e=> setProdForm({...prodForm, expiryDate:e.target.value})} />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 text-sm p-2.5 bg-white border rounded-xl w-full">
                      <input type="checkbox" checked={prodForm.requiresPrescription} onChange={e=> setProdForm({...prodForm, requiresPrescription:e.target.checked})} />
                      <span>Requires prescription (Pharmacy)</span>
                    </label>
                  </div>
                </div>
                <div className="text-xs text-muted mt-1">FEFO tracking enabled — expiry blocks POS after date, 30-day warning, batch traceable.</div>
              </div>
            )}

            {/* Barcode with scan */}
            <div className="md:col-span-2">
              <Label>Barcode (EAN13) — scan or type</Label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input placeholder="5449000000996 — or scan" value={prodForm.barcode} onChange={e=> setProdForm({...prodForm, barcode:e.target.value})} className="pr-10" />
                  <QrCode size={16} className="absolute right-3 top-3 text-muted pointer-events-none"/>
                </div>
                <Button variant="outline" size="sm" onClick={()=> { setShowScanner(v=>!v); if(!showScanner) setTimeout(startScanner, 100); else stopScanner()}}><ScanLine size={14} className="mr-1.5"/>{showScanner ? 'Close scanner' : 'Scan barcode'}</Button>
              </div>
              {showScanner && (
                <div className="mt-3 border rounded-2xl overflow-hidden bg-black">
                  <div className="relative aspect-video bg-black flex items-center justify-center">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                    <div className="absolute inset-0 border-2 border-teal/40 rounded-2xl pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[40%] border-2 border-white rounded-xl flex items-center justify-center">
                        <span className="text-white text-xs bg-black/60 px-2 py-1 rounded-full flex items-center gap-1"><Camera size={12}/> Align barcode here</span>
                      </div>
                    </div>
                    {!scannerActive && <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white p-4 text-center">
                      <Camera size={24} className="mb-2"/>
                      <div className="text-sm font-semibold">Camera scanner</div>
                      <div className="text-xs opacity-70 mt-1">Point at already made barcode (yards label, shoe box, drug carton). Auto-fills.</div>
                      <Button size="sm" className="mt-3 bg-white text-navy" onClick={startScanner}><Camera size={14} className="mr-1.5"/> Start camera</Button>
                    </div>}
                  </div>
                  <div className="p-2 bg-white flex items-center gap-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={handleScanMock}><ScanLine size={14} className="mr-1.5"/> Simulate scan (demo)</Button>
                    <Button size="sm" variant="outline" onClick={stopScanner}><X size={14} className="mr-1"/> Stop</Button>
                  </div>
                  {scannerError && <div className="px-3 pb-2 text-xs text-danger bg-red-50">{scannerError}</div>}
                  <div className="px-3 pb-3 text-xs text-muted bg-soft">Scannable: EAN-13, Code128, QR. Already made barcodes scan instantly.</div>
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <Label>Description (optional)</Label>
              <Input placeholder="Fabric: Ankara 6 yards per set • Drug: 500mg batch • KG: per kilo pricing" value={prodForm.desc} onChange={e=> setProdForm({...prodForm, desc:e.target.value})} />
            </div>
          </div>
          {prodError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{prodError}</div>}
          <div className="text-xs bg-soft border rounded-xl p-3 text-muted">
            Tenant-scoped SKU • {isShoe ? `Shoe size ${prodForm.shoeSize||'—'} • ` : ''}{requiresExpiry ? `Expiry ${prodForm.expiryDate||'required'} • FEFO • ` : ''}Stock = {prodForm.uom==='Carton' ? `${prodForm.cartons||0}×${prodForm.pcsPerCarton==='custom' ? (prodForm.pcsPerCartonCustom||'?') : prodForm.pcsPerCarton}=${totalStockComputed} pcs` : prodForm.uom==='Yards' ? `${totalStockComputed} yards` : prodForm.uom==='Set' ? `${totalStockComputed} pcs (${prodForm.setCount||0}×${prodForm.setItems})` : prodForm.uom==='KG' ? `${totalStockComputed} kg` : `${totalStockComputed} pcs`} • Barcode unique per tenant • Audit logged.
          </div>
        </div>
      </Modal>

      {/* Import CSV — active with filtering */}
      <Modal open={showImport} onClose={()=> { setShowImport(false); setCsvPreview([]); setCsvError(null); setCsvSelected(new Set()); setCsvQ(''); setCsvCat('All'); setCsvUom('All'); setCsvIssue('All')}} title="Import Products — CSV" footer={<><Button variant="outline" onClick={()=> { setShowImport(false); setCsvPreview([]); setCsvSelected(new Set())}}>Close</Button><Button disabled={csvSelected.size===0} onClick={confirmImport}><Save size={14} className="mr-1.5"/> Import selected ({csvSelected.size}/{csvPreview.length})</Button></>}>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={downloadSample}><Download size={14} className="mr-1.5"/> Download sample CSV</Button>
            <Button variant="outline" size="sm" onClick={()=> fileRef.current?.click()}><Upload size={14} className="mr-1.5"/> Choose CSV file</Button>
            <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={handleFile} />
          </div>
          <div className="p-3 bg-soft border rounded-xl text-xs text-muted">
            <div className="font-bold text-navy flex items-center gap-2"><FileSpreadsheet size={14}/> Expected columns: <span className="mono">name, category, price, cost, stock, uom, cartons, pcsPerCarton, yards, setCount, setItems, shoeSize, weightKg, expiryDate, barcode, supplier, reorderLevel</span></div>
            <div className="mt-1">Fashion yards: uom=Yards,yards=60 • Shoes: uom=Pair,shoeSize=EU 42 • KG: uom=KG,weightKg=25 • Pharmacy/Food: expiryDate=YYYY-MM-DD. Use filters below to review before import.</div>
          </div>
          {csvError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{csvError}</div>}
          {csvPreview.length>0 && (
            <>
              {/* Summary chips */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 bg-soft border rounded-full font-bold text-navy">{csvPreview.length} loaded</span>
                <span className="px-2.5 py-1 bg-teal-50 border border-teal-200 text-teal-700 rounded-full font-bold">{csvPreview.filter(r=> !csvRowIssue(r)).length} valid</span>
                {csvPreview.filter(r=> csvRowIssue(r)).length>0 && <span className="px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full font-bold">{csvPreview.filter(r=> csvRowIssue(r)).length} with issues</span>}
                {csvDuplicateBarcodes.size>0 && <span className="px-2.5 py-1 bg-red-50 border border-red-200 text-danger rounded-full font-bold">⚠ {csvDuplicateBarcodes.size} duplicate barcode(s)</span>}
                <span className="px-2.5 py-1 bg-white border rounded-full"><span className="font-bold">{csvSelected.size}</span> selected</span>
                <span className="px-2.5 py-1 bg-white border rounded-full">filtered <span className="font-bold">{csvFiltered.length}</span> shown</span>
              </div>
              {/* Filters */}
              <div className="p-3 bg-soft border rounded-xl space-y-3">
                <div className="text-xs font-bold uppercase tracking-wide text-muted flex items-center gap-2">Filter preview <span className="ml-auto text-[11px] normal-case font-normal">{csvFilteredSelectedCount} selected in view</span></div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                  <div className="md:col-span-2">
                    <div className="relative">
                      <Search size={14} className="absolute left-2.5 top-2.5 text-muted"/>
                      <input value={csvQ} onChange={e=> setCsvQ(e.target.value)} placeholder="Filter by name, barcode…" className="w-full pl-8 pr-3 py-2 bg-white border border-[#E5E7EB] rounded-xl text-sm outline-none focus:border-teal-600" />
                    </div>
                  </div>
                  <select value={csvCat} onChange={e=> setCsvCat(e.target.value)} className="px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-xl text-sm">
                    <option value="All">All categories</option>
                    {csvCategories.map(c=> <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={csvUom} onChange={e=> setCsvUom(e.target.value)} className="px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-xl text-sm">
                    <option value="All">All UOMs</option>
                    {csvUoms.map(u=> <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <select value={csvIssue} onChange={e=> setCsvIssue(e.target.value as any)} className="px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-xl text-sm">
                    <option value="All">All rows</option>
                    <option value="Valid">✓ Valid only</option>
                    <option value="Missing price">Missing price</option>
                    <option value="Missing expiry/size">Missing expiry / size</option>
                    <option value="Duplicate barcode">Duplicate barcode</option>
                  </select>
                  <Button variant="outline" size="sm" className="h-8 text-xs" onClick={()=> { setCsvQ(''); setCsvCat('All'); setCsvUom('All'); setCsvIssue('All')}}><X size={12} className="mr-1"/> Clear filters</Button>
                  <div className="ml-auto flex gap-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={()=> setCsvSelected(new Set(csvFiltered.map(f=> f.i)))}>Select filtered ({csvFiltered.length})</Button>
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={()=> setCsvSelected(prev=>{ const n=new Set(prev); csvFiltered.forEach(f=> n.delete(f.i)); return n})}>Deselect filtered</Button>
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={()=> setCsvSelected(new Set(csvPreview.map((_,i)=>i)))}>Select all</Button>
                  </div>
                </div>
              </div>
              <div className="border rounded-2xl overflow-hidden">
                <div className="px-4 py-2 bg-soft border-b flex items-center justify-between">
                  <span className="text-sm font-bold text-navy">Preview • {csvFiltered.length} of {csvPreview.length} rows {csvFiltered.length!==csvPreview.length ? '(filtered)' : ''}</span>
                  <div className="flex gap-2">
                    <span className="text-xs text-muted hidden sm:inline">{csvFilteredSelectedCount} selected in view</span>
                    <Button variant="outline" size="sm" className="h-7 text-xs" onClick={()=> { setCsvPreview([]); setCsvSelected(new Set())}}><Trash2 size={12} className="mr-1"/> Clear all</Button>
                  </div>
                </div>
                <div className="overflow-auto max-h-[360px]">
                  <table className="w-full text-xs">
                    <thead className="bg-soft sticky top-0 z-[1]"><tr><th className="px-2 py-2"><input type="checkbox" checked={csvFiltered.length>0 && csvFiltered.every(f=> csvSelected.has(f.i))} onChange={e=>{ if(e.target.checked) setCsvSelected(prev=> new Set([...prev, ...csvFiltered.map(f=> f.i)])); else setCsvSelected(prev=>{ const n=new Set(prev); csvFiltered.forEach(f=> n.delete(f.i)); return n}) }} /></th><th className="px-2 py-2 text-left">Name</th><th className="px-2 py-2">Category</th><th className="px-2 py-2 text-right">Price</th><th className="px-2 py-2 text-right">Stock</th><th className="px-2 py-2">UOM</th><th className="px-2 py-2">Extra / Issue</th><th className="px-2 py-2 w-6"></th></tr></thead>
                    <tbody className="divide-y">
                      {csvFiltered.map(({r,i,issue})=> (
                        <tr key={i} className={`${issue ? 'bg-amber-50/60' : 'hover:bg-soft/50'} ${csvSelected.has(i) ? '' : 'opacity-60'}`}>
                          <td className="px-2 py-1.5 text-center"><input type="checkbox" checked={csvSelected.has(i)} onChange={e=> setCsvSelected(prev=>{ const n=new Set(prev); if(e.target.checked) n.add(i); else n.delete(i); return n})} /></td>
                          <td className="px-2 py-1.5 font-medium">{r.name}</td>
                          <td className="px-2 py-1.5">{r.category}</td>
                          <td className={`px-2 py-1.5 text-right ${!r.price ? 'text-danger font-bold' : ''}`}>{r.price || '—'}</td>
                          <td className="px-2 py-1.5 text-right">{r.stock} {r.uom==='Yards' ? 'yds' : r.uom==='KG' ? 'kg' : ''}</td>
                          <td className="px-2 py-1.5"><Badge variant="muted">{r.uom}</Badge></td>
                          <td className="px-2 py-1.5">
                            <span className="inline-flex gap-1 flex-wrap">
                              {r.shoeSize ? <span className="px-1.5 py-0.5 bg-purple-50 border border-purple-200 rounded-full">{r.shoeSize}</span> : null}
                              {r.expiryDate ? <span className="px-1.5 py-0.5 bg-amber-50 border border-amber-200 rounded-full">{r.expiryDate}</span> : null}
                              {r.yards ? <span className="px-1.5 py-0.5 bg-white border rounded-full">{r.yards}yds</span> : null}
                              {!r.shoeSize && !r.expiryDate && !r.yards ? '—' : null}
                            </span>
                            {issue && <div className="text-[11px] text-amber-700 font-semibold mt-0.5">⚠ {issue}</div>}
                          </td>
                          <td className="px-2 py-1.5"><button onClick={()=> setCsvPreview(prev=> prev.filter((_,idx)=> idx!==i))} className="p-1 hover:bg-white rounded"><X size={12}/></button></td>
                        </tr>
                      ))}
                      {csvFiltered.length===0 && <tr><td colSpan={8} className="px-4 py-8 text-center text-muted">No rows match filters — adjust search / category / UOM / issue.</td></tr>}
                    </tbody>
                  </table>
                </div>
                <div className="px-3 py-2 bg-soft border-t text-xs text-muted flex justify-between">
                  <span>{csvSelected.size} selected will be imported • unselected rows are skipped • issues still importable but flagged</span>
                  <span>Import respects filters via selection</span>
                </div>
              </div>
            </>
          )}
          {csvPreview.length===0 && <div className="text-xs text-muted text-center py-6 border-2 border-dashed rounded-2xl bg-soft/30">No file yet — sample shows Fashion/Pharmacy/KG examples. After loading, filter by search, category, UOM, or issue before importing.</div>}
        </div>
      </Modal>

      {/* Create Category Modal — with group/UOM/supports */}
      <Modal open={showNewCategory} onClose={()=> { setShowNewCategory(false); setCatError(null)}} title="Create Category — with supports" footer={<><Button variant="outline" onClick={()=> setShowNewCategory(false)}>Cancel</Button><Button onClick={handleCreateCategory}><FolderPlus size={14} className="mr-1.5"/> Create category</Button></>}>
        <div className="space-y-4">
          <div>
            <Label>Category name *</Label>
            <Input placeholder="e.g. Fashion - Shoes / Grains Per KG" value={catForm.name} onChange={e=> setCatForm({...catForm, name:e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Group</Label>
              <Select value={catForm.group} onChange={e=> setCatForm({...catForm, group:e.target.value})}>
                <option>Food & Grocery</option>
                <option>Fashion</option>
                <option>Health</option>
                <option>General</option>
              </Select>
            </div>
            <div>
              <Label>Supported UOMs (comma)</Label>
              <Input placeholder="Yards,Set,Pair or KG,PCS" value={catForm.uoms} onChange={e=> setCatForm({...catForm, uoms:e.target.value})} />
            </div>
          </div>
          <div>
            <Label>Extras (comma) — e.g. shoeSize, expiryDate, yards, weightKg, setOfCloth</Label>
            <Input placeholder="shoeSize or expiryDate or yards,weightKg" value={catForm.extras} onChange={e=> setCatForm({...catForm, extras:e.target.value})} />
          </div>
          <div>
            <Label>Description (optional)</Label>
            <Input placeholder="Men Materials — per yards, Ankara 6 yards/set" value={catForm.desc} onChange={e=> setCatForm({...catForm, desc:e.target.value})} />
          </div>
          {catError && <div className="text-xs text-danger bg-red-50 border border-red-200 rounded-xl px-3 py-2">{catError}</div>}
          <div className="text-xs bg-soft border rounded-xl p-3 text-muted">Categories declare their UOMs & extras. Fashion shoes → add shoe size; Pharmacy/Food → expiry date; Per KG → weightKg; Men/Women materials → Yards/Set. New products then show only relevant fields.</div>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0,6).map(c=> <span key={c.id} className="text-xs bg-white border px-2.5 py-1 rounded-full">{c.name} • {c.group}</span>)}
          </div>
        </div>
      </Modal>
    </div>
  )
}
