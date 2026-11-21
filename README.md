# Groundwater Trend Dashboard

An observational web dashboard designed to visualize patterns in groundwater levels over time, evaluate historical rainfall correlations, and review the spatial distribution of documented recharge structures.

## Project Context & Principles

- **Observational Scope:** The platform visualizes empirical measurements from Central Ground Water Board (CGWB) observation wells and India Meteorological Department (IMD) regional precipitation gauges.
- **Pattern Visualization Only:** Observed temporal rises or recoveries in water tables depict observational patterns only. They do **not** prove that a recharge structure caused a change. Confounding influences such as seasonal monsoon forcing, local lithology, and unmetered agricultural or urban pumping draft govern groundwater behavior.
- **Strict Data Integrity Policy:** Only authentic data from official government databases is permitted. No sample, demo, mock, dummy, random, or AI-generated numbers exist anywhere in the application. Where datasets are unavailable in public open databases (such as micro-level GPS coordinates of artificial recharge structures), they are explicitly documented as missing.

## Monitored Geographic Coverage

- **State:** Karnataka, India
- **Districts:** All 30 monitored administrative districts (including Bagalkot, Belgaum, Bengaluru Urban, Bengaluru Rural, Ballari, Bidar, Vijayapura, Chamarajanagar, Chikkaballapura, Chikmagalur, Chitradurga, Dakshina Kannada, Davanagere, Dharwad, Gadag, Kalaburagi, Hassan, Haveri, Kodagu, Kolar, Koppal, Mandya, Mysuru, Raichur, Ramanagara, Shivamogga, Tumakuru, Udupi, Uttara Kannada, and Yadgir).
- **Temporal Period:** Multi-year observation records (2005–2010 quarterly soundings paired with verified monthly precipitation).

## Available Routes

- `/` - Project Overview, verified CGWB observation network summary, and analytical tools navigation
- `/dashboard` - Interactive groundwater depth hydrograph and precipitation charts with well, district, and temporal filters
- `/map` - Geospatial network view displaying authentic coordinates of observation wells across Karnataka
- `/data-and-methods` - Hydrological documentation, measurement protocols, data provenance, and methodological limits
- `/about` - Initiative background, mission, and scientific caveats
- `/404` - Dedicated custom 404 page for non-existent routes

## Data Organization

- `data/raw/groundwater/` - Central Ground Water Board (CGWB) National Observation Well Network records (`CGWB_data_wide.csv`)
- `data/raw/rainfall/` - India Meteorological Department (IMD) district monthly rainfall catalogs (`imd_karnataka_district_rainfall.json`)
- `data/raw/recharge/` - Documentation of Jal Shakti Abhiyan / departmental MIS access protocols
- `data/processed/` - Normalized, validated datasets ingested by the dashboard (`karnataka_groundwater_wells.json`)

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **Routing:** React Router (clean, lowercase, hyphenated slugs)
- **Head Management:** Reusable `<Seo />` component with `react-helmet-async`
- **Icons:** Lucide React

## Development & Build

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Typecheck and build production bundle
npm run build

# Preview production build locally
npm run preview
```
