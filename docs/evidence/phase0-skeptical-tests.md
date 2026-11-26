# Phase 0 Evidence: Skeptical Reviewer Challenges & Cheap Tests

**Date Captured:** 2026-11-26

## 5 Ways This Data Plan Could Be Wrong
1. **CGWB negative depths (`-0.7 m bgl`) might be unsubtracted Measuring Point (MP) heights or sentinel codes**, not true artesian water levels.
2. **District completeness in the final year (`Jan 2017`) may drop to zero** for entire districts due to reporting lag, biasing recent trend endpoints.
3. **Bifurcated districts (`Chikkaballapura`, `Ramanagara`, `Yadgir`, `Vijayanagara`)** silently inherit parent-district rainfall in 2004–2010 if mapped naively, introducing spatial error (e.g., coastal vs plateau or Kolar vs Chikkaballapura gradients).
4. **Identical consecutive readings (`>= 6` quarters in 193 wells)** may represent stuck sensors, copied manual logs, or dry-well bottom readings, artificially flattening Theil-Sen slopes to `0.0`.
5. **Quarterly CGWB soundings (Jan, May, Aug, Nov)** miss peak monsoon/summer extremes compared to daily telemetric piezometers, so correlating quarterly depth with single-month rainfall ignores 2-month infiltration lag.

---

## 2 Cheapest Empirical Tests Executed

### Test 1: Final-Column Reporting Dropoff (`Jan 2017` in `CGWB_data_wide.csv`)
**Command:**
```powershell
python -c "import csv; r=csv.reader(open('data/raw/groundwater/CGWB_data_wide.csv', encoding='utf-8', errors='ignore')); h=next(r); d={}; [d.__setitem__(row[2].strip(), d.get(row[2].strip(),0)+(1 if row[-1].strip() not in ('NA','-','') else 0)) for row in r if len(row)>6 and row[1].strip()=='KA']; print([k for k,v in d.items() if v==0])"
```
**Observed Output:**
```text
Skeptical Test 1 - Districts with 0 readings in Jan 2017: ['Chitradurga']
```
**Finding:** Confirmed! `Chitradurga` has `0` readings in `Jan 2017` (despite having 51 wells in 2016). Any pipeline assuming `Jan 2017` is complete across Karnataka would misreport Chitradurga.

### Test 2: Negative Depth Distribution (`< 0 m bgl` in `CGWB_data_wide.csv`)
**Command:**
```powershell
python -c "import csv; r=csv.reader(open('data/raw/groundwater/CGWB_data_wide.csv', encoding='utf-8', errors='ignore')); h=next(r); nc={}; [nc.__setitem__(float(v), nc.get(float(v),0)+1) for row in r if len(row)>6 and row[1].strip()=='KA' for v in row[7:] if v.strip() not in ('NA','-','') and float(v)<0]; print(sorted(nc.items()))"
```
**Observed Output:**
```text
Skeptical Test 2 - Negative value distribution in KA: [(-1.65, 1), (-1.1, 1), (-1.06, 1), (-1.05, 1), (-1.04, 1), (-1.02, 1), (-1.0, 2), (-0.95, 2), (-0.94, 1), (-0.85, 1), (-0.82, 1), (-0.8, 1), (-0.73, 1), (-0.7, 22), (-0.67, 1), (-0.6, 3), (-0.52, 1), (-0.49, 1), (-0.3, 1), (-0.28, 1), (-0.24, 1), (-0.21, 1), (-0.2, 1), (-0.16, 1), (-0.15, 1), (-0.14, 1), (-0.1, 1), (-0.08, 1), (-0.07, 1), (-0.03, 1)]
```
**Finding:** Confirmed! `-0.7` occurs **22 times out of 55 negative readings** across multiple districts (Bangalore Rural, Chikkaballapura, Chikmagalur), strongly suggesting an unadjusted 0.70 m measuring-point (parapet) offset when water is at ground level. Phase 1 must **flag** all negative depths rather than silently deleting or treating them as valid without warning.
