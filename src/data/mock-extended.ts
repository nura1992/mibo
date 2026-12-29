// Extended mock data for every MANAB-IBO module
export const employeesExtended = [
  { id: 'EMP-001', name: 'Tola Adeyemi', role: 'Cashier', dept: 'Operations', branch: 'Ikeja Mall', email: 'tola@bulkmart.ng', phone: '0803 100 2001', status: 'active', type: 'wage', wage: 3500, maxHours: 48, hireDate: '2023-02-15', avatar: 'TA', shift: 'Morning (7am-3pm)', attendance: 96 },
  { id: 'EMP-002', name: 'Emeka Okoro', role: 'Cashier', dept: 'Operations', branch: 'Lekki Phase 1', email: 'emeka@bulkmart.ng', phone: '0803 100 2002', status: 'active', type: 'wage', wage: 3500, maxHours: 48, hireDate: '2023-06-10', avatar: 'EO', shift: 'Afternoon (1pm-9pm)', attendance: 94 },
  { id: 'EMP-003', name: 'Fatima Yusuf', role: 'Inventory Manager', dept: 'Warehouse', branch: 'Yaba Outlet', email: 'fatima@bulkmart.ng', phone: '0803 100 2003', status: 'active', type: 'salary', salary: 420000, hireDate: '2022-11-01', avatar: 'FY', shift: 'Day', attendance: 98 },
  { id: 'EMP-004', name: 'Seyi Akinwale', role: 'Baker Lead', dept: 'Bakery', branch: 'Bakery Central', email: 'seyi@bulkmart.ng', phone: '0803 100 2004', status: 'on_leave', type: 'salary', salary: 380000, hireDate: '2021-03-20', avatar: 'SA', shift: 'Early (4am-12pm)', attendance: 92 },
  { id: 'EMP-005', name: 'Chidi Nwosu', role: 'Warehouse Manager', dept: 'Warehouse', branch: 'Ikeja Mall', email: 'chidi@bulkmart.ng', phone: '0803 100 2005', status: 'active', type: 'salary', salary: 480000, hireDate: '2020-08-12', avatar: 'CN', shift: 'Day', attendance: 99 },
  { id: 'EMP-006', name: 'Kemi Adeleke', role: 'Accountant', dept: 'Finance', branch: 'Ikeja Mall', email: 'kemi@bulkmart.ng', phone: '0803 100 2006', status: 'active', type: 'salary', salary: 550000, hireDate: '2021-09-05', avatar: 'KA', shift: 'Day', attendance: 97 },
  { id: 'EMP-007', name: 'Musa Ibrahim', role: 'Driver', dept: 'Logistics', branch: 'Ikeja Mall', email: 'musa@bulkmart.ng', phone: '0803 100 2007', status: 'active', type: 'wage', wage: 2500, maxHours: 52, hireDate: '2023-01-11', avatar: 'MI', shift: 'Flexible', attendance: 95 },
  { id: 'EMP-008', name: 'Ngozi Eze', role: 'Marketer', dept: 'Sales', branch: 'Lekki Phase 1', email: 'ngozi@bulkmart.ng', phone: '0803 100 2008', status: 'active', type: 'salary', salary: 320000, hireDate: '2022-05-18', avatar: 'NE', shift: 'Field', attendance: 91 },
]

export const payrollRuns = [
  { id: 'PR-2026-12', period: 'Dec 2026', employees: 42, gross: 8420000, deductions: 1120000, net: 7300000, status: 'approved', date: '2026-12-28' },
  { id: 'PR-2026-11', period: 'Nov 2026', employees: 41, gross: 8180000, deductions: 1080000, net: 7100000, status: 'paid', date: '2026-11-29' },
  { id: 'PR-2026-10', period: 'Oct 2026', employees: 40, gross: 7900000, deductions: 990000, net: 6910000, status: 'paid', date: '2026-10-30' },
]

export const commissionRules = [
  { id: 'CR-01', name: 'Bulk Mart wholesale — 3% on gross', scope: 'Customer: Bulk Mart Ltd', rate: '3% gross', product: 'All', branch: 'All', status: 'active' },
  { id: 'CR-02', name: 'Pharmacy — 5% on Amoxicillin', scope: 'Product PH-331', rate: '5% margin', product: 'PH-331', branch: 'Yaba Outlet', status: 'active' },
  { id: 'CR-03', name: 'Bakery outlet — ₦50 per bread', scope: 'BK-205', rate: '₦50 flat', product: 'Butter Bread', branch: 'Lekki', status: 'active' },
]

export const commissionEntries = [
  { id: 'CE-8821', marketer: 'Ngozi Eze', sale: 'INV-88421', customer: 'Bulk Mart Ltd', amount: 9360, product: 'Indomie x40', status: 'accrued', date: '2026-12-28' },
  { id: 'CE-8820', marketer: 'Ngozi Eze', sale: 'INV-88418', customer: 'Ngozi Okafor', amount: 450, product: 'Amoxicillin', status: 'approved', date: '2026-12-27' },
  { id: 'CE-8819', marketer: 'Ayo Mensah', sale: 'INV-88410', customer: 'Walk-in', amount: 250, product: 'Bread Loaf', status: 'paid', date: '2026-12-26' },
]

export const recipes = [
  { id: 'RCP-001', name: 'Butter Bread (Standard)', output: 'Butter Bread Loaf', outputQty: 40, cost: 920, sell: 1500, yield: '96%', branch: 'Bakery Central', status: 'active', ingredients: [{ name: 'Flour 50kg', qty: '1 bag', cost: 450 }, { name: 'Sugar', qty: '5kg', cost: 180 }, { name: 'Butter', qty: '3kg', cost: 210 }, { name: 'Yeast', qty: '0.5kg', cost: 80 }] },
  { id: 'RCP-002', name: 'Agege Bread — Large', output: 'Agege Large', outputQty: 60, cost: 740, sell: 1200, yield: '94%', branch: 'Bakery Central', status: 'active', ingredients: [{ name: 'Flour', qty: '1.2 bag', cost: 540 }, { name: 'Sugar', qty: '4kg', cost: 140 }] },
]

export const productionOrders = [
  { id: 'WO-202', recipe: 'Butter Bread (Standard)', branch: 'Bakery Central', plan: 40, produced: 38, wastage: 2, status: 'completed', date: '2026-12-29', cost: 36800 },
  { id: 'WO-201', recipe: 'Agege Bread — Large', branch: 'Bakery Central', plan: 60, produced: 48, wastage: 4, status: 'in_progress', date: '2026-12-29', cost: 44400 },
  { id: 'WO-200', recipe: 'Butter Bread (Standard)', branch: 'Bakery Central', plan: 40, produced: 40, wastage: 1, status: 'qc_pending', date: '2026-12-28', cost: 36800 },
]

export const stockBatches = [
  { batch: 'PH31-B02', product: 'Amoxicillin 500mg', expiry: '2027-01-06', daysToExpiry: 8, qty: 18, location: 'Yaba • Pharma Shelf A', status: 'expiring' },
  { batch: 'PB-221', product: 'Butter Bread', expiry: '2026-12-30', daysToExpiry: 1, qty: 12, location: 'Bakery • Cold room', status: 'critical' },
  { batch: 'MLK-882', product: 'Peak Milk 400g', expiry: '2027-06-15', daysToExpiry: 168, qty: 42, location: 'Ikeja • Aisle 02', status: 'ok' },
]

export const stockTransfers = [
  { id: 'ST-401', from: 'Ikeja Mall', to: 'Lekki Phase 1', items: 42, status: 'in_transit', eta: '2h', created: '2026-12-29 08:30', by: 'Chidi N.' },
  { id: 'ST-400', from: 'Bakery Central', to: 'Ikeja Mall', items: 15, status: 'received', eta: '—', created: '2026-12-28 16:00', by: 'Seyi A.' },
  { id: 'ST-399', from: 'Yaba Outlet', to: 'Ikorodu', items: 8, status: 'pending_approval', eta: '—', created: '2026-12-29 09:10', by: 'Fatima Y.' },
]

export const suppliers = [
  { id: 'SUP-001', name: 'Dangote Flour Mills', contact: '0802 400 0001', branch: 'Bakery Central', payables: 1200000, lastOrder: '2026-12-28', rating: 4.8, onTime: '96%' },
  { id: 'SUP-002', name: 'Nestlé Nigeria', contact: '0802 400 0002', branch: 'Ikeja Mall', payables: 450000, lastOrder: '2026-12-27', rating: 4.6, onTime: '92%' },
  { id: 'SUP-003', name: 'Emzor Pharma', contact: '0802 400 0003', branch: 'Yaba Outlet', payables: 210000, lastOrder: '2026-12-26', rating: 4.9, onTime: '98%' },
  { id: 'SUP-004', name: 'Coca-Cola Hellenic', contact: '0802 400 0004', branch: 'Ikeja Mall', payables: 0, lastOrder: '2026-12-20', rating: 4.7, onTime: '94%' },
]

export const waybillsExtended = [
  { id: 'WB-8821', order: 'SO-4421', from: 'Ikeja Mall', to: 'Ibadan — Ring Rd', customer: 'Bulk Mart Ibadan', driver: 'Musa Ibrahim', vehicle: 'LA 234 AAA • Van', items: 42, value: 342000, status: 'in_transit', progress: 62, eta: 'Today 3:30pm' },
  { id: 'WB-8820', order: 'SO-4419', from: 'Yaba Outlet', to: 'Ikorodu', customer: 'Ayodele Stores', driver: 'Kelechi N.', vehicle: 'LA 881 KJA • Bike', items: 18, value: 89000, status: 'delivered', progress: 100, eta: 'Delivered 10:12am' },
  { id: 'WB-8819', order: 'SO-4418', from: 'Bakery Central', to: 'Lekki Phase 1', customer: 'Lekki Mall Kiosk', driver: 'Ayo B.', vehicle: 'LA 122 MNB • Van', items: 12, value: 48000, status: 'pending_dispatch', progress: 0, eta: 'Dispatch 11am' },
  { id: 'WB-8818', order: 'SO-4415', from: 'Ikeja Mall', to: 'Abeokuta', customer: 'Ogun Wholesale', driver: '—', vehicle: '—', items: 28, value: 210000, status: 'pending_approval', progress: 0, eta: 'Awaiting manager' },
]

export const returns = [
  { id: 'RT-201', original: 'INV-88410', customer: 'Ngozi Okafor', product: 'Amoxicillin 500mg', reason: 'Wrong item', qty: 1, amount: 2500, restock: 'quarantine', status: 'pending_inspection', date: '2026-12-29' },
  { id: 'RT-200', original: 'INV-88402', customer: 'Walk-in', product: 'Coca-Cola 50cl', reason: 'Damaged', qty: 6, amount: 1800, restock: 'damaged', status: 'approved', date: '2026-12-28' },
  { id: 'RT-199', original: 'PO-3020', customer: '— (Supplier)', product: 'Nestlé Milo 500g', reason: 'Short delivery', qty: 10, amount: 45000, restock: 'supplier_return', status: 'completed', date: '2026-12-27' },
]

export const branches = [
  { id: 'BR-001', name: 'Ikeja Mall', code: 'IKE', manager: 'Chidi Nwosu', staff: 14, tills: 3, warehouse: 'MAIN-IKE', address: '12 Allen Ave, Ikeja', status: 'active', salesToday: 542000 },
  { id: 'BR-002', name: 'Lekki Phase 1', code: 'LEK', manager: 'Emeka Okoro', staff: 9, tills: 2, warehouse: 'MAIN-LEK', address: 'Block 12, Admiralty Way', status: 'active', salesToday: 398000 },
  { id: 'BR-003', name: 'Yaba Outlet', code: 'YAB', manager: 'Fatima Yusuf', staff: 7, tills: 1, warehouse: 'PH-YAB', address: '45 Herbert Macaulay, Yaba', status: 'active', salesToday: 187000 },
  { id: 'BR-004', name: 'Bakery Central', code: 'BKY', manager: 'Seyi Akinwale', staff: 12, tills: 1, warehouse: 'BKY-CEN', address: 'Industrial Estate, Ogba', status: 'active', salesToday: 120500 },
]

export const auditLogs = [
  { id: 'AUD-88210', actor: 'Tola A. (Cashier)', action: 'sale.create', target: 'INV-88421 • ₦42,500', branch: 'Ikeja Mall', time: '2026-12-29 14:22:10', device: 'Till 01 • LA-POS-8821', result: 'success', ip: '102.89.22.10' },
  { id: 'AUD-88209', actor: 'Kemi A. (Accountant)', action: 'payment.verify', target: 'Moniepoint • 42500 • succeeded', branch: 'Ikeja Mall', time: '2026-12-29 14:22:34', device: 'Web', result: 'success', ip: '102.89.22.15' },
  { id: 'AUD-88208', actor: 'Chidi N. (Wh. Mgr)', action: 'stock.transfer.create', target: 'ST-401 • 42 items', branch: 'Ikeja → Lekki', time: '2026-12-29 08:30:00', device: 'Web', result: 'pending_approval', ip: '102.89.22.4' },
  { id: 'AUD-88207', actor: 'System', action: 'webhook.inbox', target: 'Paystack • webhook_8820 • replay blocked', branch: '—', time: '2026-12-29 13:44:03', device: 'Webhook', result: 'idempotent_skip', ip: '52.31.100.22' },
  { id: 'AUD-88206', actor: 'Fatima Y.', action: 'login.failed', target: 'Invalid password • attempt 3', branch: 'Yaba Outlet', time: '2026-12-29 09:12:11', device: 'Web', result: 'blocked_throttled', ip: '102.89.22.9' },
]

export const offlineQueue = [
  { id: 'EVT-88231', localSeq: 1042, type: 'sale.create', branch: 'Ikeja Mall', till: 'Till 01', amount: 18200, time: '2026-12-29 14:18', sync: 'pending', attempts: 0, idempotencyKey: 'mibo:ike:t01:1042:88231' },
  { id: 'EVT-88230', localSeq: 1041, type: 'sale.create', branch: 'Ikeja Mall', till: 'Till 01', amount: 8750, time: '2026-12-29 14:15', sync: 'pending', attempts: 1, idempotencyKey: 'mibo:ike:t01:1041:88230' },
  { id: 'EVT-88229', localSeq: 1040, type: 'sale.create', branch: 'Ikeja Mall', till: 'Till 01', amount: 42500, time: '2026-12-29 14:10', sync: 'synced', attempts: 1, idempotencyKey: 'mibo:ike:t01:1040:88229' },
  { id: 'EVT-88228', localSeq: 89, type: 'stock.count.line', branch: 'Yaba Outlet', till: 'Tablet 02', amount: 0, time: '2026-12-29 09:30', sync: 'failed_conflict', attempts: 3, idempotencyKey: 'mibo:yab:tab02:89:88228' },
]

export const paymentAttempts = [
  { id: 'PA-88221', sale: 'INV-88421', branch: 'Ikeja Mall', till: 'Till 01', terminal: 'LA-POS-8821', provider: 'Moniepoint', channel: 'card_present', amount: 42500, merchantRef: 'MIBO-88221-A', status: 'succeeded', settlement: 'settled', verifiedAt: '2026-12-29 14:22:34', fee: 320 },
  { id: 'PA-88220', sale: 'INV-88420', branch: 'Lekki Phase 1', till: 'Till 02', terminal: '—', provider: 'Paystack', channel: 'online_card', amount: 18200, merchantRef: 'MIBO-88220-A', status: 'succeeded', settlement: 'pending_settlement', verifiedAt: '2026-12-29 13:44:12', fee: 180 },
  { id: 'PA-88219', sale: 'INV-88419', branch: 'Ikeja Mall', till: 'Till 01', terminal: 'LA-POS-8821', provider: 'Moniepoint', channel: 'card_present', amount: 12000, merchantRef: 'MIBO-88219-A', status: 'failed', settlement: 'not_checked', verifiedAt: '—', fee: 0 },
  { id: 'PA-88218', sale: 'INV-88418', branch: 'Yaba Outlet', till: 'Till 01', terminal: '—', provider: 'Flutterwave', channel: 'bank_transfer', amount: 8750, merchantRef: 'MIBO-88218-A', status: 'unknown', settlement: 'reconciliation_required', verifiedAt: '—', fee: 0 },
]

export const cashbook = [
  { id: 'CB-8821', date: '2026-12-29', account: 'Till 01 Cash', type: 'in', category: 'Sales', desc: 'POS sales cash', amount: 240000, balance: 420000, by: 'Tola A.' },
  { id: 'CB-8820', date: '2026-12-29', account: 'Operating Account', type: 'out', category: 'Expense', desc: 'Diesel • Ikeja generator', amount: -45000, balance: 1250000, by: 'Kemi A.' },
  { id: 'CB-8819', date: '2026-12-28', account: 'Till 02 Cash', type: 'in', category: 'Sales', desc: 'POS sales cash', amount: 182000, balance: 182000, by: 'Emeka O.' },
]

export const leads = [
  { id: 'LD-201', name: 'Grace Supermarket — Oshodi', phone: '0805 300 4001', value: 850000, stage: 'qualified', owner: 'Ngozi Eze', nextAction: 'Visit + quote', due: '2026-12-30' },
  { id: 'LD-200', name: 'MedPlus Ikeja', phone: '0805 300 4002', value: 1200000, stage: 'proposal', owner: 'Ayo Mensah', nextAction: 'Send proposal doc', due: '2026-12-30' },
  { id: 'LD-199', name: 'Bakers Hub — Ikorodu', phone: '0805 300 4003', value: 420000, stage: 'negotiation', owner: 'Ngozi Eze', nextAction: 'Price confirmation', due: '2026-12-31' },
]

export const receivablesAging = [
  { invoice: 'INV-88300', customer: 'Bulk Mart Ltd', total: 312000, paid: 0, balance: 312000, due: '2026-12-30', aging: 'current', days: 0 },
  { invoice: 'INV-88241', customer: 'PharmCare Yaba', total: 87500, paid: 0, balance: 87500, due: '2026-11-28', aging: '31-60', days: 31 },
  { invoice: 'INV-88190', customer: 'Ayodele Stores', total: 142000, paid: 40000, balance: 102000, due: '2026-10-20', aging: '60+', days: 70 },
]

export const analyticsSalesByCashier = [
  { cashier: 'Tola A.', sales: 542000, txns: 42, avg: 12904, refunds: 1 },
  { cashier: 'Emeka O.', sales: 398000, txns: 31, avg: 12838, refunds: 0 },
  { cashier: 'Fatima K.', sales: 187000, txns: 18, avg: 10388, refunds: 0 },
]

export const planEntitlements = [
  { feature: 'Branches', used: 4, limit: 5, plan: 'Growth' },
  { feature: 'Users', used: 14, limit: 15, plan: 'Growth' },
  { feature: 'Devices/Tills', used: 6, limit: 8, plan: 'Growth' },
  { feature: 'Storage', used: '4.2 GB', limit: '10 GB', plan: 'Growth' },
  { feature: 'API calls/day', used: '12k', limit: '50k', plan: 'Growth' },
]
