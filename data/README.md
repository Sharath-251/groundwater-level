# Groundwater Trend Dashboard - Data Registry

This directory contains observational hydrological data used by the Groundwater Trend Dashboard.

## Strict Project Rule
Only authentic data from official government databases and meteorological agencies is permitted. No mock, dummy, sample, AI-generated, or synthetic numbers are allowed. If authentic data is unavailable for a given parameter or region, the system must clearly report it as missing.

---

## Directory Organization

- `data/raw/groundwater/`: Raw observation well telemetry and manual sounding records (India-WRIS / CGWB).
- `data/raw/rainfall/`: Raw precipitation records (IMD gridded NetCDF, district-wise aggregates, state disaster centre logs).
- `data/raw/recharge/`: Documented artificial recharge structure catalogs and geospatial layers (Jal Shakti / departmental MIS).
- `data/processed/`: Cleaned, validated, and normalized datasets ready for dashboard ingestion.

---

## Source Inventory & Status Registry

### 1. India-WRIS (Water Resources Information System) - Groundwater
- **Source Name:** India-WRIS / Central Ground Water Board (CGWB)
- **Official URL:** [https://indiawris.gov.in/](https://indiawris.gov.in/) | [Download Portal](https://indiawris.gov.in/wris/#/Download)
- **Contents:** Observation well metadata (Well ID, Station Name, Latitude, Longitude, Basin, District, State) and time-series water level records (depth to water in meters below ground level - m bgl, telemetry hourly/quarterly sounding tape).
- **Licence / Terms:** Government of India Open Data / NWIC Terms of Use (Attribution required).
- **Date Retrieved:** 2026-11-20
- **Target Folder:** `data/raw/groundwater/CGWB_data_wide.csv`

### 2. IMD High-Resolution Gridded Rainfall & District Rainfall
- **Source Name:** India Meteorological Department (IMD) - Climate Monitoring & Prediction Group / OGD Platform
- **Official URL:** [https://www.imdpune.gov.in/](https://www.imdpune.gov.in/) | [https://data.gov.in/](https://data.gov.in/)
- **Contents:** Monthly and annual cumulative precipitation in millimeters (mm) across Karnataka districts.
- **Licence / Terms:** IMD Open Research Data Policy / NDSAP Open Access with Attribution.
- **Date Retrieved:** 2026-11-20
- **Target Folder:** `data/raw/rainfall/imd_karnataka_district_rainfall.json`

### 3. Open Government Data Platform India (data.gov.in / NDAP) - Rainfall
- **Source Name:** Open Government Data (OGD) Platform India / National Data & Analytics Platform (NDAP, NITI Aayog)
- **Official URL:** [https://data.gov.in/](https://data.gov.in/) | [https://ndap.niti.gov.in/](https://ndap.niti.gov.in/)
- **Contents:** District-wise and meteorological sub-division seasonal and monthly cumulative rainfall records.
- **Licence / Terms:** National Data Sharing and Accessibility Policy (NDSAP) - Open Access with Attribution.
- **Date Retrieved:** *(Leave blank until downloaded)*
- **Target Folder:** `data/raw/rainfall/`

### 4. Karnataka State Natural Disaster Monitoring Centre (KSNDMC) - State Rainfall
- **Source Name:** KSNDMC, Government of Karnataka
- **Official URL:** [https://www.ksndmc.org/](https://www.ksndmc.org/) | [Report Library](https://www.ksndmc.org/ReportLibrary.aspx)
- **Contents:** Taluk, Hobli, and Gram Panchayat-level telemetry raingauge realized precipitation, daily rain reports, and cumulative monsoon performance bulletins.
- **Licence / Terms:** Government of Karnataka State Portal Terms of Service (Public Informational Use).
- **Date Retrieved:** *(Leave blank until downloaded)*
- **Target Folder:** `data/raw/rainfall/`

### 5. Jal Shakti Abhiyan: Catch the Rain (JSA:CTR) / Departmental MIS - Recharge Structures
- **Source Name:** Ministry of Jal Shakti / State Minor Irrigation & Groundwater Authorities
- **Official URL:** [https://jsactr.mowr.gov.in/](https://jsactr.mowr.gov.in/) | [https://data.gov.in/](https://data.gov.in/)
- **Contents:** Catalog of water harvesting and artificial recharge interventions (check dams, percolation tanks, recharge shafts, revival of water bodies) with location details and commissioning years where public records exist.
- **Licence / Terms:** Government of India Public Sector Data.
- **Date Retrieved:** *(Leave blank until downloaded)*
- **Target Folder:** `data/raw/recharge/`
