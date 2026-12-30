
export const kpis=[
  {label:'Gross Sales (Today)',value:1247500,change:'+12.4%',trend:'up',sub:'vs yesterday • 342 txns'},
  {label:'Net Margin',value:18.2,suffix:'%',change:'+1.1pp',trend:'up',sub:'Gross profit ₦ 892,400'},
  {label:'Receivables',value:3420000,change:'-3.2%',trend:'down',sub:'42 overdue • ₦ 1.2M >30d'},
  {label:'Inventory Value',value:8475000,change:'+2.8%',trend:'up',sub:'1,248 SKUs • 12 low stock'},
]
export const salesTrend=[
  {name:'Mon',sales:620000,margin:110000},
  {name:'Tue',sales:740000,margin:140000},
  {name:'Wed',sales:680000,margin:120000},
  {name:'Thu',sales:810000,margin:155000},
  {name:'Fri',sales:950000,margin:182000},
  {name:'Sat',sales:1247500,margin:236000},
  {name:'Sun',sales:890000,margin:168000},
]
export const branchPerformance=[
  {branch:'Ikeja Mall',sales:542000,growth:8.2,status:'ok'},
  {branch:'Lekki Phase 1',sales:398000,growth:12.4,status:'ok'},
  {branch:'Yaba Outlet',sales:187000,growth:-2.1,status:'warn'},
  {branch:'Ikorodu',sales:120500,growth:4.7,status:'ok'},
]
export const lowStock=[
  {sku:'PR-8821',name:'Peak Milk 400g',branch:'Ikeja Mall',onHand:4,reorder:20,image:'🥛'},
  {sku:'BK-204',name:'Flour 50kg - Dangote',branch:'Bakery Central',onHand:2,reorder:10,image:'🌾'},
  {sku:'PH-331',name:'Amoxicillin 500mg',branch:'Yaba Outlet',onHand:8,reorder:30,image:'💊'},
]
export const recentSales=[
  {id:'INV-88421',customer:'Ade Balogun',amount:42500,branch:'Ikeja Mall',cashier:'Tola A.',status:'paid',time:'2 min ago'},
  {id:'INV-88420',customer:'Walk-in',amount:18200,branch:'Lekki Phase 1',cashier:'Emeka O.',status:'paid',time:'7 min ago'},
  {id:'INV-88419',customer:'Bulk Mart Ltd',amount:312000,branch:'Ikeja Mall',cashier:'Tola A.',status:'credit',time:'14 min ago'},
  {id:'INV-88418',customer:'Ngozi Okafor',amount:8750,branch:'Yaba Outlet',cashier:'Fatima K.',status:'paid',time:'21 min ago'},
]
export const products=[
  {id:'PR-1001',name:'Coca-Cola 50cl',category:'Beverages',price:300,cost:220,stock:124,barcode:'5449000000996',status:'active',uom:'PCS',cartons:0,pcsPerCarton:12,supplier:'Coca-Cola Hellenic',reorderLevel:20},
  {id:'PR-1002',name:'Indomie Chicken 70g x40',category:'Groceries',price:8500,cost:7200,stock:42,barcode:'8901030875889',status:'active',uom:'Carton',cartons:3,pcsPerCarton:14,supplier:'Dangote Foods',reorderLevel:20},
  {id:'PR-1003',name:'Peak Milk Evap 170g',category:'Dairy',price:950,cost:700,stock:4,barcode:'5449000133328',status:'low',uom:'PCS',stock:4,expiryDate:'2027-06-15',supplier:'Nestlé Nigeria',reorderLevel:20},
  {id:'PR-1004',name:'Amoxicillin 500mg x10',category:'Pharmacy',price:2500,cost:1800,stock:88,barcode:'PH3318820001',status:'active',uom:'PCS',expiryDate:'2027-06-15',supplier:'Emzor Pharma',reorderLevel:20},
  {id:'PR-1005',name:'Butter Bread Loaf',category:'Bakery',price:1500,cost:900,stock:32,barcode:'BK2045001',status:'active',uom:'PCS',supplier:'Bakery Central',reorderLevel:20},
  {id:'PR-1006',name:'Nike Air Max 270 - 42',category:'Fashion - Shoes',price:85000,cost:62000,stock:6,barcode:'FA88210042',status:'active',uom:'Pair',shoeSize:'EU 42',supplier:'Shoe World',reorderLevel:5},
  {id:'PR-1007',name:'Ankara Men 6 yards',category:'Fashion - Men Materials',price:15000,cost:11000,stock:60,barcode:'5449000000997',status:'active',uom:'Yards',yards:60,supplier:'Men Material Hub',reorderLevel:10},
  {id:'PR-1008',name:'Tomatoes (Per KG)',category:'Fresh Produce',price:1200,cost:800,stock:25,barcode:'5449000000999',status:'active',uom:'KG',weightKg:25,expiryDate:'2027-01-10',supplier:'Market Fresh',reorderLevel:10},
]
export const customers=[
  {id:'C-001',name:'Bulk Mart Ltd',phone:'0803 123 4567',branch:'Ikeja Mall',balance:342000,segment:'Wholesale',creditLimit:500000},
  {id:'C-002',name:'Ade Balogun',phone:'0806 987 6543',branch:'Lekki Phase 1',balance:12000,segment:'Retail',creditLimit:50000},
  {id:'C-003',name:'Ngozi Okafor',phone:'0810 555 2233',branch:'Yaba Outlet',balance:0,segment:'Retail',creditLimit:0},
  {id:'C-004',name:'PharmCare Yaba',phone:'0802 444 5566',branch:'Yaba Outlet',balance:87500,segment:'Pharmacy',creditLimit:100000},
]
export const purchases=[
  {id:'PO-3021',supplier:'Dangote Flour Mills',amount:450000,status:'pending_approval',date:'2026-12-28',branch:'Bakery Central'},
  {id:'PO-3020',supplier:'Nestlé Nigeria',amount:890000,status:'received',date:'2026-12-27',branch:'Ikeja Mall'},
  {id:'PO-3019',supplier:'Emzor Pharma',amount:210000,status:'ordered',date:'2026-12-26',branch:'Yaba Outlet'},
]
export const employees=[
  {id:'E-101',name:'Tola Adeyemi',role:'Cashier',branch:'Ikeja Mall',status:'on_shift',avatar:'TA'},
  {id:'E-102',name:'Emeka Okoro',role:'Cashier',branch:'Lekki Phase 1',status:'on_shift',avatar:'EO'},
  {id:'E-103',name:'Fatima K.',role:'Inventory Manager',branch:'Yaba Outlet',status:'off',avatar:'FK'},
  {id:'E-104',name:'Seyi Akin',role:'Baker Lead',branch:'Bakery Central',status:'on_shift',avatar:'SA'},
]
export const waybills=[
  {id:'WB-8821',route:'Ikeja → Ibadan',driver:'Musa Ibrahim',vehicle:'LA 234 AAA',status:'in_transit',items:42},
  {id:'WB-8820',route:'Yaba → Ikorodu',driver:'Kelechi N.',vehicle:'LA 881 KJA',status:'delivered',items:18},
  {id:'WB-8819',route:'Bakery → Lekki',driver:'Ayo B.',vehicle:'LA 122 MNB',status:'pending',items:12},
]
export const alerts=[
  {type:'expiry',title:'12 items expiring in 7 days',desc:'Pharmacy batch PH-331 • Yaba Outlet',priority:'high'},
  {type:'stock',title:'Low stock: Peak Milk 400g',desc:'Only 4 left in Ikeja Mall • Reorder 20',priority:'medium'},
  {type:'finance',title:'Overdue receivables ₦1.2M',desc:'42 invoices >30 days • Bulk Mart Ltd leads',priority:'high'},
  {type:'approval',title:'Purchase PO-3021 needs approval',desc:'₦450,000 • Bakery Central • Seyi Akin',priority:'medium'},
]
export const stockBatches=[
  {batch:'PH31-B02',product:'Amoxicillin 500mg',expiry:'2027-01-06',daysToExpiry:8,qty:18,location:'Yaba • Pharma Shelf A',status:'expiring'},
  {batch:'PB-221',product:'Butter Bread',expiry:'2026-12-30',daysToExpiry:1,qty:12,location:'Bakery • Cold room',status:'critical'},
  {batch:'MLK-882',product:'Peak Milk 400g',expiry:'2027-06-15',daysToExpiry:168,qty:42,location:'Ikeja • Aisle 02',status:'ok'},
]
export const stockTransfers=[
  {id:'ST-401',from:'Ikeja Mall',to:'Lekki Phase 1',items:42,status:'in_transit',eta:'2h',created:'2026-12-29 08:30',by:'Chidi N.'},
  {id:'ST-400',from:'Bakery Central',to:'Ikeja Mall',items:15,status:'received',eta:'—',created:'2026-12-28 16:00',by:'Seyi A.'},
  {id:'ST-399',from:'Yaba Outlet',to:'Ikorodu',items:8,status:'pending_approval',eta:'—',created:'2026-12-29 09:10',by:'Fatima Y.'},
]
export const suppliers=[
  {id:'SUP-001',name:'Dangote Flour Mills',contact:'0802 400 0001',branch:'Bakery Central',payables:1200000,lastOrder:'2026-12-28',rating:4.8,onTime:'96%'},
  {id:'SUP-002',name:'Nestlé Nigeria',contact:'0802 400 0002',branch:'Ikeja Mall',payables:450000,lastOrder:'2026-12-27',rating:4.6,onTime:'92%'},
  {id:'SUP-003',name:'Emzor Pharma',contact:'0802 400 0003',branch:'Yaba Outlet',payables:210000,lastOrder:'2026-12-26',rating:4.9,onTime:'98%'},
]
export const branches=[
  {id:'BR-001',name:'Ikeja Mall',code:'IKE',manager:'Chidi Nwosu',staff:14,tills:3,warehouse:'MAIN-IKE',address:'12 Allen Ave, Ikeja',status:'active',salesToday:542000},
  {id:'BR-002',name:'Lekki Phase 1',code:'LEK',manager:'Emeka Okoro',staff:9,tills:2,warehouse:'MAIN-LEK',address:'Block 12, Admiralty Way',status:'active',salesToday:398000},
  {id:'BR-003',name:'Yaba Outlet',code:'YAB',manager:'Fatima Yusuf',staff:7,tills:1,warehouse:'PH-YAB',address:'45 Herbert Macaulay, Yaba',status:'active',salesToday:187000},
  {id:'BR-004',name:'Bakery Central',code:'BKY',manager:'Seyi Akinwale',staff:12,tills:1,warehouse:'BKY-CEN',address:'Industrial Estate, Ogba',status:'active',salesToday:120500},
]
export const auditLogs=[
  {id:'AUD-88210',actor:'Tola A. (Cashier)',action:'sale.create',target:'INV-88421 • ₦42,500',branch:'Ikeja Mall',time:'2026-12-29 14:22:10',device:'Till 01',result:'success',ip:'102.89.22.10'},
  {id:'AUD-88209',actor:'Kemi A. (Accountant)',action:'payment.verify',target:'Moniepoint • 42500 • succeeded',branch:'Ikeja Mall',time:'2026-12-29 14:22:34',device:'Web',result:'success',ip:'102.89.22.15'},
  {id:'AUD-88208',actor:'Chidi N. (Wh. Mgr)',action:'stock.transfer.create',target:'ST-401 • 42 items',branch:'Ikeja → Lekki',time:'2026-12-29 08:30:00',device:'Web',result:'pending_approval',ip:'102.89.22.4'},
]
export const offlineQueue=[
  {id:'EVT-88231',localSeq:1042,type:'sale.create',branch:'Ikeja Mall',till:'Till 01',amount:18200,time:'2026-12-29 14:18',sync:'pending',attempts:0},
  {id:'EVT-88230',localSeq:1041,type:'sale.create',branch:'Ikeja Mall',till:'Till 01',amount:8750,time:'2026-12-29 14:15',sync:'pending',attempts:1},
  {id:'EVT-88229',localSeq:1040,type:'sale.create',branch:'Ikeja Mall',till:'Till 01',amount:42500,time:'2026-12-29 14:10',sync:'synced',attempts:1},
]
export const paymentAttempts=[
  {id:'PA-88221',sale:'INV-88421',branch:'Ikeja Mall',till:'Till 01',terminal:'LA-POS-8821',provider:'Moniepoint',channel:'card_present',amount:42500,status:'succeeded',settlement:'settled'},
  {id:'PA-88220',sale:'INV-88420',branch:'Lekki Phase 1',till:'Till 02',provider:'Paystack',channel:'online_card',amount:18200,status:'succeeded',settlement:'pending_settlement'},
  {id:'PA-88219',sale:'INV-88419',branch:'Ikeja Mall',till:'Till 01',provider:'Moniepoint',channel:'card_present',amount:12000,status:'failed',settlement:'not_checked'},
]
