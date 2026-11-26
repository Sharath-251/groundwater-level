# Phase 1 Evidence: Data Pipeline, Spot-Checks & 3-Pass Verification

**Date Captured:** 2026-11-26
**Pipeline Script:** `scripts/prepare_data.py`

---

## 1. Pass 1: Pipeline Execution & Output Sizes

**Command:**
```powershell
.\.venv\Scripts\python.exe scripts\prepare_data.py
```
**Observed Output:**
```text
Pipeline complete: 2510 wells across 30 districts.
```

**Output File Sizes (`public/data/`):**
- `wells.geojson`: **482,805 bytes** (< 500 KB target)
- Largest district JSON (`belagavi.json`): **240,747 bytes** (< 500 KB target)
- Excel workbook (`data/processed/karnataka_groundwater_clean.xlsx`): generated with sheets `District_Summary`, `Well_Trends`, `Pre_Post_Monsoon`
- QGIS GeoJSON (`data/processed/karnataka_wells_qgis.geojson`): generated in EPSG:4326

---

## 2. Pytest Suite (`tests/test_prepare_data.py`)

**Command:**
```powershell
.\.venv\Scripts\pytest.exe -v
```
**Observed Output:**
```text
============================= 4 passed in 2.31s ==============================
```

---

## 3. Pass 2: 5-Value Spot-Check (Raw CSV vs Output JSON) & Independent Slope Recomputation

**5 Random `(well, month)` Spot-Checks (`seed=42`):**
| Well ID | District Slug | Date | Raw CSV (`m bgl`) | Output JSON (`d`) | Flag |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `W05292` | `bidar` | `2013-08` | `4.55` | `4.55` | `none` |
| `W24770` | `ballari` | `2015-01` | `4.70` | `4.7` | `none` |
| `W24642` | `shivamogga` | `2015-08` | `1.28` | `1.28` | `none` |
| `W06394` | `uttara-kannada` | `2005-01` | `6.09` | `6.09` | `none` |
| `W06334` | `mandya` | `2007-01` | `0.83` | `0.83` | `none` |

**Independent Pairwise Median Slope Verification (pure Python `statistics.median` vs `scipy.stats.theilslopes`):**
- `W21196`: pipeline=`-0.1176`, independent=`-0.1176`
- `W05482`: pipeline=`-0.0012`, independent=`-0.0012`
- `W05224`: pipeline=`-0.2179`, independent=`-0.2179`
- `W05694`: pipeline=`-0.0303`, independent=`-0.0303`
- `W05695`: pipeline=`0.2672`, independent=`0.2672`

---

## 4. Pass 3: Try-to-Break Checks
- **Missing district (`vijayanagara`):** `verdict: "none"`, `wells: 0` (handled gracefully without fabrication).
- **Negative depth (`W05490`, `2005-08`, `-0.7 m bgl`):** Retained with `'f': 'negative_depth'` and excluded from Theil-Sen slope calculation (`55` total flagged negative observations across KA).
- **Final-column reporting gap (`chitradurga`):** `latestGroundwaterDate: "2016-11"` (accurately reflects 0 readings in `Jan 2017`).
