# Phase 0 Evidence: Canonical District Identity Map & Join Strategy

**Date Captured:** 2026-11-26

## 1. Join Strategy Across Datasets
1. **Groundwater Stations -> Districts:** Join on canonical district slug (`district_slug`) mapped from `CGWB_data_wide.csv` `DISTRICT` column (`STATE == 'KA'`).
2. **Rainfall (District-level, IMD JSON) -> Districts:** Join on canonical `district_slug` via explicit alias table. For districts created after 2004 (`Chikkaballapura` 2007, `Ramanagara` 2007, `Yadgir` 2009, `Vijayanagara` 2021), record historical parent-district mapping explicitly as a caveat rather than silently relabeling.
3. **Rainfall (Gridded 0.25° NetCDF, once downloaded) -> Wells:** Spatial point-in-grid-cell join using nearest 0.25° grid center (`round(lat * 4) / 4`, `round(lon * 4) / 4`), which resolves sub-district spatial variation and avoids post-2007 district boundary splits.
4. **Recharge Structures -> Wells:** Not applicable (no open geotagged structure-level dataset exists).

## 2. Canonical District Mapping & Conflicts (All 31 Districts of Karnataka)
*Note: LGD (Local Government Directory) codes are marked `unknown — verify against lgdirectory.gov.in` rather than guessed from memory.*

| Canonical Name | Canonical Slug | CGWB (`CGWB_data_wide.csv`) | IMD JSON (`imd_karnataka_district_rainfall.json`) | KSNDMC / Official | Known Conflicts / Boundary Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Bagalkote | `bagalkote` | `Bagalkot` | `Bagalkote` | Bagalkote | Spelling difference (`-kot` vs `-kote`) |
| Ballari | `ballari` | `Bellary` | `Bellary` | Ballari | Renamed + bifurcated in 2021 (Vijayanagara carved out) |
| Belagavi | `belagavi` | `Belgaum` | `Belgam` | Belagavi | 3 spellings across sources |
| Bengaluru Rural | `bengaluru-rural` | `Bangalore Rural` | `Bangalore Rural` | Bengaluru Rural | Renamed + Ramanagara carved out in 2007 |
| Bengaluru Urban | `bengaluru-urban` | `Bangalore` | `Bangalore Urban` | Bengaluru Urban | CGWB omits `Urban` suffix |
| Bidar | `bidar` | `Bidar` | `Bidar` | Bidar | Exact match |
| Chamarajanagara | `chamarajanagara` | `Chamrajnagar` | `Chamarajanagar` | Chamarajanagara | 3 spellings (`Chamraj-` vs `Chamaraja-` vs `-a`) |
| Chikkaballapura | `chikkaballapura` | `Chikkaballapura` | *(Missing in JSON)* | Chikkaballapura | Carved from Kolar in Aug 2007 |
| Chikkamagaluru | `chikkamagaluru` | `Chikmagalur` | `Chikmagalur` | Chikkamagaluru | Spelling difference |
| Chitradurga | `chitradurga` | `Chitradurga` | `Chitradurga` | Chitradurga | Exact match (0 CGWB readings in Jan 2017) |
| Dakshina Kannada | `dakshina-kannada` | `Dakshina Kannada` | `Dakshin Kannada` | Dakshina Kannada | Spelling difference (`Dakshina` vs `Dakshin`) |
| Davanagere | `davanagere` | `Davanagere` | `Davangere` | Davanagere | Spelling difference (`Davana-` vs `Davan-`) |
| Dharwad | `dharwad` | `Dharwad` | `Dharwad` | Dharwad | Exact match |
| Gadag | `gadag` | `Gadag` | `Gadag` | Gadag | Exact match |
| Hassan | `hassan` | `Hassan` | `Hassan` | Hassan | Exact match |
| Haveri | `haveri` | `Haveri` | `Haveri` | Haveri | Exact match |
| Kalaburagi | `kalaburagi` | `Gulbarga` | `Gulbarga` | Kalaburagi | Renamed + Yadgir carved out in Dec 2009 |
| Kodagu | `kodagu` | `Kodagu` | `Kodagu` | Kodagu | Exact match |
| Kolar | `kolar` | `Kolar` | `Kolar` | Kolar | Exact match (parent of Chikkaballapura pre-2007) |
| Koppal | `koppal` | `Koppal` | `Koppal` | Koppal | Exact match |
| Mandya | `mandya` | `Mandya` | `Mandya` | Mandya | Exact match |
| Mysuru | `mysuru` | `Mysore` | `Mysore` | Mysuru | Renamed |
| Raichur | `raichur` | `Raichur` | `Raichur` | Raichur | Exact match |
| Ramanagara | `ramanagara` | `Ramanagara` | *(Missing in JSON)* | Ramanagara | Carved from Bangalore Rural in Aug 2007 |
| Shivamogga | `shivamogga` | `Shimoga` | `Shimoga` | Shivamogga | Renamed |
| Tumakuru | `tumakuru` | `Tumkur` | `Tumkur` | Tumakuru | Renamed |
| Udupi | `udupi` | `Udupi` | `Udupi` | Udupi | Exact match |
| Uttara Kannada | `uttara-kannada` | `Uttara Kannada` | `Uttar Kannada` | Uttara Kannada | Spelling difference (`Uttara` vs `Uttar`) |
| Vijayanagara | `vijayanagara` | *(Missing — under Bellary)* | *(Missing — under Bellary)* | Vijayanagara | Carved from Ballari in 2021 |
| Vijayapura | `vijayapura` | `Bijapur` | `Bijapur` | Vijayapura | Renamed |
| Yadgir | `yadgir` | `Yadgir` | *(Missing in JSON)* | Yadgir | Carved from Gulbarga in Dec 2009 |
