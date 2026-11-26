# Data Quality Report — Karnataka Groundwater Pipeline

**Run Date:** 2026-11-26
**Pipeline Script:** `scripts/prepare_data.py`

## 1. Row Counts & Filtering Summary
- **Total national rows in `CGWB_data_wide.csv`:** 28076
- **Karnataka (`STATE == 'KA'`) input rows:** 2510
- **Valid Karnataka stations output:** 2510
- **Dropped rows:** 0

## 2. Aggregation & Matching Methods
- **Temporal aggregation:** CGWB raw series is already quarterly (`Jan`, `May`, `Aug`, `Nov`), so no sub-monthly telemetric aggregation was required.
- **Rainfall matching:** Matched by canonical `district_slug` and `YYYY-MM` against IMD 2004–2010 district monthly records. Post-2007/2009/2021 districts (`Chikkaballapura`, `Ramanagara`, `Yadgir`, `Vijayanagara`) are kept as missing rather than filled.
- **Recharge structures:** Skipped (0 geotagged public records exist).
- **Trend threshold:** Theil-Sen slope requires `span >= 5.0` years and `>= 60%` expected quarterly readings (`n >= 12`), excluding flagged `<0` or `>150 m bgl` values.

## 3. Flagged Suspicious Observations (Retained with Flags)
- `negative_depth`: **55** observations
- `absurd_depth`: **0** observations
- `flatline_run`: **1964** observations

## 4. District Coverage Summary
| District | Verdict | Wells | Wells w/ Trend | Latest GW | Latest Rain |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Bagalkote | good | 64 | 36 | 2017-01 | 2010-12 |
| Ballari | good | 81 | 43 | 2017-01 | 2010-12 |
| Belagavi | good | 150 | 94 | 2017-01 | 2010-12 |
| Bengaluru Rural | good | 39 | 17 | 2017-01 | 2010-12 |
| Bengaluru Urban | good | 67 | 26 | 2017-01 | 2010-12 |
| Bidar | good | 76 | 35 | 2017-01 | 2010-12 |
| Chamarajanagara | good | 51 | 24 | 2017-01 | 2010-12 |
| Chikkaballapura | thin | 63 | 21 | 2017-01 | None |
| Chikkamagaluru | good | 105 | 42 | 2017-01 | 2010-12 |
| Chitradurga | good | 83 | 37 | 2016-11 | 2010-12 |
| Dakshina Kannada | good | 114 | 43 | 2017-01 | 2010-12 |
| Davanagere | good | 89 | 31 | 2017-01 | 2010-12 |
| Dharwad | good | 52 | 23 | 2017-01 | 2010-12 |
| Gadag | good | 43 | 24 | 2017-01 | 2010-12 |
| Hassan | good | 126 | 41 | 2017-01 | 2010-12 |
| Haveri | good | 63 | 23 | 2017-01 | 2010-12 |
| Kalaburagi | good | 122 | 75 | 2017-01 | 2010-12 |
| Kodagu | good | 91 | 36 | 2017-01 | 2010-12 |
| Kolar | good | 78 | 30 | 2017-01 | 2010-12 |
| Koppal | good | 56 | 27 | 2017-01 | 2010-12 |
| Mandya | good | 81 | 39 | 2017-01 | 2010-12 |
| Mysuru | good | 96 | 45 | 2017-01 | 2010-12 |
| Raichur | good | 84 | 34 | 2017-01 | 2010-12 |
| Ramanagara | thin | 65 | 25 | 2017-01 | None |
| Shivamogga | good | 94 | 39 | 2017-01 | 2010-12 |
| Tumakuru | good | 139 | 65 | 2017-01 | 2010-12 |
| Udupi | good | 75 | 22 | 2017-01 | 2010-12 |
| Uttara Kannada | good | 99 | 45 | 2017-01 | 2010-12 |
| Vijayanagara | none | 0 | 0 | None | None |
| Vijayapura | good | 115 | 60 | 2017-01 | 2010-12 |
| Yadgir | thin | 49 | 34 | 2017-01 | None |
