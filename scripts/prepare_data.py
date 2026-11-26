"""
Phase 1 Data Pipeline for Karnataka Groundwater Trend Dashboard.
Rebuilds all web JSON/GeoJSON, Excel (.xlsx), QGIS GeoJSON, and quality reports from data/raw/.
"""
import json
import os
from pathlib import Path
import numpy as np
import pandas as pd
from scipy.stats import theilslopes, pearsonr

ROOT = Path(__file__).resolve().parent.parent
GW_RAW = ROOT / "data" / "raw" / "groundwater" / "CGWB_data_wide.csv"
RAIN_RAW = ROOT / "data" / "raw" / "rainfall" / "imd_karnataka_district_rainfall.json"
MAPPING_PATH = ROOT / "data" / "processed" / "district_mapping.json"

OUT_PUBLIC_DATA = ROOT / "public" / "data"
OUT_DISTRICTS_DIR = OUT_PUBLIC_DATA / "districts"
OUT_PROCESSED = ROOT / "data" / "processed"

MONTH_MAP = {"Jan": "01", "May": "05", "Aug": "08", "Nov": "11"}
MONTH_FULL_TO_NUM = {
    "January": "01", "February": "02", "March": "03", "April": "04",
    "May": "05", "June": "06", "July": "07", "August": "08",
    "September": "09", "October": "10", "November": "11", "December": "12"
}
LAT_MIN, LAT_MAX = 11.5, 18.5
LON_MIN, LON_MAX = 74.0, 78.6
MIN_TREND_YEARS = 5.0
MIN_TREND_COVERAGE = 0.60
SLOPE_STABLE_THRESHOLD = 0.05  # m/yr


def load_mapping():
    with open(MAPPING_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)["districts"]
    cgwb_to_canon = {}
    imd_to_canon = {}
    for d in data:
        for name in d["cgwb"]:
            cgwb_to_canon[name] = d["slug"]
        for name in d["imd"]:
            imd_to_canon[name] = d["slug"]
    return data, cgwb_to_canon, imd_to_canon


def load_rainfall(imd_to_canon):
    with open(RAIN_RAW, "r", encoding="utf-8") as f:
        raw = json.load(f)
    rows = []
    for raw_dist, recs in raw.items():
        slug = imd_to_canon.get(raw_dist)
        if not slug:
            continue
        for rec in recs:
            yr = str(rec.get("year"))
            d = rec.get("data", {})
            for m_full, m_num in MONTH_FULL_TO_NUM.items():
                val_str = d.get(m_full)
                if val_str is not None and str(val_str).strip() != "":
                    try:
                        rows.append({
                            "district_slug": slug,
                            "date": f"{yr}-{m_num}",
                            "year": int(yr),
                            "month": int(m_num),
                            "rainfall_mm": round(float(val_str), 1)
                        })
                    except ValueError:
                        pass
    return pd.DataFrame(rows)


def compute_well_trend(dates_yr, depths_valid):
    """Compute Theil-Sen slope (m/yr) requiring >=5 years span and >=60% expected quarterly readings."""
    n = len(depths_valid)
    if n < 12:
        return None, "insufficient data", n
    span = float(max(dates_yr) - min(dates_yr))
    if span < MIN_TREND_YEARS:
        return None, "insufficient data", n
    expected = int(round(span * 4.0)) + 1
    if (n / expected) < MIN_TREND_COVERAGE:
        return None, "insufficient data", n
    res = theilslopes(depths_valid, dates_yr, 0.95)
    slope = round(float(res.slope), 4)
    if slope > SLOPE_STABLE_THRESHOLD:
        label = "falling"   # positive depth slope = deeper water table
    elif slope < -SLOPE_STABLE_THRESHOLD:
        label = "rising"    # negative depth slope = shallower water table
    else:
        label = "stable"
    return slope, label, n


def detect_flatline_indices(values, min_run=6):
    flagged = set()
    if len(values) < min_run:
        return flagged
    run_start = 0
    for i in range(1, len(values) + 1):
        if i == len(values) or values[i] != values[run_start]:
            if (i - run_start) >= min_run:
                for k in range(run_start, i):
                    flagged.add(k)
            run_start = i
    return flagged


def run_pipeline(gw_path=GW_RAW, rain_path=RAIN_RAW):
    OUT_DISTRICTS_DIR.mkdir(parents=True, exist_ok=True)
    OUT_PROCESSED.mkdir(parents=True, exist_ok=True)

    canon_list, cgwb_to_canon, imd_to_canon = load_mapping()
    rain_df = load_rainfall(imd_to_canon) if Path(rain_path).exists() else pd.DataFrame()
    rain_lookup = {}
    if not rain_df.empty:
        for _, r in rain_df.iterrows():
            rain_lookup[(r["district_slug"], r["date"])] = r["rainfall_mm"]

    df_raw = pd.read_csv(gw_path, low_memory=False)
    total_rows_raw = len(df_raw)
    df_ka = df_raw[df_raw["STATE"].astype(str).str.strip() == "KA"].copy()
    ka_rows_in = len(df_ka)

    dropped_log = []
    # Check exact duplicate WLCODE
    dup_mask = df_ka.duplicated(subset=["WLCODE"], keep="first")
    for _, row in df_ka[dup_mask].iterrows():
        dropped_log.append({"wlcode": row["WLCODE"], "reason": "duplicate_wlcode"})
    df_ka = df_ka[~dup_mask].copy()

    # Validate coordinates and district mapping
    valid_rows = []
    for _, row in df_ka.iterrows():
        wlcode = str(row["WLCODE"]).strip()
        raw_dist = str(row["DISTRICT"]).strip()
        slug = cgwb_to_canon.get(raw_dist)
        if not slug:
            dropped_log.append({"wlcode": wlcode, "reason": f"unmapped_district:{raw_dist}"})
            continue
        try:
            lat = float(row["LAT"])
            lon = float(row["LON"])
        except (ValueError, TypeError):
            dropped_log.append({"wlcode": wlcode, "reason": "invalid_coordinates"})
            continue
        if not (LAT_MIN <= lat <= LAT_MAX and LON_MIN <= lon <= LON_MAX):
            dropped_log.append({"wlcode": wlcode, "reason": f"out_of_bounds:{lat},{lon}"})
            continue
        valid_rows.append((row, slug, round(lat, 5), round(lon, 5)))

    time_cols = [c for c in df_raw.columns[7:] if len(str(c).strip().split(" ")) == 2]
    parsed_cols = []
    for c in time_cols:
        m_str, y_str = str(c).strip().split(" ")
        m_num = MONTH_MAP.get(m_str)
        if m_num:
            yr = int(y_str)
            mo = int(m_num)
            parsed_cols.append((c, f"{yr}-{m_num}", yr + (mo - 1) / 12.0, yr, mo))

    flag_counts = {"negative_depth": 0, "absurd_depth": 0, "flatline_run": 0}
    district_wells = {d["slug"]: [] for d in canon_list}
    all_well_features = []
    qgis_features = []
    excel_well_rows = []
    excel_prepost_rows = []

    for row, slug, lat, lon in valid_rows:
        wlcode = str(row["WLCODE"]).strip()
        site_type = str(row["SITE_TYPE"]).strip() or "Observation Well"

        raw_obs = []
        for col_name, iso_date, frac_yr, yr, mo in parsed_cols:
            val = row[col_name]
            if pd.isna(val) or str(val).strip() in ("", "NA", "-"):
                continue
            try:
                depth = round(float(val), 2)
                raw_obs.append((iso_date, frac_yr, yr, mo, depth))
            except (ValueError, TypeError):
                continue

        flatline_idxs = detect_flatline_indices([o[4] for o in raw_obs], min_run=6)
        records = []
        valid_yr_for_trend = []
        valid_depth_for_trend = []
        by_year_q = {}

        for idx, (iso_date, frac_yr, yr, mo, depth) in enumerate(raw_obs):
            flags = []
            if depth < 0:
                flags.append("negative_depth")
                flag_counts["negative_depth"] += 1
            elif depth > 150:
                flags.append("absurd_depth")
                flag_counts["absurd_depth"] += 1
            if idx in flatline_idxs:
                flags.append("flatline_run")
                flag_counts["flatline_run"] += 1

            rain_mm = rain_lookup.get((slug, iso_date), None)
            rec = {"date": iso_date, "d": depth}
            if rain_mm is not None:
                rec["r"] = rain_mm
            if flags:
                rec["f"] = ",".join(flags)
            records.append(rec)

            if 0 <= depth <= 150:
                valid_yr_for_trend.append(frac_yr)
                valid_depth_for_trend.append(depth)
                by_year_q.setdefault(yr, {})[mo] = depth

        slope, trend_label, n_trend = compute_well_trend(valid_yr_for_trend, valid_depth_for_trend)
        latest_rec = records[-1] if records else None

        # Pre (May=5) vs Post (Nov=11) monsoon changes
        pre_post = []
        for yr in sorted(by_year_q.keys()):
            if 5 in by_year_q[yr] and 11 in by_year_q[yr]:
                chg = round(by_year_q[yr][5] - by_year_q[yr][11], 2)
                pre_post.append({"y": yr, "chg": chg})
                excel_prepost_rows.append({
                    "district_slug": slug,
                    "wlcode": wlcode,
                    "year": yr,
                    "pre_monsoon_may_m": by_year_q[yr][5],
                    "post_monsoon_nov_m": by_year_q[yr][11],
                    "seasonal_change_m": chg
                })

        well_obj = {
            "id": wlcode,
            "type": site_type,
            "lat": lat,
            "lon": lon,
            "trend": trend_label,
            "slope": slope,
            "n": n_trend,
            "latestDate": latest_rec["date"] if latest_rec else None,
            "latestDepthM": latest_rec["d"] if latest_rec else None,
            "records": records
        }
        district_wells[slug].append(well_obj)

        props_compact = {
            "id": wlcode,
            "d": slug,
            "t": site_type[0] if site_type else "O",
            "tr": trend_label,
            "sl": round(slope, 3) if slope is not None else None,
            "n": n_trend,
            "ld": latest_rec["date"] if latest_rec else None,
            "lv": latest_rec["d"] if latest_rec else None
        }
        all_well_features.append({
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [round(lon, 3), round(lat, 3)]},
            "properties": props_compact
        })
        qgis_features.append({
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [lon, lat]},
            "properties": {
                "wlcode": wlcode,
                "district_slug": slug,
                "site_type": site_type,
                "trend_label": trend_label,
                "theil_sen_slope_m_yr": slope,
                "n_valid_readings": n_trend,
                "latest_date": latest_rec["date"] if latest_rec else None,
                "latest_depth_m_bgl": latest_rec["d"] if latest_rec else None
            }
        })
        excel_well_rows.append({
            "district_slug": slug,
            "wlcode": wlcode,
            "site_type": site_type,
            "latitude": lat,
            "longitude": lon,
            "trend_label": trend_label,
            "theil_sen_slope_m_yr": slope,
            "n_valid_readings": n_trend,
            "latest_date": latest_rec["date"] if latest_rec else None,
            "latest_depth_m_bgl": latest_rec["d"] if latest_rec else None
        })

    # Write per-district JSONs & districts summary
    districts_summary = []
    excel_district_rows = []
    for d_meta in canon_list:
        slug = d_meta["slug"]
        cname = d_meta["canonical"]
        wells = district_wells[slug]
        slopes = [w["slope"] for w in wells if w["slope"] is not None]
        median_slope = round(float(np.median(slopes)), 4) if slopes else None
        latest_gw_dates = [w["latestDate"] for w in wells if w["latestDate"]]
        latest_gw = max(latest_gw_dates) if latest_gw_dates else None

        # District rainfall series
        d_rain = rain_df[rain_df["district_slug"] == slug] if not rain_df.empty else pd.DataFrame()
        rain_series = []
        latest_rain = None
        if not d_rain.empty:
            d_rain = d_rain.sort_values("date")
            rain_series = [
                {"date": r["date"], "mm": r["rainfall_mm"]}
                for _, r in d_rain.iterrows()
            ]
            latest_rain = d_rain["date"].max()

        # Deseasonalized correlation between district quarterly mean depth and district monthly rainfall
        corr_r, corr_n = None, 0
        if wells and not d_rain.empty:
            # Build (date, mean_depth) across wells in district
            obs_pairs = []
            for w in wells:
                # well quarterly means
                q_vals = {1: [], 5: [], 8: [], 11: []}
                for rec in w["records"]:
                    if 0 <= rec["d"] <= 150 and "r" in rec:
                        mo = int(rec["date"].split("-")[1])
                        q_vals[mo].append(rec["d"])
                q_means = {mo: np.mean(vs) for mo, vs in q_vals.items() if vs}
                for rec in w["records"]:
                    if 0 <= rec["d"] <= 150 and "r" in rec:
                        mo = int(rec["date"].split("-")[1])
                        if mo in q_means:
                            obs_pairs.append((rec["date"], mo, rec["d"] - q_means[mo], rec["r"]))
            if len(obs_pairs) >= 12:
                # Deseasonalize rainfall by month mean across 2004-2010
                r_by_mo = {}
                for _, mo, _, rval in obs_pairs:
                    r_by_mo.setdefault(mo, []).append(rval)
                r_means = {mo: np.mean(vs) for mo, vs in r_by_mo.items()}
                d_anom = [x[2] for x in obs_pairs]
                r_anom = [x[3] - r_means[x[1]] for x in obs_pairs]
                if np.std(d_anom) > 0 and np.std(r_anom) > 0:
                    r_val, _ = pearsonr(d_anom, r_anom)
                    corr_r = round(float(r_val), 3)
                    corr_n = len(obs_pairs)

        # Pre-post district annual summary
        d_prepost_df = pd.DataFrame([r for r in excel_prepost_rows if r["district_slug"] == slug])
        prepost_summary = []
        if not d_prepost_df.empty:
            grp = d_prepost_df.groupby("year")["seasonal_change_m"].agg(["median", "count"]).reset_index()
            for _, gr in grp.iterrows():
                prepost_summary.append({
                    "year": int(gr["year"]),
                    "medianChangeM": round(float(gr["median"]), 2),
                    "n": int(gr["count"])
                })

        if len(wells) == 0:
            verdict = "none"
        elif not rain_series:
            verdict = "thin"
        else:
            verdict = "good"

        summary_obj = {
            "name": cname,
            "slug": slug,
            "verdict": verdict,
            "wellCount": len(wells),
            "wellsWithTrend": len(slopes),
            "medianSlopeMYr": median_slope,
            "latestGroundwaterDate": latest_gw,
            "latestRainfallDate": latest_rain,
            "deseasonalizedCorr": corr_r,
            "deseasonalizedN": corr_n,
            "rechargeCount": 0
        }
        districts_summary.append(summary_obj)
        excel_district_rows.append(summary_obj)

        # Save district detail JSON only if wells > 0 (or save empty marker for 'none'?)
        # Prompt: "Pages get pages only for districts that have data" + districts/<slug>.json
        district_detail = {
            "meta": summary_obj,
            "sources": {
                "groundwater": "Central Ground Water Board (CGWB) via India-WRIS",
                "rainfall": "India Meteorological Department (IMD) District Monthly" if rain_series else "Missing in 2004-2010 IMD district dataset",
                "recharge": "Unavailable in open databases (0 geotagged records)"
            },
            "lastUpdated": "2026-11-26",
            "prePostMonsoon": prepost_summary,
            "rainfallMonthly": rain_series,
            "wells": wells
        }
        with open(OUT_DISTRICTS_DIR / f"{slug}.json", "w", encoding="utf-8") as f:
            json.dump(district_detail, f, separators=(",", ":"))

    # Write public/data/districts.json
    with open(OUT_PUBLIC_DATA / "districts.json", "w", encoding="utf-8") as f:
        json.dump({
            "state": "Karnataka",
            "lastUpdated": "2026-11-26",
            "sources": {
                "groundwater": "CGWB National Observation Well Network (May 1996 - Jan 2017)",
                "rainfall": "IMD District Monthly Bulletins (2004 - 2010)",
                "recharge": "Not available in open data"
            },
            "thresholds": {
                "minTrendYears": MIN_TREND_YEARS,
                "minTrendCoverage": MIN_TREND_COVERAGE,
                "stableSlopeMYr": SLOPE_STABLE_THRESHOLD
            },
            "districts": districts_summary
        }, f, indent=2)

    # Write public/data/wells.geojson (compact)
    with open(OUT_PUBLIC_DATA / "wells.geojson", "w", encoding="utf-8") as f:
        json.dump({"type": "FeatureCollection", "features": all_well_features}, f, separators=(",", ":"))

    # Write QGIS GeoJSON
    with open(OUT_PROCESSED / "karnataka_wells_qgis.geojson", "w", encoding="utf-8") as f:
        json.dump({"type": "FeatureCollection", "features": qgis_features}, f, indent=2)

    # Write Excel workbook
    with pd.ExcelWriter(OUT_PROCESSED / "karnataka_groundwater_clean.xlsx", engine="openpyxl") as writer:
        pd.DataFrame(excel_district_rows).to_excel(writer, sheet_name="District_Summary", index=False)
        pd.DataFrame(excel_well_rows).to_excel(writer, sheet_name="Well_Trends", index=False)
        pd.DataFrame(excel_prepost_rows).to_excel(writer, sheet_name="Pre_Post_Monsoon", index=False)

    # Write Data Quality Report
    with open(OUT_PROCESSED / "data_quality_report.md", "w", encoding="utf-8") as f:
        f.write("# Data Quality Report — Karnataka Groundwater Pipeline\n\n")
        f.write("**Run Date:** 2026-11-26\n")
        f.write("**Pipeline Script:** `scripts/prepare_data.py`\n\n")
        f.write("## 1. Row Counts & Filtering Summary\n")
        f.write(f"- **Total national rows in `CGWB_data_wide.csv`:** {total_rows_raw}\n")
        f.write(f"- **Karnataka (`STATE == 'KA'`) input rows:** {ka_rows_in}\n")
        f.write(f"- **Valid Karnataka stations output:** {len(valid_rows)}\n")
        f.write(f"- **Dropped rows:** {len(dropped_log)}\n\n")
        f.write("## 2. Aggregation & Matching Methods\n")
        f.write("- **Temporal aggregation:** CGWB raw series is already quarterly (`Jan`, `May`, `Aug`, `Nov`), so no sub-monthly telemetric aggregation was required.\n")
        f.write("- **Rainfall matching:** Matched by canonical `district_slug` and `YYYY-MM` against IMD 2004–2010 district monthly records. Post-2007/2009/2021 districts (`Chikkaballapura`, `Ramanagara`, `Yadgir`, `Vijayanagara`) are kept as missing rather than filled.\n")
        f.write("- **Recharge structures:** Skipped (0 geotagged public records exist).\n")
        f.write(f"- **Trend threshold:** Theil-Sen slope requires `span >= {MIN_TREND_YEARS}` years and `>= {int(MIN_TREND_COVERAGE*100)}%` expected quarterly readings (`n >= 12`), excluding flagged `<0` or `>150 m bgl` values.\n\n")
        f.write("## 3. Flagged Suspicious Observations (Retained with Flags)\n")
        for k, v in flag_counts.items():
            f.write(f"- `{k}`: **{v}** observations\n")
        f.write("\n## 4. District Coverage Summary\n")
        f.write("| District | Verdict | Wells | Wells w/ Trend | Latest GW | Latest Rain |\n")
        f.write("| :--- | :---: | :---: | :---: | :---: | :---: |\n")
        for d in districts_summary:
            f.write(f"| {d['name']} | {d['verdict']} | {d['wellCount']} | {d['wellsWithTrend']} | {d['latestGroundwaterDate'] or 'None'} | {d['latestRainfallDate'] or 'None'} |\n")

    print(f"Pipeline complete: {len(valid_rows)} wells across {sum(1 for d in districts_summary if d['wellCount']>0)} districts.")


if __name__ == "__main__":
    run_pipeline()
