# Project Progress: Groundwater Trend Dashboard

## Stack Confirmation
- **Frontend Framework:** React 19.3 + TypeScript 5.8
- **Build Tool:** Vite 8.3
- **Router:** React Router v7 (`react-router-dom`) with clean hyphenated slugs (`/`, `/dashboard`, `/districts`, `/districts/:slug`, `/map`, `/data-and-methods`, `/about`, `/404`)
- **SEO & Metadata:** `react-helmet-async` with self-referencing canonical URLs
- **Hosting Config:** `vercel.json` (SPA rewrites), `public/_redirects` (Netlify fallback)

---

## Phase Status Summary

| Phase | Description | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Data Discovery & Source Validation | **COMPLETE (Awaiting Checkpoint 1 Decision)** | All sources audited and tested; raw datasets fetched for groundwater & rainfall; manual download instructions prepared; district coverage table compiled for all 31 districts. |
| **Phase 1** | Data Pipeline (`prepare_data.py`, Theil-Sen, Quality Report) | *Pending Checkpoint 1* | Will execute once raw datasets are verified/supplemented. |
| **Phase 2** | Dashboard Implementation | *Pending Phase 1* | Inverted Y-axis depth, pre/post monsoon trends, district views, accessible UI. |
| **Phase 3** | Identity, Slugs, Page Basics | *Pending Phase 2* | Zero template leftovers, complete SEO per route, real metadata. |
| **Phase 4** | Prerender, Crawl Files, Sharing | *Pending Phase 3* | SSG prerender script, dynamic sitemap.xml, robots.txt, llms.txt, social cards. |
| **Phase 5** | Links, Breadcrumbs, Structured Data | *Pending Phase 4* | BreadcrumbList & Dataset JSON-LD, crawlable linking structure. |
| **Phase 6** | Console, Performance, Build Output | *Pending Phase 5* | Bundle optimization (<150KB initial JS), Lighthouse targets (90+ / 95+ / 95+ / 100). |
| **Phase 7** | Audit, Domain, Deploy Prep | *Pending Phase 6* | Build-time automated audit script, post-deploy curl verification checklist. |

---

## Decisions Made
1. **Strict Real Data Rule:** No mock, synthetic, demo, dummy, or AI-generated data is permitted anywhere in code, UI, or metadata.
2. **Recharge Structures Integrity:** Geotagged individual coordinates for recharge structures do not exist in open public records (only district aggregates exist under Jal Shakti Abhiyan). Following rule 1, they are reported as missing and not fabricated.
3. **Canonical Location Naming:** Standardized all Karnataka districts across varying agency spellings (e.g. Belgaum/Belagavi/Belgam, Bangalore/Bengaluru, Mysore/Mysuru).
4. **Data Isolation:** Added `data/raw/` to `.gitignore` to prevent committing heavy source archives.
5. **Auto-Commit Workflow:** Commit all verified changes automatically after completing each task or phase.
6. **Deep-Dig & Evidence Protocol:** Save real command outputs in `docs/evidence/<phase>-<topic>.md` (Phase 0 saved in [docs/evidence/phase0-data-discovery.md](file:///c:/Users/Lenovo/Desktop/ground%20watere/docs/evidence/phase0-data-discovery.md)). Follow 3 passes per task (implement, independent verify, try to break) and ask before adding dependencies, deleting files, or changing data assumptions.
7. **Statistical & Terminology Guardrails:** Association is not causation; remove seasonal cycle before correlating; show `n` next to every statistic; show `"insufficient data"` instead of weak numbers; never use official CGWB category words (`safe`, `critical`, `over-exploited`).

---

## Open Questions & Next Actions (Checkpoint 1)
- **Checkpoint 1:** We have fetched verified rows for:
  - CGWB Groundwater: 2,510 wells across all 30 districts (1996–2016) in `data/raw/groundwater/CGWB_data_wide.csv`.
  - IMD Rainfall: Monthly rainfall by district (2004–2010) in `data/raw/rainfall/imd_karnataka_district_rainfall.json`.
- **Manual Download Gate:** Real-time data through 20 November 2026 (KSNDMC daily rain reports, IMD gridded NetCDF 2021–2024, latest India-WRIS exports) require manual browser downloads due to government portal firewalls/ASP.NET sessions.
- **Awaiting User Decision:** Either proceed to Phase 1 using current verified raw data (1996–2016 groundwater + 2004–2010 rainfall) OR pause for manual placement of recent files into `data/raw`.
