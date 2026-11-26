import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Seo } from '../components/Seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HydrographChart } from '../components/HydrographChart';
import { PrePostChart } from '../components/PrePostChart';
import { useDistrictDetail, useDistrictsIndex } from '../hooks/useDistrictData';
import { SITE_URL } from '../config/site';
import { AlertTriangle, MapPin, ArrowLeft } from 'lucide-react';

export function DistrictDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, loading, error } = useDistrictDetail(slug);
  const { data: indexData } = useDistrictsIndex();

  const selectedWellId = searchParams.get('well') || '';
  const fromYear = searchParams.get('from') || '';
  const toYear = searchParams.get('to') || '';

  const activeWell =
    data?.wells.find((w) => w.id === selectedWellId) || data?.wells[0] || null;

  useEffect(() => {
    if (data && data.wells.length > 0 && !selectedWellId) {
      // Keep URL clean unless user interacts
    }
  }, [data, selectedWellId]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  const titleName = data?.meta.name || (slug ? slug.replace(/-/g, ' ') : 'District');
  const pageTitle = data
    ? `${data.meta.name} Groundwater Trends (${data.meta.wellCount} Wells)`
    : `${titleName} Groundwater Trends`;
  const pageDesc = data
    ? data.meta.wellCount > 0
      ? `Observed groundwater depth trends for ${data.meta.wellCount} CGWB wells in ${data.meta.name}, Karnataka (latest ${data.meta.latestGroundwaterDate || 'N/A'}).`
      : `Groundwater data status for ${data.meta.name}, Karnataka: no separate CGWB well records available in open datasets.`
    : 'District-level groundwater observation trends and rainfall patterns across Karnataka.';

  const datasetJsonLd =
    data && data.meta.wellCount > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'Dataset',
          name: `${data.meta.name} Groundwater Observation Well Trends`,
          description: pageDesc,
          url: `${SITE_URL}/districts/${data.meta.slug}`,
          temporalCoverage: `1996-05/${data.meta.latestGroundwaterDate || '2017-01'}`,
          spatialCoverage: {
            '@type': 'Place',
            name: `${data.meta.name} District, Karnataka, India`,
          },
          variableMeasured: [
            'Depth to groundwater level (metres below ground level)',
            'Monthly district rainfall (millimetres)',
          ],
          creator: {
            '@type': 'Organization',
            name: 'Central Ground Water Board (CGWB) & India Meteorological Department (IMD)',
          },
          license: 'https://data.gov.in/government-open-data-use-policy',
        }
      : null;

  const neighborDistricts = indexData
    ? indexData.districts.filter((d) => d.slug !== slug && d.wellCount > 0).slice(0, 6)
    : [];

  return (
    <div className="page district-detail-page">
      <Seo title={pageTitle.slice(0, 60)} description={pageDesc.slice(0, 155)} path={`/districts/${slug}`} />
      {datasetJsonLd && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(datasetJsonLd)}</script>
        </Helmet>
      )}

      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Districts', path: '/districts' },
            { label: titleName },
          ]}
        />

        {loading && <div className="loading-state">Loading district observations...</div>}
        {error && <div className="error-state">{error}</div>}

        {data && (
          <>
            <header className="page-header">
              <div className="header-meta">
                <span className={`verdict-badge verdict-${data.meta.verdict}`}>
                  {data.meta.verdict === 'none' ? 'No data' : `${data.meta.verdict} coverage`}
                </span>
                <span className="meta-text">Karnataka District Profile</span>
              </div>
              <h1 className="page-heading">{data.meta.name} District Groundwater Observations</h1>
              <p className="page-lead">
                Empirical CGWB water-table depth measurements (m bgl) and IMD monthly rainfall records (mm).
                Associations shown here do not prove causation.
              </p>
            </header>

            {data.meta.wellCount === 0 ? (
              <div className="missing-banner">
                <div className="missing-title">
                  <AlertTriangle size={18} />
                  <span>No data for this district ({data.meta.name})</span>
                </div>
                <p className="missing-desc">
                  {data.meta.name} has 0 dedicated observation well rows in the CGWB national wide dataset
                  (1996&ndash;2017) because the district was formed in 2021 from Ballari. Per project rules,
                  missing data is never fabricated. View historical wells in{' '}
                  <Link to="/districts/ballari">Ballari District</Link> or return to{' '}
                  <Link to="/districts">All Districts</Link>.
                </p>
              </div>
            ) : (
              <>
                <section className="metrics-summary">
                  <div className="summary-grid">
                    <div className="summary-card">
                      <span className="summary-label">Observation Wells</span>
                      <span className="summary-val">n = {data.meta.wellCount}</span>
                      <span className="summary-desc">
                        {data.meta.wellsWithTrend} meet &ge;5 yr &amp; &ge;60% trend threshold
                      </span>
                    </div>
                    <div className="summary-card">
                      <span className="summary-label">Median Theil-Sen Slope</span>
                      <span className="summary-val">
                        {data.meta.medianSlopeMYr !== null
                          ? `${data.meta.medianSlopeMYr > 0 ? '+' : ''}${data.meta.medianSlopeMYr.toFixed(3)} m/yr`
                          : 'insufficient data'}
                      </span>
                      <span className="summary-desc">
                        Positive = deeper water table (n = {data.meta.wellsWithTrend})
                      </span>
                    </div>
                    <div className="summary-card">
                      <span className="summary-label">Deseasonalized Rain&ndash;Depth r</span>
                      <span className="summary-val">
                        {data.meta.deseasonalizedCorr !== null
                          ? `${data.meta.deseasonalizedCorr} (n = ${data.meta.deseasonalizedN})`
                          : 'insufficient data'}
                      </span>
                      <span className="summary-desc">
                        {data.meta.latestRainfallDate
                          ? `IMD rainfall through ${data.meta.latestRainfallDate}`
                          : 'No 2004-2010 district rainfall (post-2007 split)'}
                      </span>
                    </div>
                    <div className="summary-card">
                      <span className="summary-label">Latest Groundwater Reading</span>
                      <span className="summary-val">{data.meta.latestGroundwaterDate || 'N/A'}</span>
                      <span className="summary-desc">Recharge structures: 0 in open data</span>
                    </div>
                  </div>
                </section>

                <section className="filter-panel" aria-label="District Well Filters">
                  <div className="filter-grid">
                    <div className="filter-group">
                      <label htmlFor="district-well-select" className="filter-label">
                        Observation Well (n = {data.wells.length})
                      </label>
                      <select
                        id="district-well-select"
                        className="filter-select"
                        value={activeWell?.id || ''}
                        onChange={(e) => updateParam('well', e.target.value)}
                      >
                        {data.wells.map((w) => (
                          <option key={w.id} value={w.id}>
                            {w.id} &mdash; {w.type} ({w.trend}, n={w.n})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="filter-group">
                      <label htmlFor="from-year-select" className="filter-label">From Year</label>
                      <select
                        id="from-year-select"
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
                      <label htmlFor="to-year-select" className="filter-label">To Year</label>
                      <select
                        id="to-year-select"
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

                {activeWell && (
                  <HydrographChart
                    well={activeWell}
                    districtName={data.meta.name}
                    fromYear={fromYear}
                    toYear={toYear}
                    lastUpdated={data.lastUpdated}
                    rainfallSource={data.sources.rainfall}
                  />
                )}

                <PrePostChart
                  entries={data.prePostMonsoon}
                  districtName={data.meta.name}
                  lastUpdated={data.lastUpdated}
                />
              </>
            )}

            <section className="explore-section" style={{ marginTop: '2rem' }}>
              <h2 className="section-title">Related Views &amp; Other Districts</h2>
              <div className="explore-actions" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link to="/districts" className="btn btn-outline">
                  <ArrowLeft size={15} /> All 31 Districts
                </Link>
                <Link to={`/map?district=${data.meta.slug}`} className="btn btn-secondary">
                  <MapPin size={15} /> View {data.meta.name} on Map
                </Link>
                <Link to="/data-and-methods" className="btn btn-outline">
                  Data &amp; Methods
                </Link>
                {neighborDistricts.map((nd) => (
                  <Link key={nd.slug} to={`/districts/${nd.slug}`} className="btn btn-outline">
                    {nd.name} ({nd.wellCount})
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
