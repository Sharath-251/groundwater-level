# Phase 0 Data Plan, Risk Register & Decision Memo

All findings below are grounded in saved evidence in `docs/evidence/`.

---

## 1. Coverage Matrix Summary (from [phase0-coverage-matrix.csv](evidence/phase0-coverage-matrix.csv))
- **Groundwater (`CGWB_data_wide.csv`):** 2,510 Karnataka wells across **30 of 31 districts** spanning **1996–2017** (22 years).
  - **Thin/Gap Districts:** `Vijayanagara` has **0** dedicated rows (carved from Ballari in 2021). `Chitradurga` drops to **0** readings in `Jan 2017` (despite 51 active wells in 2016). `Bangalore Rural` (14–25 wells/yr) and `Chamrajnagar` (14–42 wells/yr) are thinner than `Belgaum` (74–121 wells/yr) or `Tumkur` (up to 139 wells).
  - **Gap Years:** `1996–1998` and `2003` show noticeable dips in active reporting wells across multiple districts; `2017` only contains the single `Jan 2017` column (partial year).
- **Rainfall (`imd_karnataka_district_rainfall.json`):** 27 historical districts, **2004–2010** only (7 years). `Chikkaballapura`, `Ramanagara`, `Yadgir`, and `Vijayanagara` are absent as separate keys.
- **Recharge Structures:** **0** geotagged structure-level rows in open data across all 31 districts.

---

## 2. Risk Register (Top 10 Risks)

| # | Risk | Likelihood | Impact | Mitigation |
| :-: | :--- | :---: | :---: | :--- |
| 1 | **Measuring-point offset / negative depths** (`-0.7 m bgl` appears 22× in KA: [phase0-skeptical-tests.md](evidence/phase0-skeptical-tests.md)) | High | High | Flag all `< 0` readings in `prepare_data.py` and exclude from trend fits unless verified; document in quality report. |
| 2 | **Stuck/identical consecutive readings** (193 wells have `>= 6` identical quarters: [phase0-cross-checks.md](evidence/phase0-cross-checks.md)) | High | Medium | Flag `>= 6` identical runs in quality report so flat-lined sensors do not bias Theil-Sen slopes to `0.0`. |
| 3 | **District boundary bifurcations** (2007/2009/2021 splits create missing keys in IMD 2004–2010 JSON: [phase0-identity-map.md](evidence/phase0-identity-map.md)) | High | High | Use IMD 0.25° gridded NetCDF spatially joined to well coordinates, or explicitly display `"No district-level rainfall"` / parent-district caveat. |
| 4 | **Stale temporal window** (local CGWB ends Jan 2017; IMD JSON ends 2010, vs today 2026-11-26) | High | High | Clearly display exact date range & last-updated date on every chart/map; provide manual acquisition steps for 2017–2026 exports. |
| 5 | **Final-year reporting lag** (`Chitradurga` has 0 wells in Jan 2017: [phase0-skeptical-tests.md](evidence/phase0-skeptical-tests.md)) | High | Medium | Truncate or mark incomplete endpoint years; require `>= 60%` expected readings over `>= 5` years for trend calculation. |
| 6 | **Missing geotagged recharge structures** (0 open-data GPS points) | Certain | High | Hide recharge comparison chart and explain the open-data gap in Data & Methods; never fabricate coordinates. |
| 7 | **Co-located duplicate coordinates** (147 coordinate pairs share multiple `WLCODE`s: [phase0-cross-checks.md](evidence/phase0-cross-checks.md)) | Medium | Low | Keep distinct `WLCODE`s (often Dug Well + Bore Well pairs at different aquifer depths) and jitter/cluster on Leaflet map. |
| 8 | **Quarterly vs monthly correlation mismatch** (CGWB is Jan/May/Aug/Nov; IMD is monthly) | High | Medium | Deseasonalize (remove monthly/seasonal mean) before correlating and document lag limitations. |
| 9 | **Portal timeouts / firewall blocks** (India-WRIS & JSA timed out 2026-11-26: [phase0-source-tests.md](evidence/phase0-source-tests.md)) | High | Medium | Rely on polite manual browser downloads saved into `data/raw/` rather than brittle scrapers. |
| 10 | **Terminology / causal overclaiming** (using CGWB category words or claiming recharge causation) | Medium | High | Enforce strict copy review: never use `safe`/`critical`/`over-exploited`, show `n`, state association ≠ causation. |

---

## 3. Acquisition Plan (Manual Browser Downloads)
`data/raw/groundwater`, `data/raw/rainfall`, `data/raw/recharge`, and `data/processed` exist, `data/README.md` is populated, and `data/raw/` is in `.gitignore`. To extend beyond 2010 (rainfall) and Jan 2017 (groundwater):

1. **India-WRIS Groundwater (2017–2026):**
   - **Page:** `https://indiawris.gov.in/wris/#/Download`
   - **Filters:** Category `Ground Water` -> `Ground Water Level` -> Agency `CGWB` -> State `Karnataka` -> `All Districts` -> `2017` to latest
   - **File & Folder:** Save `.xlsx`/`.csv` to `data/raw/groundwater/`
2. **IMD 0.25° Daily Gridded Rainfall (2004–2024):**
   - **Page:** `https://www.imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html`
   - **Filters:** Select annual `.nc` links (`RF25_2004.nc` through `RF25_2024.nc`)
   - **File & Folder:** Save `.nc` files to `data/raw/rainfall/`
3. **KSNDMC Recent Rainfall (2024–2026):**
   - **Page:** `https://www.ksndmc.org/ReportLibrary.aspx`
   - **Filters:** `Monthly Rainfall Summary` / `Daily Rainfall Report`
   - **File & Folder:** Save `.pdf` to `data/raw/rainfall/`

---

## 4. Decision Memo

### Recommended Sources per Variable
- **Groundwater Level:** **Primary:** `CGWB_data_wide.csv` (1996–2016/2017, 2,510 Karnataka wells). **Fallback/Extension:** Manual India-WRIS WebGIS export (2017–2026).
- **Rainfall:** **Primary (if downloaded):** IMD 0.25° Gridded NetCDF (covers all 31 districts uniformly, eliminates post-2007 district split gaps). **Current Local Fallback:** `imd_karnataka_district_rainfall.json` (2004–2010, 27 historical districts).
- **Recharge Structures:** **None in open data** (skip spatial linkage; document absence).

### Per-District Verdict (Current Local Data)
- **Good (26 districts, overlapping GW + Rain 2004–2010):** Bagalkote, Ballari, Belagavi, Bengaluru Rural, Bengaluru Urban, Bidar, Chamarajanagara, Chikkamagaluru, Chitradurga (note Jan 2017 GW gap), Dakshina Kannada, Davanagere, Dharwad, Gadag, Hassan, Haveri, Kalaburagi, Kodagu, Kolar, Koppal, Mandya, Mysuru, Raichur, Shivamogga, Tumakuru, Udupi, Uttara Kannada, Vijayapura (27 total including Chitradurga).
- **Thin (3 districts — GW present, own-district IMD 2004–2010 rainfall missing due to post-2007 creation):** Chikkaballapura, Ramanagara, Yadgir.
- **None (1 district — carved in 2021):** Vijayanagara (all historical wells sit under Ballari).

### What the Dashboard Can & Cannot Claim
- **Can claim:** Observed multi-year seasonal and long-term depth-to-water patterns (`m bgl`) across CGWB wells; deseasonalized association with regional rainfall (`mm`) with sample size `n` stated; transparent data gaps.
- **Cannot claim:** Causation by recharge structures; current 2026 groundwater status (unless 2017–2026 exports are added); official CGWB block categorization (`safe`, `critical`, `over-exploited`).

### Open Questions for You
1. Do you want to proceed directly to **Phase 1** using the currently verified `data/raw/` files (`CGWB_data_wide.csv` 1996–2017 + `imd_karnataka_district_rainfall.json` 2004–2010), or pause for you to manually download IMD `.nc` / India-WRIS 2017–2026 files first?
2. Per Rule 7, may I install `pandas`, `scipy`, `openpyxl` (for Excel `.xlsx` export), and `pytest` inside a local `.venv` when we begin Phase 1?
