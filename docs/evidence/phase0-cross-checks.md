# Phase 0 Evidence: Data Cross-Checks & Anomaly Audit

**Date Captured:** 2026-11-26
**Source Inspected:** `data/raw/groundwater/CGWB_data_wide.csv` (2,510 Karnataka rows) & `data/raw/rainfall/imd_karnataka_district_rainfall.json`

## 1. Coordinate & Station Integrity Checks (CGWB)
- **Total Karnataka station rows:** 2510
- **Duplicate station IDs (`WLCODE`):** 0
- **Same-coordinate pairs with different IDs:** 147
  - Coord `(12.85833, 77.59167)`: [('W24240', 'Bangalore', 'Dug Well'), ('W05499', 'Bangalore', 'Dug Well')]
  - Coord `(13.25, 77.7)`: [('W31054', 'Bangalore Rural', 'Dug Well'), ('W05489', 'Bangalore Rural', 'Dug Well')]
  - Coord `(13.40694, 77.53167)`: [('W24459', 'Bangalore Rural', 'Dug Well'), ('W06408', 'Bangalore Rural', 'Dug Well')]
  - Coord `(15.575, 74.575)`: [('W24913', 'Belgaum', 'Dug Well'), ('W06121', 'Belgaum', 'Bore Well')]
  - Coord `(15.85, 75.11667)`: [('W24960', 'Belgaum', 'Dug Well'), ('W06124', 'Belgaum', 'Dug Well')]
- **Out-of-bounds / invalid coordinates (outside Lat 11.5–18.5, Lon 74.0–78.6):** 0

## 2. Impossible & Suspicious Value Checks (CGWB)
- **Negative depths (`< 0 m bgl`, artesian/flowing or datum error):** 55
  - `('W05490', 'Bangalore Rural', 'Aug 2005', -0.7)`
  - `('W05629', 'Chikkaballapura', 'Aug 2005', -0.7)`
  - `('W05629', 'Chikkaballapura', 'Nov 2005', -0.7)`
  - `('W05964', 'Chikkaballapura', 'Nov 2005', -1.06)`
  - `('W05634', 'Chikkaballapura', 'Nov 2005', -0.95)`
  - `('W06295', 'Chikkaballapura', 'Nov 2005', -1.02)`
  - `('W05631', 'Chikkaballapura', 'Nov 2005', -1.1)`
  - `('W05836', 'Chikmagalur', 'Nov 2005', -1.0)`
  - `('W06182', 'Chikmagalur', 'Nov 2005', -0.7)`
  - `('W05321', 'Chikmagalur', 'Nov 2005', -0.7)`
- **Absurdly deep readings (`> 150 m bgl`):** 0
- **Long runs of identical values (>= 6 consecutive quarters):** 193
  - `('W05695', 'Bagalkot', 13.66, 'Aug 2005', 'Jan 2007')`
  - `('W05695', 'Bagalkot', 13.66, 'May 2013', 'Aug 2014')`
  - `('W06402', 'Bagalkot', 9.07, 'Nov 2005', 'May 2007')`
  - `('W06399', 'Bagalkot', 8.89, 'Aug 2005', 'May 2007')`
  - `('W05701', 'Bagalkot', 11.62, 'Aug 2005', 'Jan 2007')`
  - `('W05701', 'Bagalkot', 12.25, 'Jan 2014', 'May 2015')`
  - `('W05696', 'Bagalkot', 59.3, 'May 2011', 'May 2014')`
  - `('W05226', 'Bagalkot', 11.58, 'Nov 2005', 'May 2007')`
  - `('W18660', 'Bagalkot', 9.3, 'May 2006', 'Aug 2007')`
  - `('W18660', 'Bagalkot', 9.3, 'May 2012', 'Nov 2013')`

## 3. Rainfall Source Overlap & Consistency Check
- **Local rainfall files available:** 1 (`imd_karnataka_district_rainfall.json`, 27 districts, 2004–2010).
- **Overlap status:** Only one downloaded rainfall dataset is currently present locally, so direct 2-source monthly rainfall cross-correlation (e.g., IMD District vs IMD Gridded 0.25° or KSNDMC) cannot be computed until a second rainfall source is manually downloaded into `data/raw/rainfall/`.
- **Internal IMD JSON check (sum of 12 months vs `Annual Total` > 0.5 mm diff):** 0 mismatches found.
