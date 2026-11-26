import { useSearchParams, Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HydrographChart } from '../components/HydrographChart';
import { PrePostChart } from '../components/PrePostChart';
import { useDistrictDetail, useDistrictsIndex } from '../hooks/useDistrictData';
import { Filter, Info, AlertTriangle } from 'lucide-react';

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: indexData, loading: idxLoading, error: idxError } = useDistrictsIndex();

  const selectedSlug = searchParams.get('district') || 'bagalkote';
  const selectedWellId = searchParams.get('well') || '';
  const fromYear = searchParams.get('from') || '';
  const toYear = searchParams.get('to') || '';

  const { data: districtData, loading: distLoading, error: distError } = useDistrictDetail(selectedSlug);

  const activeWell =
    districtData?.wells.find((w) => w.id === selectedWellId) || districtData?.wells[0] || null;

  const updateParam = (key: string, value: string, clearWell = false) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    if (clearWell) {
      next.delete('well');
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="page dashboard-page">
      <Seo
        title="Groundwater Level Trends & Rainfall Charts"
        description="Analyze historical CGWB groundwater depth variations, pre/post-monsoon changes, and IMD rainfall correlations across all Karnataka districts."
        path="/dashboard"
      />

      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Dashboard' }]} />

        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">Official CGWB &amp; IMD Data</span>
            <span className="meta-text">Karnataka Observation Network</span>
          </div>
          <h1 className="page-heading">Interactive Groundwater Level &amp; Rainfall Dashboard</h1>
          <p className="page-lead">
            Inspect observed seasonal water-table depths (m bgl) recorded by CGWB alongside official IMD monthly
            rainfall (mm). Patterns shown depict empirical associations only and do not establish causation.
          </p>
        </header>

        {idxError && <div className="error-state">Failed to load districts list: {idxError}</div>}

        <section className="filter-panel" aria-label="Dashboard Filters">
          <div className="filter-header">
            <Filter size={18} />
            <h2 className="filter-title">Observation Filters</h2>
          </div>
          <div className="filter-grid">
            <div className="filter-group">
              <label htmlFor="location-select" className="filter-label">District Selection</label>
              <select
                id="location-select"
                className="filter-select"
                value={selectedSlug}
                disabled={idxLoading}
                onChange={(e) => updateParam('district', e.target.value, true)}
              >
                {indexData?.districts.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} ({d.wellCount > 0 ? `${d.wellCount} wells` : 'No data'})
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="well-select" className="filter-label">
                Observation Well {districtData ? `(n = ${districtData.wells.length})` : ''}
              </label>
              <select
                id="well-select"
                className="filter-select"
                value={activeWell?.id || ''}
                disabled={distLoading || !districtData || districtData.wells.length === 0}
                onChange={(e) => updateParam('well', e.target.value)}
              >
                {districtData?.wells.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.id} &mdash; {w.type} ({w.trend}, n={w.n})
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="from-select" className="filter-label">From Year</label>
              <select
                id="from-select"
                className="filter-select"
                value={fromYear}
                onChange={(e) => updateParam('from', e.target.value)}
              >
                <option value="">Earliest (1996)</option>
                {Array.from({ length: 22 }, (_, i) => String(1996 + i)).map((yr) => (
                  <option key={yr} value={yr}>{yr}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="to-select" className="filter-label">To Year</label>
              <select
                id="to-select"
                className="filter-select"
                value={toYear}
                onChange={(e) => updateParam('to', e.target.value)}
              >
                <option value="">Latest (2017)</option>
                {Array.from({ length: 22 }, (_, i) => String(1996 + i)).map((yr) => (
                  <option key={yr} value={yr}>{yr}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {(idxLoading || distLoading) && <div className="loading-state">Loading district observations...</div>}
        {distError && <div className="error-state">{distError}</div>}

        {districtData && districtData.meta.wellCount === 0 && (
          <div className="missing-banner">
            <div className="missing-title">
              <AlertTriangle size={18} />
              <span>No data for this district ({districtData.meta.name})</span>
            </div>
            <p className="missing-desc">
              {districtData.meta.name} has 0 dedicated CGWB rows in the 1996&ndash;2017 dataset (carved from Ballari in
              2021). Select <Link to="/dashboard?district=ballari">Ballari</Link> or browse{' '}
              <Link to="/districts">all districts</Link>.
            </p>
          </div>
        )}

        {districtData && districtData.meta.wellCount > 0 && (
          <>
            <section className="metrics-summary">
              <div className="summary-grid">
                <div className="summary-card">
                  <span className="summary-label">District Median Slope</span>
                  <span className="summary-val">
                    {districtData.meta.medianSlopeMYr !== null
                      ? `${districtData.meta.medianSlopeMYr > 0 ? '+' : ''}${districtData.meta.medianSlopeMYr.toFixed(3)} m/yr`
                      : 'insufficient data'}
                  </span>
                  <span className="summary-desc">
                    Across n = {districtData.meta.wellsWithTrend} qualifying wells
                  </span>
                </div>
                <div className="summary-card">
                  <span className="summary-label">Deseasonalized Rain&ndash;Depth r</span>
                  <span className="summary-val">
                    {districtData.meta.deseasonalizedCorr !== null
                      ? `${districtData.meta.deseasonalizedCorr} (n = ${districtData.meta.deseasonalizedN})`
                      : 'insufficient data'}
                  </span>
                  <span className="summary-desc">Seasonal cycle removed before correlating</span>
                </div>
                <div className="summary-card">
                  <span className="summary-label">Latest Groundwater Date</span>
                  <span className="summary-val">{districtData.meta.latestGroundwaterDate || 'Missing'}</span>
                  <span className="summary-desc">Last updated: {districtData.lastUpdated}</span>
                </div>
                <div className="summary-card">
                  <span className="summary-label">District Profile</span>
                  <span className="summary-val">
                    <Link to={`/districts/${districtData.meta.slug}`}>Open {districtData.meta.name} &rarr;</Link>
                  </span>
                  <span className="summary-desc">Full district summary &amp; statistics</span>
                </div>
              </div>
            </section>

            {activeWell && (
              <HydrographChart
                well={activeWell}
                districtName={districtData.meta.name}
                fromYear={fromYear}
                toYear={toYear}
                lastUpdated={districtData.lastUpdated}
                rainfallSource={districtData.sources.rainfall}
              />
            )}

            <PrePostChart
              entries={districtData.prePostMonsoon}
              districtName={districtData.meta.name}
              lastUpdated={districtData.lastUpdated}
            />

            <section className="disclaimer-callout">
              <div className="callout-header">
                <Info size={18} />
                <h2 className="callout-subheading">Analytical Interpretation Notice</h2>
              </div>
              <p className="callout-explanation">
                Observed variations in groundwater depth demonstrate seasonal responses to monsoon cycles, localized
                pumping, and subsurface infiltration patterns. Visual associations do not prove causation.
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
