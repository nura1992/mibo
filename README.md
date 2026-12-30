# MANAB-IBO — Intelligent Business Operations (Vanilla HTML • JS • CSS)

> **One intelligent platform. Every business operation.** Ledger-first SaaS ERP/CRM for retail, pharmacy, bakery, boutique, wholesale — tenant-isolated, offline-capable, verified payments.

**Stack:** **Pure HTML + Vanilla JS (ES modules) + CSS + Tailwind CDN** — XAMPP-ready, no Node, no build.  
**Design:** midnight navy `#10243A` / teal `#0F9D8A` / soft `#F5F7FA` • Inter • 8pt • WCAG target  
**Status:** Full vanilla conversion — 22 pages, 11 dashboards, PWA concepts, offline queue, Products (per-yards / per-KG / shoe sizes / expiry FEFO), CSV import with filtering.

## Run on XAMPP (no Node)
1. Download ZIP or clone branch `arena/51435dca-mibo` — vanilla build is in `vanilla/` + `mibo-vanilla-html.zip` (813 KB)
2. Copy **`vanilla/` contents** to `C:\xampp\htdocs\mibo\` (so you have `htdocs/mibo/index.html` + `vanilla/assets/` → `htdocs/mibo/assets/`)
   - Or unzip `mibo-vanilla-html.zip` directly into `htdocs/mibo/`
3. XAMPP → Start Apache → open **http://localhost/mibo/**
   - Landing → Login (`owner@bulkmart.ng` / `demo123`) → App (`app.html#dashboard`)
   - Hash routing (`#pos`, `#products`, `#inventory`, etc.) — no `.htaccess` needed
4. **For Vite dev (React):** `npm run dev` → http://localhost:5173 (vanilla is separate, not parsed by Vite — overlay disabled)

## Also works without XAMPP
Just open `index.html` in browser (or `npx serve .`).

## Structure
```
index.html        — Landing (hero, modules, pricing)
login.html        — Login + 11 demo accounts
onboarding.html   — 5-step onboarding
app.html          — Main SPA shell (sidebar + hash router + 22 pages)
css/app.css       — Custom styles (Tailwind via CDN)
js/
  data.js         — Mock data (products, batches, transfers, etc.)
  demoAccounts.js — 11 roles (Owner, Manager, Cashier, etc.)
  store.js        — localStorage store (mibo-store-v2)
  auth.js         — login/logout
  sidebar.js      — 11 SidebarConfigs (role-filtered)
  router.js       — hash router → pages
  app.js          — shell init + nav
  pages/
    dashboard.js, pos.js, products.js, inventory.js, crm.js, finance.js, hr.js, generic.js
assets/           — logos, erd, architecture
```

## What’s built (vanilla)
- **Landing `/index.html`** — hero, dashboard preview, modules, trust, pricing
- **Login `/login.html`** — form + 11 demo cards one-click
- **Onboarding `/onboarding.html`** — 5 steps (business → branch → products → payments → live)
- **App shell `/app.html`** — navy sidebar role-filtered, tenant/branch context, 11 dashboards, offline badge, hash routing
- **Dashboard `#dashboard`** — KPIs, salesTrend bars, branch perf, lowStock, recentSales, alerts
- **POS `#pos`** — catalog search/scan, cart qty +/-, hold, multi-tender (Cash/Card), tax 7.5%, verified-only
- **Products `#products`** — 4 tabs (All/Categories/Price lists/Supplier), search, table (cost/price/margin, stock with UOM, barcode, expiry), New Product (category-filtered UOM: PCS/Carton 2-100+Custom/Yards/Set/KG/Pair, shoeSize EU36-48, expiry FEFO), Create Category (group/UOMs/extras), Import CSV (sample, search/category/UOM/issue filters, select filtered, duplicate/missing checks)
- **Inventory `#inventory`** — 5 tabs Overview/Ledger/Batches & expiry/Transfers/Counts
- **Procurement, CRM, Finance, HR, Commissions, Bakery, Logistics, Returns, Branches, Offline, Analytics, Audit, Platform, Settings** — full pages with mock tables
- **Store** — localStorage `mibo-store-v2` with products/categories, survives refresh, corrupt-safe
- **Auth** — `mibo:auth` in localStorage, 11 accounts, logout

## Legacy React
Original React + Vite build archived in `index.react.html` + `src/` + `dist/` — kept for reference. Vanilla is primary for XAMPP.

## Tailwind
Via CDN (`https://cdn.tailwindcss.com`) — no build step. Colors configured to navy/teal/soft. Inter font via Google Fonts.

---
Previous docs: `RUN_ON_XAMPP.md` (now vanilla, no extra steps).
