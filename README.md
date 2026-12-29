# MANAB-IBO — Intelligent Business Operations

> **One intelligent platform. Every business operation.**

MANAB-IBO is a multi-tenant SaaS ERP/CRM for Nigerian & international SMEs — retail, pharmacy, bakery, supermarket, boutique, wholesale/factory, small shop. This repository contains the **frontend delivery for Phase 0/1** built from the approved product blueprint.

**Powered by Manab Technologies** • Midnight navy `#10243A` + Teal `#0F9D8A` • Inter • Responsive + PWA-ready

---

## ✨ What’s built (frontend)

**Public website** (`/`)
- Hero + live dashboard preview, industry packs, architecture trust block, pricing, footer — per IA: Product / Solutions / Features / Pricing / Resources / Company
- Sticky nav, mobile responsive, CTA to app

**App shell** (`/app`) — universal dashboard shell:
- Tenant/branch context in top bar (visible on every screen, per blueprint)
- Left sidebar role-filtered modules (Operations / Business / Supply Chain / Intelligence)
- Tenant switcher (Bulk Mart Ikeja — Pro Plan • 4 branches), shift status, notifications

**Modules**
- **Universal Dashboard**: KPI row, sales & margin trend (Recharts), branch performance, recent sales, low-stock, approvals queue, alerts — all widgets link to detail views
- **POS Terminal** (`/app/pos`): keyboard-first, barcode/scan, catalog, cart with qty, customer select, multi-tender (Cash / Moniepoint card / Transfer / Split), tax, discount permission, verified-only paid rule, offline banner, shift summary
- **Product Catalogue** (`/app/products`): SKU, variants, barcode, price/cost, stock, import CSV, print labels
- **Inventory & Warehouse** (`/app/inventory`): stock ledger (immutable source of truth), FEFO/expiry alerts, in-transit transfers, valuation
- **Procurement** (`/app/procurement`): requisition → approval → PO → GRN → supplier invoice → payable; maker-checker, reorder suggestions
- **Customers & Debt** (`/app/crm`): credit limits, receivable balance, debt ageing, statements, loyalty
- **Finance & Cash** (`/app/finance`): wallet ledger (not mutable balance), payment attempts + verification vs settlement split, reconciliation (matched/unmatched/mismatch)
- **HR & Payroll**, **Commissions**, **Bakery/Production**, **Logistics/Waybill**, **Returns**, **Branches**, **Analytics**, **Audit & Security** — scaffolded with correct IA, RBAC, ledger patterns, empty/loading states
- **Settings** (`/app/settings`): tenant/subscription, RBAC, security, ERD & architecture reference
- **Auth**: Login (demo accounts), Onboarding wizard (business → branch → products → payments → go live) — mirrors blueprint onboarding flow

**Design system**
- Palette: navy `10243A`, teal `0F9D8A`, soft `F5F7FA`, ink `17212B`, muted `667085`, amber `D99024`, danger `C53B3B`
- Components: Card, Badge, Button, Input — WCAG-minded, focus rings, semantic labels
- Inter + JetBrains Mono, 8pt scale, tabular numerals, left-nav + top-bar, branch context always visible

**Docs & assets**
- `public/assets/` — primary logo, icon sizes, ERD, architecture diagram
- `docs/MANAB-IBO_Blueprint.pdf` — complete blueprint (this frontend’s source of truth)

---

## 🗄️ Data model reference (from blueprint)

See `public/assets/erd.png`:

**Identity**: tenants, branches, warehouses, users, tenant_memberships, roles, permissions, devices, audit_logs  
**Subscription**: plans, subscriptions, invoices, usage_counters  
**Catalogue**: products, variants, categories, brands, barcodes, price_lists, tax_rates  
**Inventory**: stock_ledger (immutable) → derived stock_balances, reservations, transfers, counts, batches, serials  
**Sales/CRM**: customers, sales, sale_lines, invoices, payments, allocations, refunds, returns, loyalty  
**Procurement**: suppliers, requisitions, POs, goods_receipts, supplier_invoices  
**Finance**: accounts, journals, wallet_ledger, expenses, receivables/payables, reconciliation  
**People**: employees, attendance, payroll, commission_rules/entries  
**Production/Logistics**: recipes, production_orders, deliveries, waybills, carriers  
**Ops**: integrations, webhooks, idempotency_keys, outbox_events

**Integrity**: `tenant_id` on every business-owned row, composite FKs + RLS (defence in depth), IDOR tests per resource, ledger-first invariants, decimal for money, ULID/UUID public IDs.

Full ERD: `/public/assets/erd.png` • Architecture: `/public/assets/architecture.png`

---

## 🏗️ Architecture (blueprint §4-5)

- **Client**: React + TypeScript SPA (PWA-ready — IndexedDB queue planned), service worker + encrypted local queue, device registration, idempotent sync
- **API**: modular monolith, versioned API, gateway/reverse proxy, tenant resolver, RBAC/policy engine, idempotency, audit service
- **Data**: PostgreSQL (primary), Redis (cache/queues/locks), object storage
- **Async**: outbox pattern → queue workers (notifications, reports, webhooks, billing)
- **Deployment**: Linux VPS/container, TLS/WAF, staging/prod, CI/CD, backups

Current frontend is backend-agnostic — mocks in `src/data/mock.ts`, ready to wire to Laravel/PHP 8.3+ API.

---

## 🚀 Getting started

**Prerequisites**: Node 18+ • npm 9+

```bash
# install
npm install

# dev (PWA-ready dev server)
npm run dev
# → http://localhost:5173  (public)  /app (dashboard)  /login  /onboarding

# production build
npm run build
npm run preview
```

**Default demo flows**
- Website: `http://localhost:5173/`
- App: `http://localhost:5173/app` (sidebar nav)
- POS: `http://localhost:5173/app/pos`
- Login: `tola@bulkmart.ng / demo123` → any password works in this prototype
- Onboarding: `http://localhost:5173/onboarding`

---

## 🔐 Security & payments (blueprint §12, §23-27)

- Tenant isolation on every read/write, deny-by-default, BOLA/IDOR-protected
- Stock/wallet/payments are ledgers — posted docs immutable (credit note/reversal only)
- Payment: provider-neutral orchestrator; Moniepoint physical terminal first (server-side push with `merchantReference`, webhook + lookup, verify amount/currency/status, `unknown → reconciliation`), then Paystack Terminal, Flutterwave; secrets encrypted server-side, never in browser; idempotency, replay protection, settlement vs payment status split

See `docs/MANAB-IBO_Blueprint.pdf` §23-27 for full payment state machine.

---

## 🧱 Tech stack

- **Frontend**: React 18 + TypeScript + Vite + React Router + Tailwind v3 + Recharts + Lucide + Framer Motion
- **Planned backend**: Laravel 11 / PHP 8.3, PostgreSQL 15, Redis, S3, PWA/IndexedDB — modular monolith (see blueprint §20)
- **Images**: Inter (Google Fonts), MIDIBO logos/assets

---

## 📁 Project structure

```
public/assets/          # logos, ERD, architecture
docs/                   # blueprint PDF
src/
  components/ui.tsx     # Card, Badge, Button, Input, Select
  layouts/AppLayout.tsx # navy sidebar + tenant top bar
  pages/
    Landing.tsx         # marketing site
    Dashboard.tsx       # universal dashboard
    POS.tsx             # POS terminal
    Products.tsx Inventory.tsx Procurement.tsx CRM.tsx Finance.tsx
    Generic.tsx         # HR, bakery, logistics, etc.
    Login.tsx Onboarding.tsx SettingsPage.tsx
  data/mock.ts          # tenant-scoped mock datasets
  lib/utils.ts          # cn, formatCurrency
```

---

## 🗺️ Roadmap (aligned to blueprint §19)

- [x] Phase 0 — Discovery & IA (this repo)
- [ ] Phase 1 — Tenancy/Auth/RBAC, catalogue, ledger, POS, invoices
- [ ] Phase 2 — Procurement, finance, waybills, reports
- [ ] Phase 3 — HR/payroll, commissions, pharmacy/bakery packs
- [ ] Phase 4 — PWA offline sync, Moniepoint/Paystack adapters, hardware matrix
- [ ] Phase 5 — Intelligence, forecasting, multi-region

Acceptance gates per blueprint: user story, permission matrix, API contract, migration, audit events, tests (unit/integration/e2e + IDOR), a11y, perf budgets, monitoring, rollback.

---

## 📄 Licence

Proprietary — Manab Technologies. Share only with approved stakeholders.

---

**Next**: run `npm run dev` and open `/app` → POS flow with Moniepoint tender, inventory ledger, and customer credit scenarios.
