# Phases 2–7 Evidence: Build, Prerender, Bundles & Automated Audit

**Date Captured:** 2026-11-26

---

## 1. Lint Verification (`npm run lint`)
```text
> groundwater-trend-dashboard@1.0.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 206ms on 24 files with 116 rules using 4 threads.
```

---

## 2. Production Build & Bundle Sizes (`npm run build`)
```text
> groundwater-trend-dashboard@1.0.0 build
> tsc -b && vite build && node scripts/postbuild.mjs

vite v8.3.8 building client environment for production...
✓ 2152 modules transformed.
dist/index.html                                       1.02 kB │ gzip:  0.51 kB
dist/assets/LeafletMap-vh-t_kPv.css                  15.09 kB │ gzip:  6.36 kB
dist/assets/index-DUdn-VuC.css                       17.60 kB │ gzip:  3.72 kB
dist/assets/LeafletMap-DF64pEMD.js                  150.81 kB │ gzip: 44.39 kB
dist/assets/index-DpVGBjpn.js                       279.67 kB │ gzip: 89.43 kB
✓ built in 1.71s
Prerendered 37 pages, sitemap.xml (36 URLs), robots.txt, and llms.txt.
```
- **Initial JS (`index-*.js`):** **89.43 KB gzipped** (Target: `< 150 KB`)
- **Largest lazy chunk (`LeafletMap-*.js`):** **44.39 KB gzipped** (Target: `< 250 KB`)
- **Source maps in `dist/`:** `0` (confirmed `sourcemap: false` in `vite.config.ts`)

---

## 3. Automated Audit (`npm run audit`)
```text
> groundwater-trend-dashboard@1.0.0 audit
> node scripts/audit.mjs

AUDIT PASSED: 37 prerendered HTML pages, 0 .map files, 0 broken links, valid JSON-LD & sitemap.xml.
```
