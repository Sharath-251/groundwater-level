# Phase 0 Evidence: Data Discovery & Source Validation

**Date Captured:** 2026-11-26

---

## 1. CGWB Groundwater Raw Dataset (`data/raw/groundwater/CGWB_data_wide.csv`)

**Command:**
```powershell
python -c "import csv; f=open('data/raw/groundwater/CGWB_data_wide.csv', encoding='utf-8', errors='ignore'); r=csv.reader(f); h=next(r); print('Columns:', h[:10], '...', h[-3:]); rows=[next(r) for _ in range(3)]; print('First 3 rows (first 10 cols):', [row[:10] for row in rows])"
```

**Observed Output:**
```text
Columns: ['', 'STATE', 'DISTRICT', 'LAT', 'LON', 'SITE_TYPE', 'WLCODE', 'May 1996', 'Aug 1996', 'Nov 1996'] ... ['Aug 2016', 'Nov 2016', 'Jan 2017']
First 3 rows (first 10 cols): [['1', 'TG', 'Adilabad', '19.08722222', '78.33611111', 'Dug Well', 'W26026', 'NA', 'NA', 'NA'], ['2', 'TG', 'Adilabad', '19.08777778', '78.40111111', 'Dug Well', 'W26027', 'NA', 'NA', 'NA'], ['3', 'TG', 'Adilabad', '19.17055556', '77.93361111', 'Dug Well', 'W26044', 'NA', 'NA', 'NA']]
```

---

## 2. District & Well Coverage (`scripts/analyze_districts.py`)

**Command:**
```powershell
python scripts/analyze_districts.py
```

**Observed Output:**
```text
CGWB Districts in Karnataka: 30, Total Wells: 2510
CGWB Time columns start: May 1996, end: Jan 2017
  Bagalkot: 64 wells, latest: Nov 2016
  Bangalore: 67 wells, latest: Nov 2016
  Bangalore Rural: 39 wells, latest: Nov 2016
  Belgaum: 150 wells, latest: Nov 2016
  Bellary: 81 wells, latest: Nov 2016
  Bidar: 76 wells, latest: Nov 2016
  Bijapur: 115 wells, latest: Nov 2016
  Chamrajnagar: 51 wells, latest: Nov 2016
  Chikkaballapura: 63 wells, latest: Nov 2016
  Chikmagalur: 105 wells, latest: Nov 2016
  Chitradurga: 83 wells, latest: Nov 2016
  Dakshina Kannada: 114 wells, latest: Nov 2016
  Davanagere: 89 wells, latest: Nov 2016
  Dharwad: 52 wells, latest: Nov 2016
  Gadag: 43 wells, latest: Nov 2016
  Gulbarga: 122 wells, latest: Nov 2016
  Hassan: 126 wells, latest: Nov 2016
  Haveri: 63 wells, latest: Nov 2016
  Kodagu: 91 wells, latest: Nov 2016
  Kolar: 78 wells, latest: Nov 2016
  Koppal: 56 wells, latest: Nov 2016
  Mandya: 81 wells, latest: Nov 2016
  Mysore: 96 wells, latest: Nov 2016
  Raichur: 84 wells, latest: Nov 2016
  Ramanagara: 65 wells, latest: Nov 2016
  Shimoga: 94 wells, latest: Nov 2016
  Tumkur: 139 wells, latest: Nov 2016
  Udupi: 75 wells, latest: Nov 2016
  Uttara Kannada: 99 wells, latest: Nov 2016
  Yadgir: 49 wells, latest: Nov 2016

IMD Districts in JSON: 27
  Bagalkote: 7 records, years 2004 - 2010
  Bangalore Rural: 7 records, years 2004 - 2010
  Bangalore Urban: 7 records, years 2004 - 2010
  Belgam: 7 records, years 2004 - 2010
  Bellary: 7 records, years 2004 - 2010
  Bidar: 7 records, years 2004 - 2010
  Bijapur: 7 records, years 2004 - 2010
  Chamarajanagar: 7 records, years 2004 - 2010
  Chikmagalur: 7 records, years 2004 - 2010
  Chitradurga: 7 records, years 2004 - 2010
  Dakshin Kannada: 7 records, years 2004 - 2010
  Davangere: 7 records, years 2004 - 2010
  Dharwad: 7 records, years 2004 - 2010
  Gadag: 7 records, years 2004 - 2010
  Gulbarga: 7 records, years 2004 - 2010
  Hassan: 7 records, years 2004 - 2010
  Haveri: 7 records, years 2004 - 2010
  Kodagu: 7 records, years 2004 - 2010
  Kolar: 7 records, years 2004 - 2010
  Koppal: 7 records, years 2004 - 2010
  Mandya: 7 records, years 2004 - 2010
  Mysore: 7 records, years 2004 - 2010
  Raichur: 7 records, years 2004 - 2010
  Shimoga: 7 records, years 2004 - 2010
  Tumkur: 7 records, years 2004 - 2010
  Udupi: 7 records, years 2004 - 2010
  Uttar Kannada: 7 records, years 2004 - 2010
```

---

## 3. IMD Rainfall Raw Dataset (`data/raw/rainfall/imd_karnataka_district_rainfall.json`)

**Command:**
```powershell
python -c "import json; d=json.load(open('data/raw/rainfall/imd_karnataka_district_rainfall.json', encoding='utf-8')); k=list(d.keys())[0]; print('First district:', k, 'Record count:', len(d[k]), 'First record:', d[k][0])"
```

**Observed Output:**
```text
First district: Bagalkote Record count: 7 First record: {'year': 2004, 'data': {'State': 'Karnataka', 'District': 'Bagalkote', 'Year': '2004', 'January': '1.8', 'February': '0', 'March': '0', 'April': '11.6', 'May': '103.9', 'June': '123.9', 'July': '75.2', 'August': '32.8', 'September': '142.9', 'October': '57.4', 'November': '0.6', 'December': '0', 'Annual Total': '550.1'}}
```

---

## 4. Codebase Lint Verification

**Command:**
```powershell
npm run lint
```

**Observed Output:**
```text
> groundwater-trend-dashboard@1.0.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 219ms on 14 files with 116 rules using 4 threads.
```
