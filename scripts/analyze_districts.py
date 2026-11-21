import csv
import json

# 1. Check CGWB CSV
districts_cgwb = {}
total_ka_wells = 0

with open('data/raw/groundwater/CGWB_data_wide.csv', 'r', encoding='utf-8', errors='ignore') as f:
    reader = csv.reader(f)
    header = next(reader)
    time_cols = header[7:]
    
    for row in reader:
        if len(row) > 2 and row[1] == 'KA':
            total_ka_wells += 1
            d = row[2].strip()
            
            # Find latest valid non-empty reading column
            latest_col = None
            for idx in range(len(row) - 1, 6, -1):
                val = row[idx].strip()
                if val and val not in ('NA', '-', ''):
                    latest_col = header[idx]
                    break
                    
            if d not in districts_cgwb:
                districts_cgwb[d] = {'count': 0, 'latest': latest_col}
            districts_cgwb[d]['count'] += 1
            if latest_col and (districts_cgwb[d]['latest'] is None or latest_col > districts_cgwb[d]['latest']):
                districts_cgwb[d]['latest'] = latest_col

print(f"CGWB Districts in Karnataka: {len(districts_cgwb)}, Total Wells: {total_ka_wells}")
print(f"CGWB Time columns start: {header[7]}, end: {header[-1]}")
for d, info in sorted(districts_cgwb.items()):
    print(f"  {d}: {info['count']} wells, latest: {info['latest']}")

# 2. Check IMD JSON
with open('data/raw/rainfall/imd_karnataka_district_rainfall.json', 'r', encoding='utf-8') as f:
    imd = json.load(f)

print(f"\nIMD Districts in JSON: {len(imd)}")
for d, recs in sorted(imd.items()):
    years = [int(r['year']) for r in recs if 'year' in r]
    print(f"  {d}: {len(recs)} records, years {min(years) if years else 'N/A'} - {max(years) if years else 'N/A'}")
