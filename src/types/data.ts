export interface DistrictSummary {
  name: string;
  slug: string;
  verdict: 'good' | 'thin' | 'none';
  wellCount: number;
  wellsWithTrend: number;
  medianSlopeMYr: number | null;
  latestGroundwaterDate: string | null;
  latestRainfallDate: string | null;
  deseasonalizedCorr: number | null;
  deseasonalizedN: number;
  rechargeCount: number;
}

export interface DistrictsIndex {
  state: string;
  lastUpdated: string;
  sources: {
    groundwater: string;
    rainfall: string;
    recharge: string;
  };
  thresholds: {
    minTrendYears: number;
    minTrendCoverage: number;
    stableSlopeMYr: number;
  };
  districts: DistrictSummary[];
}

export interface WellRecord {
  date: string;
  d: number; // depth m bgl
  r?: number; // rainfall mm
  f?: string; // flags
}

export interface DistrictWell {
  id: string;
  type: string;
  lat: number;
  lon: number;
  trend: 'rising' | 'falling' | 'stable' | 'insufficient data';
  slope: number | null;
  n: number;
  latestDate: string | null;
  latestDepthM: number | null;
  records: WellRecord[];
}

export interface PrePostEntry {
  year: number;
  medianChangeM: number;
  n: number;
}

export interface DistrictDetail {
  meta: DistrictSummary;
  sources: {
    groundwater: string;
    rainfall: string;
    recharge: string;
  };
  lastUpdated: string;
  prePostMonsoon: PrePostEntry[];
  rainfallMonthly: { date: string; mm: number }[];
  wells: DistrictWell[];
}
