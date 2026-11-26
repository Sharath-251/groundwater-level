# Phase 0 Evidence: Fake-Data & Legacy Alias Audit

**Date Captured:** 2026-11-26
**Scope Searched:** `src/`, `public/`, `data/`, `README.md`, `index.html`

## Search Command & Observed Output
```powershell
Get-ChildItem -Path src -Recurse | Select-String -Pattern "SAMPLE|MOCK|DUMMY|Math\.random|faker|fake"
```
**Output:**
- `src\App.css:106:.sample-badge {`
- `src\data\groundwaterData.ts:1243:// Per project rules, we do not fabricate dummy coordinates; this is reported as missing/unavailable in open data.`
- `src\data\groundwaterData.ts:1247:export const SAMPLE_WELLS = OFFICIAL_WELLS;`
- `src\data\groundwaterData.ts:1248:export const SAMPLE_RECHARGE_STRUCTURES = OFFICIAL_RECHARGE_STRUCTURES;`
- `src\data\groundwaterData.ts:1249:export const SAMPLE_LOCATIONS = STUDY_LOCATIONS;`

```powershell
Get-ChildItem -Path . -Exclude node_modules,dist,.git,data | Select-String -Pattern "Math\.random|faker|lorem|dummy|placeholder"
```
**Output:** Zero matches (`0` occurrences).

## Audit Table (Legacy vs Current State)
| File | What It Contained / Faked | Where Used | Current Status |
| :--- | :--- | :--- | :--- |
| `src/data/groundwaterData.ts` | Previously held 6 synthetic wells and 5 synthetic recharge structures; currently holds 60 real CGWB wells (2005–2010) + empty `OFFICIAL_RECHARGE_STRUCTURES = []`, plus legacy export aliases `SAMPLE_WELLS`, `SAMPLE_RECHARGE_STRUCTURES`, `SAMPLE_LOCATIONS`. | Imported via `OFFICIAL_WELLS`, `OFFICIAL_RECHARGE_STRUCTURES`, `STUDY_LOCATIONS` in `HomePage.tsx`, `DashboardPage.tsx`, `MapPage.tsx`. | **Do not delete yet** (per Phase 0 instructions). Legacy `SAMPLE_*` aliases remain unused by pages and will be removed in Phase 1/2. |
| `src/App.css` | `.sample-badge` CSS class (line 106). | Unused in current JSX components. | Retained until Phase 3 cleanup. |
| `src/pages/DashboardPage.tsx`, `src/pages/MapPage.tsx` | Consume `OFFICIAL_WELLS` (real CGWB/IMD subset). | `/dashboard`, `/map`. | Verified real data; will be migrated to `public/data/districts/<slug>.json` in Phase 1/2. |
