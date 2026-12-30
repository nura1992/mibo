
export const sidebarConfigs={
 'owner':{id:'owner',label:'Owner — Consolidated',accent:'bg-navy',hero:'Group P&L, branches, approvals — full 360° oversight.',groups:[
  {title:'Overview',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Analytics',path:'#analytics',icon:'📈'}]},
  {title:'Store Operations',items:[{label:'POS Terminal',path:'#pos',icon:'🛒',badge:'Live'},{label:'Products',path:'#products',icon:'📦'},{label:'Inventory',path:'#inventory',icon:'📋'},{label:'Procurement',path:'#procurement',icon:'🚚'}]},
  {title:'Business',items:[{label:'Customers & CRM',path:'#crm',icon:'👥'},{label:'Finance',path:'#finance',icon:'💰'},{label:'HR & Payroll',path:'#hr',icon:'👔'},{label:'Branches',path:'#branches',icon:'🏢'}]},
  {title:'Supply Chain',items:[{label:'Bakery / Production',path:'#bakery',icon:'🍞'},{label:'Logistics',path:'#logistics',icon:'🚚'},{label:'Returns',path:'#returns',icon:'↩️'},{label:'Offline Queue',path:'#offline',icon:'⏱️'}]},
  {title:'Control',items:[{label:'Audit & Security',path:'#audit',icon:'🛡️'},{label:'Platform',path:'#platform',icon:'🖥️'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'owner-supermarket':{id:'owner-supermarket',label:'Owner — Supermarket & Mall',accent:'bg-navy',hero:'Supermarket portfolio — consolidated P&L, shrink, promo ROI.',groups:[
  {title:'Portfolio',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Analytics',path:'#analytics',icon:'📈'},{label:'Branches',path:'#branches',icon:'🏢'}]},
  {title:'Sales & Customers',items:[{label:'POS Terminal',path:'#pos',icon:'🛒'},{label:'Customers & CRM',path:'#crm',icon:'👥'},{label:'Returns',path:'#returns',icon:'↩️'}]},
  {title:'Merchandising',items:[{label:'Products',path:'#products',icon:'📦'},{label:'Inventory',path:'#inventory',icon:'📋'},{label:'Procurement',path:'#procurement',icon:'🚚'}]},
  {title:'Operations',items:[{label:'Logistics',path:'#logistics',icon:'🚚'},{label:'Finance',path:'#finance',icon:'💰'},{label:'HR & Payroll',path:'#hr',icon:'👔'}]},
  {title:'Control',items:[{label:'Audit & Security',path:'#audit',icon:'🛡️'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'manager-supermarket':{id:'manager-supermarket',label:'Manager — Supermarket & Mall',accent:'bg-teal',hero:'Daily supermarket ops — tills, perishables, promos.',groups:[
  {title:'Today',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'POS Terminal',path:'#pos',icon:'🛒'},{label:'Analytics',path:'#analytics',icon:'📈'}]},
  {title:'Store',items:[{label:'Products',path:'#products',icon:'📦'},{label:'Inventory',path:'#inventory',icon:'📋'},{label:'Procurement',path:'#procurement',icon:'🚚'},{label:'Returns',path:'#returns',icon:'↩️'}]},
  {title:'People & Place',items:[{label:'Customers & CRM',path:'#crm',icon:'👥'},{label:'Branches',path:'#branches',icon:'🏢'},{label:'Offline Queue',path:'#offline',icon:'⏱️'}]},
  {title:'Control',items:[{label:'Audit & Security',path:'#audit',icon:'🛡️'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'manager-general':{id:'manager-general',label:'Manager — General',accent:'bg-teal',hero:'Branch sales, stock alerts & shift operations.',groups:[
  {title:'Branch Today',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'POS Terminal',path:'#pos',icon:'🛒'},{label:'Analytics',path:'#analytics',icon:'📈'}]},
  {title:'Catalog & Stock',items:[{label:'Products',path:'#products',icon:'📦'},{label:'Inventory',path:'#inventory',icon:'📋'},{label:'Procurement',path:'#procurement',icon:'🚚'}]},
  {title:'Business',items:[{label:'Customers & CRM',path:'#crm',icon:'👥'},{label:'Returns',path:'#returns',icon:'↩️'},{label:'Branches',path:'#branches',icon:'🏢'}]},
  {title:'Control',items:[{label:'Audit & Security',path:'#audit',icon:'🛡️'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'cashier':{id:'cashier',label:'Cashier — POS Shift',accent:'bg-ink',hero:'Fast checkout — sell, suspend, close shift.',groups:[
  {title:'Workspace',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'POS Terminal',path:'#pos',icon:'🛒'}]},
  {title:'Support',items:[{label:'Settings',path:'#settings',icon:'⚙️'},{label:'Offline Queue',path:'#offline',icon:'⏱️'}]},
 ]},
 'accountant':{id:'accountant',label:'Accountant — Finance',accent:'bg-purple-600',hero:'Ledgers, receivables & reconciliation.',groups:[
  {title:'Overview',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Analytics',path:'#analytics',icon:'📈'}]},
  {title:'Finance',items:[{label:'Finance',path:'#finance',icon:'💰'},{label:'Customers & CRM',path:'#crm',icon:'👥'}]},
  {title:'Control',items:[{label:'Audit & Security',path:'#audit',icon:'🛡️'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'warehouse':{id:'warehouse',label:'Warehouse — Dispatch',accent:'bg-amber-500',hero:'Receipt to dispatch — bins, picks, waybills.',groups:[
  {title:'Warehouse Ops',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Inventory',path:'#inventory',icon:'📋'}]},
  {title:'Supply',items:[{label:'Procurement',path:'#procurement',icon:'🚚'},{label:'Logistics',path:'#logistics',icon:'🚚'},{label:'Branches',path:'#branches',icon:'🏢'}]},
  {title:'Insights',items:[{label:'Analytics',path:'#analytics',icon:'📈'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'inventory':{id:'inventory',label:'Inventory — Catalogue',accent:'bg-emerald-600',hero:'Catalogue, batches & FEFO valuation.',groups:[
  {title:'Catalog',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Products',path:'#products',icon:'📦'},{label:'Inventory',path:'#inventory',icon:'📋'}]},
  {title:'Warehouse',items:[{label:'Analytics',path:'#analytics',icon:'📈'}]},
  {title:'Manage',items:[{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'marketer':{id:'marketer',label:'Marketer — Pipeline',accent:'bg-blue-600',hero:'Assigned pipeline — leads, sales & commissions.',groups:[
  {title:'Pipeline',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Customers & CRM',path:'#crm',icon:'👥'},{label:'Commissions',path:'#commissions',icon:'💳'}]},
  {title:'Performance',items:[{label:'Analytics',path:'#analytics',icon:'📈'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'bakery':{id:'bakery',label:'Bakery — Production',accent:'bg-orange-600',hero:'BOM, work orders & outlet allocation.',groups:[
  {title:'Production',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Bakery / Production',path:'#bakery',icon:'🍞'},{label:'Inventory',path:'#inventory',icon:'📋'}]},
  {title:'Storefront',items:[{label:'Products',path:'#products',icon:'📦'},{label:'Logistics',path:'#logistics',icon:'🚚'},{label:'Branches',path:'#branches',icon:'🏢'}]},
  {title:'Insights',items:[{label:'Analytics',path:'#analytics',icon:'📈'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
 'superadmin':{id:'superadmin',label:'Platform — Super Admin',accent:'bg-red-600',hero:'Tenants, plans & health — no tenant data.',groups:[
  {title:'Platform',items:[{label:'My Dashboard',path:'#dashboard',icon:'📊'},{label:'Platform',path:'#platform',icon:'🖥️'},{label:'Audit & Security',path:'#audit',icon:'🛡️'},{label:'Settings',path:'#settings',icon:'⚙️'}]},
 ]},
}
export function getSidebarConfig(id){ return sidebarConfigs[id] || sidebarConfigs['owner'] }
