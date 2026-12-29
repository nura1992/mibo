# MANAB-IBO — Intelligent Business Operations

> **One intelligent platform. Every business operation.** Ledger-first SaaS ERP/CRM for retail, pharmacy, bakery, boutique, wholesale — tenant-isolated, offline-capable, verified payments.

**Stack:** React 18 + Vite 5 + TS + Router + Tailwind + Recharts + PWA (Workbox) + Playwright  
**Design:** midnight navy `#10243A` / teal `#0F9D8A` / soft `#F5F7FA` • Inter • 8pt • WCAG 2.2 AA target • reduced-motion aware  
**Status:** Frontend Phase 0-1 complete — 22 pages, PWA, offline queue, keyboard E2E, skeletons everywhere, perf budgets. [PR #1](https://github.com/nura1992/mibo/pull/1) `pr_open` on `arena/51435dca-mibo`.

## Preview & quick start
**Live:** `https://5173-…e2b.app` (dev) — also run locally:
```bash
npm ci
npm run dev      # http://localhost:5173 → / → /app → /app/pos (F2) → /app/offline
npm run build    # typecheck + vite build; PWA sw.js + 44 precached
npm run preview  # serve dist
npm test         # playwright (chromium+mobile, 25 tests, webServer auto)
npm run typecheck
```

## What’s built (every module per blueprint §2-29)

**Public site `/`** — hero, dashboard preview, modules (POS/Inventory/Payments/Pharmacy/Bakery/CRM/Finance/PWA), industry packs, trust (tenant-isolation/offline/POS/reconciliation), pricing (Starter/Growth/Scale), footer. Accessible landmarks, skip link, sticky nav, mobile responsive, lazy images, CTA to `/app`.

**App shell `/app`** — navy sidebar role-filtered (Operations/Business/Supply Chain/Intelligence), tenant `BMIkeja Pro 4 branches` switcher, **branch context always visible** (top bar `Building2 + Wifi•branch`), role view (`Owner/Manager/Cashier/Accountant/Warehouse/Inventory/Marketer`), offline demo toggle, `⌘K` global search + `F2→POS` `F4→suspend` `Ctrl+1..4` branch + `PerfBadge` (LCP/CLS/p95), notifications, footer correlation ID.

**Dashboards (all have TableSkeleton→data→ErrorState + EmptyState where filterable):**
- **Dashboard `/app`** — KPIs (+trend), AreaChart sales/margin, BarChart branch perf, recent sales, low-stock, alerts, approvals, quick stats (synced via `useAsync` 550ms)
- **POS `/app/pos`** — scan/search (F2 focus, Enter add, catalog filter), cart qty +/-/remove, customer credit, **multi-tender** (Cash/Moniepoint push `kobo+merchantReference`/Transfer/Split), tax/discount (PIN-gated), **verified-only paid** (accepted≠paid), `unknown→reconciliation`, suspended carts, shift Z-report, `toast`, offline `enqueue(localSeq,idempotency_key,payload_hash)` + `simulateSync`, `till-scoped` merchantRef
- **Products `/app/products`** — 4 tabs (All/Categories/Price lists/Supplier map), 6-col table `TableSkeleton→EmptyState("No products match tenant-scoped")`, variants, cost/price/margin, UOM, reorder, EAN13, FIFO
- **Inventory `/app/inventory`** — 5 tabs Overview/Ledger (immutable ledger, row locks, negative policy)/Batches & expiry FEFO/Transfers/Counts maker-checker, reservations, stock on hand `SUM(ledger)`
- **Procurement `/app/procurement`** — POs maker-checker (Seyi→Manager), suppliers grid, GRN batch captured → ledger + FIFO, RFQ compare
- **CRM `/app/crm`** — customers (credit/risk), leads pipeline, debt aging `current/31-60/60+`, loyalty/segments, statement
- **Finance `/app/finance`** — cash position vault, receivables/payables, wallet ledger (not balance), cashflow, **payment attempts dual-state** `status≠settlement` + `fee`, `retryFailed`, cashbook, bank rec, journals
- **HR `/app/hr`** — directory, shifts/attendance fingerprint, leave, payroll runs gross/deductions/net maker-checker
- **Commissions `/app/commissions`** — leaderboard, rules (gross/margin/flat), accrual→approved→paid + return reversals
- **Bakery `/app/bakery`** — recipes/BOM costing, work orders yield/wastage, QC outlet
- **Logistics `/app/logistics`** — waybills progress, fleet, POD custody
- **Returns `/app/returns`** — customer/supplier, quarantine/damaged, linked reversals
- **Branches `/app/branches`** — 4 branches, hierarchy `Tenant→Brand→Branch→Warehouse→Till`, consolidated report
- **Offline `/app/offline`** — live LS queue (`event_id/local_seq/schema_version/idempotency_key/payload_hash/sync_status`), device policy 24h, registered devices, SW status, `Simulate offline sale`
- **Analytics `/app/analytics`** — gross vs net, channel pie, branch bar, cashier table, debt aging, scheduled reports
- **Audit `/app/audit`** — actor/branch/action/target/device/IP/correlation, webhooks HMAC/replay, API keys/sessions, mass-export alerts
- **Platform `/app/platform`** — tenants/MRR/users/health, grace→restricted, audited support
- **Settings `/app/settings`** — 6 tabs Business/RBAC/Subscriptions/Integrations (Moniepoint/Paystack/Flutterwave vault)/Hardware/Offline/Security + ERD/architecture + about

**Auth:** `/login` demo accounts (MFA-ready, password toggle), `/onboarding` 5-step (business→branch→products→payments→go live) with validation + persistence.

## PWA & offline
`public/manifest.json` (standalone, shortcuts to POS/Inventory/Offline), `vite-plugin-pwa` Workbox `generateSW` 44 entries + google-fonts cache, `registerPWA()` + install banner (`beforeinstallprompt`), `idempotency.ts` (hash, `nextSeq`, `makeIdempotencyKey`, `load/save/enqueue/simulateSync/retryFailed`, `navigator.onLine` auto-sync, backoff, `never overwrite posted`).

## Performance budgets (§13)
`manualChunks` vendor 53kb gzip, charts 112kb, LCP≤2.5s INP≤200ms CLS≤0.1 p95≤300ms — `PerfBadge` + `performance.mark('app-mounted')`, `React.lazy+Suspense` per route (fallback `KPISkeleton/ChartSkeleton/TableSkeleton`), `prefers-reduced-motion`, code-split `dist/assets/*`, CI checks bundle + precache.

## Keyboard & a11y
`F2→POS`, `F4→suspend` (CustomEvent), `⌘K→search`, `Ctrl+1..4→branch`, `Esc→close`, skip link, landmarks (`nav/main`), `focus-visible` teal ring, semantic labels, color not sole cue, reduced-motion.

## Tests
```bash
npx playwright install chromium
npm test # 25 tests (chromium+mobile): every dashboard branch context, POS verified rule, onboarding, F2/F4/Cmd+K/offline/perf/empty
```
E2E: `e2e/pos-keyboard.spec.ts` (7), `e2e/navigation.spec.ts` (18). CI `.github/workflows/ci.yml` runs `typecheck+build` + `playwright`.

## Docs & assets
`public/assets/{primary-logo,icon-sizes,erd,architecture}.png` + `docs/MANAB-IBO_Blueprint.pdf` (source §1-29). Architecture: modular monolith (versioned API, outbox→workers), PG + RLS + composite FKs, Redis, S3 CDN.

## Deploy
`dist/` is static (Vercel/Netlify/Nginx). Env: none hardcoded; wire `VITE_API_URL` later for Laravel. PWA requires HTTPS. `npm run build && npm run preview` validates.

## Roadmap
Polished frontend done (skeletons on all tables). Next: Phase 1 backend (Laravel/PG tenancy/RBAC/audit/plans/ledger) → Phase 2 finance/logistics → Phase 3 HR/payroll/commissions/bakery → Phase 4 PWA hardening + Moniepoint adapter.

**PR:** https://github.com/nura1992/mibo/pull/1 • Branch `arena/51435dca-mibo` (from `78f3e7b`)
