export const kpis = [
  { label: 'Gross Sales (Today)', value: 1247500, change: '+12.4%', trend: 'up', sub: 'vs yesterday • 342 txns' },
  { label: 'Net Margin', value: 18.2, suffix: '%', change: '+1.1pp', trend: 'up', sub: 'Gross profit ₦ 892,400' },
  { label: 'Receivables', value: 3420000, change: '-3.2%', trend: 'down', sub: '42 overdue • ₦ 1.2M >30d' },
  { label: 'Inventory Value', value: 8475000, change: '+2.8%', trend: 'up', sub: '1,248 SKUs • 12 low stock' },
]

export const salesTrend = [
  { name: 'Mon', sales: 620000, margin: 110000 },
  { name: 'Tue', sales: 740000, margin: 140000 },
  { name: 'Wed', sales: 680000, margin: 120000 },
  { name: 'Thu', sales: 810000, margin: 155000 },
  { name: 'Fri', sales: 950000, margin: 182000 },
  { name: 'Sat', sales: 1247500, margin: 236000 },
  { name: 'Sun', sales: 890000, margin: 168000 },
]

export const branchPerformance = [
  { branch: 'Ikeja Mall', sales: 542000, growth: 8.2, status: 'ok' },
  { branch: 'Lekki Phase 1', sales: 398000, growth: 12.4, status: 'ok' },
  { branch: 'Yaba Outlet', sales: 187000, growth: -2.1, status: 'warn' },
  { branch: 'Ikorodu', sales: 120500, growth: 4.7, status: 'ok' },
]

export const lowStock = [
  { sku: 'PR-8821', name: 'Peak Milk 400g', branch: 'Ikeja Mall', onHand: 4, reorder: 20, image: '🥛' },
  { sku: 'BK-204', name: 'Flour 50kg - Dangote', branch: 'Bakery Central', onHand: 2, reorder: 10, image: '🌾' },
  { sku: 'PH-331', name: 'Amoxicillin 500mg', branch: 'Yaba Outlet', onHand: 8, reorder: 30, image: '💊' },
]

export const recentSales = [
  { id: 'INV-88421', customer: 'Ade Balogun', amount: 42500, branch: 'Ikeja Mall', cashier: 'Tola A.', status: 'paid', time: '2 min ago' },
  { id: 'INV-88420', customer: 'Walk-in', amount: 18200, branch: 'Lekki Phase 1', cashier: 'Emeka O.', status: 'paid', time: '7 min ago' },
  { id: 'INV-88419', customer: 'Bulk Mart Ltd', amount: 312000, branch: 'Ikeja Mall', cashier: 'Tola A.', status: 'credit', time: '14 min ago' },
  { id: 'INV-88418', customer: 'Ngozi Okafor', amount: 8750, branch: 'Yaba Outlet', cashier: 'Fatima K.', status: 'paid', time: '21 min ago' },
]

export const products = [
  { id: 'PR-1001', name: 'Coca-Cola 50cl', category: 'Beverages', price: 300, cost: 220, stock: 124, barcode: '5449000000996', status: 'active' },
  { id: 'PR-1002', name: 'Indomie Chicken 70g x40', category: 'Groceries', price: 8500, cost: 7200, stock: 42, barcode: '8901030875889', status: 'active' },
  { id: 'PR-1003', name: 'Peak Milk Evap 170g', category: 'Dairy', price: 950, cost: 700, stock: 4, barcode: '5449000133328', status: 'low' },
  { id: 'PR-1004', name: 'Amoxicillin 500mg x10', category: 'Pharmacy', price: 2500, cost: 1800, stock: 88, barcode: 'PH3318820001', status: 'active' },
  { id: 'PR-1005', name: 'Butter Bread Loaf', category: 'Bakery', price: 1500, cost: 900, stock: 32, barcode: 'BK2045001', status: 'active' },
  { id: 'PR-1006', name: 'Nike Air Max 270 - 42', category: 'Fashion', price: 85000, cost: 62000, stock: 6, barcode: 'FA88210042', status: 'active' },
]

export const customers = [
  { id: 'C-001', name: 'Bulk Mart Ltd', phone: '0803 123 4567', branch: 'Ikeja Mall', balance: 342000, segment: 'Wholesale', creditLimit: 500000 },
  { id: 'C-002', name: 'Ade Balogun', phone: '0806 987 6543', branch: 'Lekki Phase 1', balance: 12000, segment: 'Retail', creditLimit: 50000 },
  { id: 'C-003', name: 'Ngozi Okafor', phone: '0810 555 2233', branch: 'Yaba Outlet', balance: 0, segment: 'Retail', creditLimit: 0 },
  { id: 'C-004', name: 'PharmCare Yaba', phone: '0802 444 5566', branch: 'Yaba Outlet', balance: 87500, segment: 'Pharmacy', creditLimit: 100000 },
]

export const purchases = [
  { id: 'PO-3021', supplier: 'Dangote Flour Mills', amount: 450000, status: 'pending_approval', date: '2026-12-28', branch: 'Bakery Central' },
  { id: 'PO-3020', supplier: 'Nestlé Nigeria', amount: 890000, status: 'received', date: '2026-12-27', branch: 'Ikeja Mall' },
  { id: 'PO-3019', supplier: 'Emzor Pharma', amount: 210000, status: 'ordered', date: '2026-12-26', branch: 'Yaba Outlet' },
]

export const employees = [
  { id: 'E-101', name: 'Tola Adeyemi', role: 'Cashier', branch: 'Ikeja Mall', status: 'on_shift', avatar: 'TA' },
  { id: 'E-102', name: 'Emeka Okoro', role: 'Cashier', branch: 'Lekki Phase 1', status: 'on_shift', avatar: 'EO' },
  { id: 'E-103', name: 'Fatima K.', role: 'Inventory Manager', branch: 'Yaba Outlet', status: 'off', avatar: 'FK' },
  { id: 'E-104', name: 'Seyi Akin', role: 'Baker Lead', branch: 'Bakery Central', status: 'on_shift', avatar: 'SA' },
]

export const waybills = [
  { id: 'WB-8821', route: 'Ikeja → Ibadan', driver: 'Musa Ibrahim', vehicle: 'LA 234 AAA', status: 'in_transit', items: 42 },
  { id: 'WB-8820', route: 'Yaba → Ikorodu', driver: 'Kelechi N.', vehicle: 'LA 881 KJA', status: 'delivered', items: 18 },
  { id: 'WB-8819', route: 'Bakery → Lekki', driver: 'Ayo B.', vehicle: 'LA 122 MNB', status: 'pending', items: 12 },
]

export const alerts = [
  { type: 'expiry', title: '12 items expiring in 7 days', desc: 'Pharmacy batch PH-331 • Yaba Outlet', priority: 'high' },
  { type: 'stock', title: 'Low stock: Peak Milk 400g', desc: 'Only 4 left in Ikeja Mall • Reorder 20', priority: 'medium' },
  { type: 'finance', title: 'Overdue receivables ₦1.2M', desc: '42 invoices >30 days • Bulk Mart Ltd leads', priority: 'high' },
  { type: 'approval', title: 'Purchase PO-3021 needs approval', desc: '₦450,000 • Bakery Central • Seyi Akin', priority: 'medium' },
]
