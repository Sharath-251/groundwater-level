# Groundwater Trend Dashboard

An observational web dashboard visualizing empirical groundwater depth patterns (`m bgl`) across Central Ground Water Board (CGWB) observation wells in **Karnataka** alongside India Meteorological Department (IMD) monthly district rainfall (`mm`).

## Project Principles

- **Observational Patterns Only:** Visualized trends and deseasonalized correlations depict empirical patterns only. They do **not** prove that a recharge structure caused a groundwater change.
- **Strict Real Data Policy:** Only authentic official datasets are permitted. Where data is unavailable in open repositories (such as geotagged artificial recharge structure coordinates, or post-2021 Vijayanagara district rows), it is explicitly marked as missing.
- **Statistical Guardrails:** Theil-Sen slopes require `>= 5.0` years and `>= 60%` expected quarterly readings (`n >= 12`), otherwise marked `insufficient data`. Seasonal cycles are removed before computing rainfall–depth correlation, and sample size `n` is displayed next to every statistic.

## Routes

- `/` — Project Overview and verified Karnataka network summary
- `/districts` — Searchable directory of all 31 Karnataka districts with coverage verdicts
- `/districts/:slug` — Per-district hydrographs, pre/post-monsoon shifts, and `Dataset` JSON-LD
- `/dashboard` — Interactive district, well, and year-range explorer synced to URL query params
- `/map` — Lazy-loaded Leaflet map of 2,510 CGWB wells coloured with a colour-blind-safe palette
- `/data-and-methods` — Official sources, licences, cleaning flags, thresholds, and known data gaps
- `/about` — Project scope and scientific caveats
- `/404` — Dedicated custom 404 page (`noindex`)

## Data Pipeline & Deliverables (Python)

One command rebuilds all web JSON/GeoJSONs (`public/data/`), clean Excel workbooks (`data/processed/karnataka_groundwater_clean.xlsx`), QGIS GeoJSON (`data/processed/karnataka_wells_qgis.geojson`), and the quality report (`data/processed/data_quality_report.md`) from `data/raw/`:

```bash
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts\prepare_data.py
.\.venv\Scripts\pytest.exe -v
```

## Build, Audit & Deploy (Vercel)

```bash
npm install
npm run lint
npm run build   # tsc + vite build + SSG prerender (37 pages, sitemap.xml, robots.txt, llms.txt)
npm run audit   # verifies titles, descriptions, 1 h1, canonicals, JSON-LD, sitemap, 0 .map files
```

Configure `VITE_SITE_URL` in `.env` (or Vercel Environment Variables) and deploy with `vercel.json`.
