import csv
import json
from collections import defaultdict, Counter

gw_path = 'data/raw/groundwater/CGWB_data_wide.csv'
rain_path = 'data/raw/rainfall/imd_karnataka_district_rainfall.json'

# 1. Coverage Matrix & Cross-Checks on CGWB_data_wide.csv
with open(gw_path, 'r', encoding='utf-8', errors='ignore') as f:
    reader = csv.reader(f)
    header = next(reader)
    time_cols = header[7:]
    years = sorted(list(set(c.strip().split(' ')[1] for c in time_cols if len(c.strip().split(' ')) == 2)))

    ka_rows = []
    for row in reader:
        if len(row) > 6 and row[1].strip() == 'KA':
            ka_rows.append(row)

print(f"Total KA rows in CGWB_data_wide.csv: {len(ka_rows)}")
print(f"Years in CGWB header: {years[0]} to {years[-1]} ({len(years)} years)")

# District x Year readings count (wells with >=1 valid reading in that year)
dist_year_wells = defaultdict(lambda: defaultdict(int))
wlcodes = Counter()
coords_to_ids = defaultdict(list)
out_of_bounds = []
negative_vals = []
absurd_high_vals = []
identical_runs = []

# Karnataka approx bounding box: Lat 11.5 to 18.5, Lon 74.0 to 78.6
for row in ka_rows:
    dist = row[2].strip()
    lat_str, lon_str = row[3].strip(), row[4].strip()
    site_type = row[5].strip()
    wlcode = row[6].strip()
    wlcodes[wlcode] += 1

    try:
        lat = float(lat_str)
        lon = float(lon_str)
        coords_to_ids[(round(lat, 5), round(lon, 5))].append((wlcode, dist, site_type))
        if not (11.5 <= lat <= 18.5 and 74.0 <= lon <= 78.6):
            out_of_bounds.append((wlcode, dist, lat, lon))
    except ValueError:
        out_of_bounds.append((wlcode, dist, lat_str, lon_str))

    # Track readings per year and anomalies
    year_has_reading = set()
    numeric_series = []
    for idx, col_name in enumerate(time_cols):
        val_str = row[idx + 7].strip() if idx + 7 < len(row) else ''
        if val_str and val_str not in ('NA', '-', ''):
            try:
                val = float(val_str)
                y = col_name.strip().split(' ')[1]
                year_has_reading.add(y)
                numeric_series.append((col_name.strip(), val))
                if val < 0:
                    negative_vals.append((wlcode, dist, col_name.strip(), val))
                elif val > 150:
                    absurd_high_vals.append((wlcode, dist, col_name.strip(), val))
            except ValueError:
                pass

    for y in year_has_reading:
        dist_year_wells[dist][y] += 1

    # Check long runs of identical values (>= 6 consecutive readings)
    if len(numeric_series) >= 6:
        run_len = 1
        for i in range(1, len(numeric_series)):
            if numeric_series[i][1] == numeric_series[i-1][1]:
                run_len += 1
                if run_len == 6:
                    identical_runs.append((wlcode, dist, numeric_series[i][1], numeric_series[i-5][0], numeric_series[i][0]))
            else:
                run_len = 1

# Save coverage matrix CSV
with open('docs/evidence/phase0-coverage-matrix.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(['CGWB_District'] + [f'GW_{y}' for y in years])
    for dist in sorted(dist_year_wells.keys()):
        writer.writerow([dist] + [dist_year_wells[dist][y] for y in years])

dup_wlcodes = {k: v for k, v in wlcodes.items() if v > 1}
same_coord_diff_ids = {k: v for k, v in coords_to_ids.items() if len(v) > 1}

print(f"Duplicate WLCODEs in KA: {len(dup_wlcodes)}")
print(f"Same-coordinate pairs with multiple stations: {len(same_coord_diff_ids)}")
print(f"Out-of-bounds/invalid coordinates: {len(out_of_bounds)}")
print(f"Negative depth values (< 0 m bgl): {len(negative_vals)}")
print(f"Absurdly high depth values (> 150 m bgl): {len(absurd_high_vals)}")
print(f"Stations with >=6 identical consecutive readings: {len(identical_runs)}")

# Write cross-check details
with open('docs/evidence/phase0-cross-checks.md', 'w', encoding='utf-8') as f:
    f.write("# Phase 0 Evidence: Data Cross-Checks & Anomaly Audit\n\n")
    f.write("**Date Captured:** 2026-11-26\n")
    f.write("**Source Inspected:** `data/raw/groundwater/CGWB_data_wide.csv` (2,510 Karnataka rows) & `data/raw/rainfall/imd_karnataka_district_rainfall.json`\n\n")
    f.write("## 1. Coordinate & Station Integrity Checks (CGWB)\n")
    f.write(f"- **Total Karnataka station rows:** {len(ka_rows)}\n")
    f.write(f"- **Duplicate station IDs (`WLCODE`):** {len(dup_wlcodes)}\n")
    if dup_wlcodes:
        f.write(f"  - Examples: {list(dup_wlcodes.items())[:5]}\n")
    f.write(f"- **Same-coordinate pairs with different IDs:** {len(same_coord_diff_ids)}\n")
    for coord, entries in list(same_coord_diff_ids.items())[:5]:
        f.write(f"  - Coord `{coord}`: {entries}\n")
    f.write(f"- **Out-of-bounds / invalid coordinates (outside Lat 11.5–18.5, Lon 74.0–78.6):** {len(out_of_bounds)}\n")
    for ex in out_of_bounds[:10]:
        f.write(f"  - `{ex}`\n")
    f.write("\n## 2. Impossible & Suspicious Value Checks (CGWB)\n")
    f.write(f"- **Negative depths (`< 0 m bgl`, artesian/flowing or datum error):** {len(negative_vals)}\n")
    for ex in negative_vals[:10]:
        f.write(f"  - `{ex}`\n")
    f.write(f"- **Absurdly deep readings (`> 150 m bgl`):** {len(absurd_high_vals)}\n")
    for ex in absurd_high_vals[:10]:
        f.write(f"  - `{ex}`\n")
    f.write(f"- **Long runs of identical values (>= 6 consecutive quarters):** {len(identical_runs)}\n")
    for ex in identical_runs[:10]:
        f.write(f"  - `{ex}`\n")

    # 3. Rainfall overlap / comparison check
    with open(rain_path, 'r', encoding='utf-8') as rf:
        rain_data = json.load(rf)
    f.write("\n## 3. Rainfall Source Overlap & Consistency Check\n")
    f.write(f"- **Local rainfall files available:** 1 (`imd_karnataka_district_rainfall.json`, 27 districts, 2004–2010).\n")
    f.write("- **Overlap status:** Only one downloaded rainfall dataset is currently present locally, so direct 2-source monthly rainfall cross-correlation (e.g., IMD District vs IMD Gridded 0.25° or KSNDMC) cannot be computed until a second rainfall source is manually downloaded into `data/raw/rainfall/`.\n")
    # Check internal consistency of IMD JSON: sum of 12 months vs Annual Total
    mismatches = []
    months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    for dist, recs in rain_data.items():
        for rec in recs:
            d = rec.get('data', {})
            try:
                msum = sum(float(d.get(m, 0) or 0) for m in months)
                ann = float(d.get('Annual Total', 0) or 0)
                if abs(msum - ann) > 0.5:
                    mismatches.append((dist, rec.get('year'), round(msum, 2), ann))
            except ValueError:
                pass
    f.write(f"- **Internal IMD JSON check (sum of 12 months vs `Annual Total` > 0.5 mm diff):** {len(mismatches)} mismatches found.\n")
    for m in mismatches[:5]:
        f.write(f"  - `{m}`\n")

print("Saved docs/evidence/phase0-coverage-matrix.csv and docs/evidence/phase0-cross-checks.md")
