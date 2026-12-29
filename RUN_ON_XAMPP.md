# Why the GitHub ZIP looked empty & how to run on XAMPP / local

## 1) It’s NOT a PHP app — XAMPP won’t run it as-is
MANAB-IBO frontend is **React 18 + Vite 5 + TypeScript** (Node.js), not PHP. Dropping the GitHub **Source code (ZIP)** into `C:\xampp\htdocs\` does nothing — there’s no `index.php`.

The GitHub ZIP is **not empty** — it contains `src/`, `public/`, `package.json` etc. But `dist/` (the built site) is intentionally excluded via `.gitignore` (standard for JS projects). That’s why it “looks empty” in a browser — you opened source, not the build.

## 2) Run the right way (recommended — 2 min)
Requires **Node.js 18+** (https://nodejs.org).

```bash
# Windows (PowerShell) — inside the unzipped folder
npm ci
npm run dev
# → http://localhost:5173

# build & preview (also tests)
npm run build   # creates dist/
npm run preview # http://localhost:4173  (serves dist/)
```

Login with demo accounts on `/login` (e.g. Owner → SuperMart).

## 3) Run on XAMPP (Apache) — if you must
We’ve built an XAMPP-ready bundle: `mibo-xampp-ready.zip` (in this repo root, also rebuild locally with `npm run build`).

**Steps (Windows):**
1. `npm run build` (if you don’t have the zip) → creates `dist/` with `index.html` + `assets/`.
2. Create folder `C:\xampp\htdocs\mibo\`
3. **Copy *contents* of `dist/` into `C:\xampp\htdocs\mibo\`** (so you have `C:\xampp\htdocs\mibo\index.html`).
4. The zip already includes `.htaccess` for SPA routing. If you copy manually, create `C:\xampp\htdocs\mibo\.htaccess` with:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /mibo/
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
<IfModule mod_headers.c>
  <FilesMatch "sw\.js$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
</IfModule>
```

5. In XAMPP Control Panel: **Start Apache** → ensure `mod_rewrite` is enabled (`httpd.conf` → `LoadModule rewrite_module modules/mod_rewrite.so` uncommented, `AllowOverride All`).
6. Open **http://localhost/mibo/**

> Without `.htaccess`, refresh on `/app/inventory` will 404 — that’s Apache needing the rewrite to `index.html`.

**Why GitHub ZIP ≠ ready-to-upload bundle:** GitHub only zips *tracked* files (`.gitignore` excludes `dist/`, `node_modules/`). The ready zip is built locally because `dist/` is a build artifact (2.3 MB), not source.

### Troubleshooting
- **ZIP appears empty:** Extract with Windows Explorer/7-Zip (not just preview), check `src/` exists. Antivirus can quarantine — whitelist.
- **Blank page on localhost/mibo:** Open DevTools → Console → check `assets/` paths. Must be served over `http://` not `file://`.
- **404 on refresh:** Add `.htaccess` above, restart Apache.
- **Cache issues:** Hard refresh `Ctrl+F5`.

---
Generated 2026-12-29 — build 2181.49 KiB (56 precached entries).
