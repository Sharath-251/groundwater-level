# Project Progress: Groundwater Trend Dashboard

## Stack Confirmation
- **Frontend Framework:** React 19.3 + TypeScript 7.0
- **Build Tool:** Vite 8.3
- **Router:** React Router v7 (`react-router-dom`) with clean hyphenated slugs
- **SEO & Metadata:** `react-helmet-async` with `VITE_SITE_URL` in `.env`
- **Hosting Config:** Vercel (`vercel.json`) — confirmed in Phase 0 interview
- **Additional Deliverables:** Clean Excel (`.xlsx`) and QGIS-ready (`.geojson`/`.gpkg`) exports from Python pipeline

---

## Phase Status Summary

| Phase | Description | Status | Evidence |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Deep Data Forensics & Interview | **COMPLETE (Stopped for User Review)** | [phase0-data-discovery.md](docs/evidence/phase0-data-discovery.md), [phase0-fake-data-audit.md](docs/evidence/phase0-fake-data-audit.md), [phase0-source-tests.md](docs/evidence/phase0-source-tests.md), [phase0-coverage-matrix.csv](docs/evidence/phase0-coverage-matrix.csv), [phase0-cross-checks.md](docs/evidence/phase0-cross-checks.md), [phase0-identity-map.md](docs/evidence/phase0-identity-map.md), [phase0-skeptical-tests.md](docs/evidence/phase0-skeptical-tests.md) |
| **Phase 1** | Data Pipeline (`prepare_data.py`, Excel/QGIS exports, tests) | **COMPLETE** | [phase1-data-pipeline.md](docs/evidence/phase1-data-pipeline.md), [data_quality_report.md](data/processed/data_quality_report.md) |
| **Phase 2** | Dashboard & District Pages | **IN PROGRESS** | — |
| **Phase 3** | Identity, Slugs, Page Basics | *Pending Phase 2* | — |
| **Phase 4** | Prerender, Crawl Files, Sharing | *Pending Phase 3* | — |
| **Phase 5** | Links, Breadcrumbs, Structured Data | *Pending Phase 4* | — |
| **Phase 6** | Console, Performance, Build Output | *Pending Phase 5* | — |
| **Phase 7** | Audit, Domain, Deploy Prep | *Pending Phase 6* | — |

---

## Decisions Made
1. **Interview Locked:** Karnataka (all 31 districts), official public data only, Excel + QGIS exports required, Vercel hosting, no extra custom pages beyond planned routes.
2. **Strict Real Data & Statistical Guardrails:** No synthetic/sample/AI data; association ≠ causation; deseasonalize before correlating; show `n`; show `"insufficient data"`; never use CGWB category words (`safe`, `critical`, `over-exploited`).
3. **Recharge Structures:** Confirmed 0 open-data geotagged structure coordinates; will be omitted/documented rather than fabricated.
4. **Auto-Commit Workflow:** Commit all verified changes automatically after completing each task or phase.

---

## Open Questions & Next Step
1. Proceed to Phase 1 with existing `data/raw/` files (`CGWB_data_wide.csv` 1996–2017 + `imd_karnataka_district_rainfall.json` 2004–2010), or pause for manual downloads (IMD `.nc` / India-WRIS 2017–2026)?
2. Permission to install `pandas`, `scipy`, `openpyxl`, and `pytest` in a local `.venv` for Phase 1.
