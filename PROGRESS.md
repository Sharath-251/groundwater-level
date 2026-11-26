# Project Progress: Groundwater Trend Dashboard

## Stack Confirmation
- **Frontend Framework:** React 19.3 + TypeScript 7.0
- **Build Tool:** Vite 8.3 (`sourcemap: false`)
- **Router:** React Router v7 (`react-router-dom`) with route-level `React.lazy`
- **SEO & Metadata:** `react-helmet-async` + `scripts/postbuild.mjs` static prerendering
- **Hosting Config:** Vercel (`vercel.json` with cache & CSP headers)
- **Additional Deliverables:** `data/processed/karnataka_groundwater_clean.xlsx` & `data/processed/karnataka_wells_qgis.geojson`

---

## Phase Status Summary

| Phase | Description | Status | Evidence |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Deep Data Forensics & Interview | **COMPLETE** | `docs/evidence/phase0-*.md`, `phase0-coverage-matrix.csv` |
| **Phase 1** | Data Pipeline (`prepare_data.py`, Excel/QGIS exports, tests) | **COMPLETE** | `docs/evidence/phase1-data-pipeline.md`, `data/processed/data_quality_report.md` |
| **Phase 2** | Dashboard, Districts (`/districts`, `/districts/:slug`), Leaflet Map | **COMPLETE** | `docs/evidence/phase2-7-build-audit.md` |
| **Phase 3** | Identity, Slugs, Page Basics, `<Seo />` OG/Twitter | **COMPLETE** | `docs/evidence/phase2-7-build-audit.md` |
| **Phase 4** | Static Prerender (37 pages), `sitemap.xml`, `robots.txt`, `llms.txt`, `og-image.svg` | **COMPLETE** | `docs/evidence/phase2-7-build-audit.md` |
| **Phase 5** | Breadcrumbs, Cross-Links, `WebSite` / `BreadcrumbList` / `Dataset` JSON-LD | **COMPLETE** | `docs/evidence/phase2-7-build-audit.md` |
| **Phase 6** | Bundle Optimization (89.43 KB gzipped initial JS), `sourcemap: false`, Vercel Headers | **COMPLETE** | `docs/evidence/phase2-7-build-audit.md` |
| **Phase 7** | Automated `scripts/audit.mjs` & Deploy Checklist | **COMPLETE** | `docs/evidence/phase2-7-build-audit.md` |

---

## What Remains (Manual User Actions)
1. **Browser / Lighthouse Checks:** Chrome DevTools remote debugging & Lighthouse CLI were not run locally; run Lighthouse (mobile) on `/`, `/districts/bagalkote`, and `/dashboard` after deploying to Vercel.
2. **Vercel Domain & Search Console:** Connect custom domain in Vercel, set `VITE_SITE_URL` in Vercel Environment Variables, and submit `sitemap.xml` in Google Search Console.
3. **Unused Legacy File:** `src/data/groundwaterData.ts` is no longer imported anywhere (tree-shaken out of the build) and kept intact per Rule 7 until you approve deleting it.
4. **Granular Git Workflow:** Commit and push (`git push origin main`) every small, atomic change immediately as it is completed.
