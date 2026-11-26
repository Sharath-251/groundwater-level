# Data Source Cards (Phase 0)

Every source evaluated for Karnataka groundwater levels, rainfall, and artificial recharge structures. All probe responses are saved in [docs/evidence/phase0-source-tests.md](docs/evidence/phase0-source-tests.md) and raw file inspections in [docs/evidence/phase0-data-discovery.md](docs/evidence/phase0-data-discovery.md).

---

## 1. Central Ground Water Board (CGWB) / India-WRIS — Groundwater Level
- **Publisher:** Central Ground Water Board (CGWB) / National Water Informatics Centre (NWIC), Ministry of Jal Shakti, Govt. of India
- **URL:** `https://indiawris.gov.in/wris/#/Download`
- **Access Method:** Interactive WebGIS portal download (no unauthenticated bulk REST API; live probe on 2026-11-26 timed out: [phase0-source-tests.md](docs/evidence/phase0-source-tests.md)). Local wide CSV already in `data/raw/groundwater/CGWB_data_wide.csv` + May–Oct 2020 station XLS.
- **Login / Captcha / API Key:** No login required for basic WebGIS download; requires interactive client-side filter form.
- **Licence / Terms:** Government of India Open Data / NWIC Terms of Use (attribution required).
- **What It Contains:** Well code (`WLCODE`), state, district, coordinates (`LAT`, `LON`), well type (`SITE_TYPE`: Dug Well / Bore Well / Piezometer), and quarterly water levels.
- **Granularity:** Station-level (2,510 Karnataka wells across 30 districts in `CGWB_data_wide.csv`).
- **Time Resolution:** Quarterly manual/telemetry soundings (`Jan`, `May`, `Aug`, `Nov`).
- **Units & Reference:** Metres below ground level (`m bgl`); positive = deeper water table. (55 readings `< 0` flagged in [phase0-cross-checks.md](docs/evidence/phase0-cross-checks.md)).
- **Earliest & Latest Date Received:** **May 1996** to **Jan 2017** in `CGWB_data_wide.csv` (Chitradurga drops to 0 readings in Jan 2017; latest complete state-wide column is **Nov 2016**). May–Oct 2020 XLS contains empty (`-`) lockdown entries.
- **Update Frequency:** Quarterly (manual) / continuous (DWLR telemetry, subject to portal export lag).
- **Caveats:** Vijayanagara (2021) is still grouped under Ballari; 147 coordinate pairs host co-located Dug/Bore wells; 193 wells contain `>= 6` identical consecutive readings.

---

## 2. Python Package `hydroswift` (India-WRIS Basin Downloader)
- **Publisher:** Unknown (not on PyPI).
- **URL:** `https://pypi.org/pypi/hydroswift/json`
- **Access Method:** PyPI JSON API check.
- **Login / Captcha / API Key:** N/A.
- **Status & Evidence:** Returns `HTTP 404 Not Found` (`{"message": "Not Found"}`) on 2026-11-26 ([phase0-source-tests.md](docs/evidence/phase0-source-tests.md)). Maintainer, last release, and source repo are **unknown** on PyPI. Not installed.

---

## 3. IMD High-Resolution Gridded Rainfall (0.25° × 0.25° NetCDF)
- **Publisher:** India Meteorological Department (IMD), Climate Monitoring and Prediction Group, Pune
- **URL:** `https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html`
- **Access Method:** Manual browser download of annual `.nc` files (`HTTP 200` on index page; direct automated sockets refused/require browser).
- **Login / Captcha / API Key:** None on index page.
- **Licence / Terms:** IMD Open Research Data Policy (attribution required; non-commercial/research).
- **What It Contains:** Daily gridded rainfall (`rf`), `latitude` (0.25°), `longitude` (0.25°), `time`.
- **Granularity:** 0.25° × 0.25° spatial grid (~27.5 km), covering 100% of all 31 Karnataka districts.
- **Time Resolution:** Daily (`mm/day`), aggregable to monthly (`mm/month`).
- **Units & Reference:** Millimetres (`mm`).
- **Earliest & Latest Date Received:** **0 rows downloaded locally yet** (index HTML verified HTTP 200 on 2026-11-26; portal lists 1901–2024 annual NetCDF files).
- **Update Frequency:** Annual archive release (~1–2 months lag for quality-controlled grids).
- **Caveats:** Gridded interpolation smooths localized convective extremes in Western Ghats / coastal districts.

---

## 4. NDAP / data.gov.in District-Wise Rainfall
- **Publisher:** Open Government Data (OGD) Platform India / IMD
- **URL:** `https://data.gov.in/` | `https://api.data.gov.in/`
- **Access Method:** REST API (requires key; returned `HTTP 400: Authorization field missing` on 2026-11-26) or manual web CSV/JSON export. Local file already in `data/raw/rainfall/imd_karnataka_district_rainfall.json`.
- **Login / Captcha / API Key:** Mandatory API key for REST API; no key required for manual web export.
- **Licence / Terms:** National Data Sharing and Accessibility Policy (NDSAP) — Open Access with attribution.
- **What It Contains:** District monthly rainfall (`January`–`December`) and `Annual Total`.
- **Granularity:** District-level (27 historical Karnataka districts).
- **Time Resolution:** Monthly (`mm/month`).
- **Units & Reference:** Millimetres (`mm`).
- **Earliest & Latest Date Received:** **2004** to **2010** (7 annual records per district in `imd_karnataka_district_rainfall.json`).
- **Update Frequency:** Static historical release on OGD for this resource.
- **Caveats:** Omits post-2007/2009/2021 bifurcated districts (`Chikkaballapura`, `Ramanagara`, `Yadgir`, `Vijayanagara`).

---

## 5. KSNDMC (Karnataka State Natural Disaster Monitoring Centre)
- **Publisher:** KSNDMC, Government of Karnataka
- **URL:** `https://www.ksndmc.org/ReportLibrary.aspx`
- **Access Method:** ASP.NET WebForms portal (`HTTP 200` on 2026-11-26) serving PDF bulletins (`Daily Rainfall Report`, `Monthly Rainfall Summary`).
- **Login / Captcha / API Key:** None; uses ASP.NET `__VIEWSTATE` interactive form.
- **Licence / Terms:** Government of Karnataka public informational use (attribution required).
- **What It Contains:** District, Taluk, and Hobli-level realized vs normal rainfall (mm) and % departure.
- **Granularity:** District / Taluk / Hobli / Gram Panchayat (~6,000 telemetric rain gauges).
- **Time Resolution:** Daily / Monthly cumulative.
- **Units & Reference:** Millimetres (`mm`).
- **Earliest & Latest Date Received:** **0 data rows downloaded locally** (HTML portal verified HTTP 200 on 2026-11-26; no machine-readable CSV/JSON endpoint).
- **Update Frequency:** Daily.
- **Caveats:** Distributed as PDFs / rendered HTML rather than structured CSV/JSON.

---

## 6. Jal Shakti Abhiyan: Catch the Rain (Recharge Structures)
- **Publisher:** Ministry of Jal Shakti, Govt. of India
- **URL:** `https://jsactr.mowr.gov.in/` | `https://data.gov.in/`
- **Access Method:** Portal (`<urlopen error timed out>` on 2026-11-26).
- **Login / Captcha / API Key:** Public summary dashboards; individual geotagged assets sit in restricted departmental MIS / Bhuvan GIS.
- **Licence / Terms:** Government of India Public Sector Data.
- **What It Contains:** Aggregate district/block counts of water harvesting and recharge interventions.
- **Granularity:** District/Block aggregates only (**no public lat/lon or commissioning year per structure**).
- **Earliest & Latest Date Received:** **0 structure-level rows available in open data**.
- **Caveats:** Cannot be spatially joined to individual wells without fabricating coordinates, which is strictly prohibited by Project Rule 1.
