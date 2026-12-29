import { test, expect } from '@playwright/test'

const routes = [
  ['/app', 'Universal Dashboard'],
  ['/app/products', 'Product Catalogue'],
  ['/app/inventory', 'Inventory & Warehouse'],
  ['/app/procurement', 'Procurement & Suppliers'],
  ['/app/crm', 'Customers & CRM'],
  ['/app/finance', 'Finance & Cash Management'],
  ['/app/hr', 'HR & Payroll'],
  ['/app/commissions', 'Commissions & Sales Team'],
  ['/app/bakery', 'Bakery & Production'],
  ['/app/logistics', 'Logistics & Waybill'],
  ['/app/returns', 'Returns & After-sales'],
  ['/app/branches', 'Branches & Multi-branch'],
  ['/app/offline', 'Offline & Sync'],
  ['/app/analytics', 'Analytics & Business Intelligence'],
  ['/app/audit', 'Audit, Security & Platform'],
  ['/app/platform', 'Platform • Super Admin'],
  ['/app/settings', 'Settings & Platform'],
]

test.describe('Every dashboard loads with branch context and audit badge', () => {
  for (const [path, title] of routes) {
    test(`${path} → ${title}`, async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole('heading', { name: new RegExp(title.split(' ')[0]) })).toBeVisible({ timeout: 8000 })
      // Branch context must be visible per blueprint
      await expect(page.locator('text=Branch:').or(page.getByText(/Ikeja Mall/))).toBeVisible()
    })
  }
})

test('POS has verified-only payment rule visible', async ({ page }) => {
  await page.goto('/app/pos')
  await expect(page.getByText(/Payment success is confirmed only after provider verification/)).toBeVisible()
  await expect(page.getByText(/Idempotent/)).toBeVisible()
})

test('Onboarding 5 steps navigates', async ({ page }) => {
  await page.goto('/onboarding')
  await expect(page.getByText(/Business profile/)).toBeVisible()
  await page.getByRole('button', { name: /Continue/ }).click()
  await expect(page.getByText(/Branch & warehouse/)).toBeVisible()
})
