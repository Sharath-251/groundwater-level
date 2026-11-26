import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useDistrictsIndex } from '../hooks/useDistrictData';
import { MapPin, ArrowRight } from 'lucide-react';

export function DistrictsPage() {
  const { data, loading, error } = useDistrictsIndex();

  const coveredCount = data ? data.districts.filter((d) => d.wellCount > 0).length : 30;
  const totalWells = data ? data.districts.reduce((acc, d) => acc + d.wellCount, 0) : 2510;

  return (
    <div className="page districts-page">
      <Seo
        title="Karnataka Districts Groundwater Coverage"
        description={`Browse all 31 Karnataka districts with ${totalWells} CGWB observation wells, Theil-Sen water table slopes, and IMD rainfall coverage.`}
        path="/districts"
      />

      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Districts' }]} />

        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">All 31 Districts</span>
            <span className="meta-text">{coveredCount} of 31 with CGWB wells</span>
          </div>
          <h1 className="page-heading">Karnataka District Groundwater Directory</h1>
          <p className="page-lead">
            Inspect per-district observation well counts, median Theil-Sen slopes (m/yr), latest measurement dates,
            and deseasonalized rainfall associations. Districts without open-data records are marked clearly.
          </p>
        </header>

        {loading && <div className="loading-state">Loading Karnataka districts index...</div>}
        {error && <div className="error-state">Unable to load district index: {error}</div>}

        {data && (
          <>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">District</th>
                    <th scope="col">Coverage</th>
                    <th scope="col">Wells (n)</th>
                    <th scope="col">Median Slope (m/yr)</th>
                    <th scope="col">Latest GW</th>
                    <th scope="col">Latest Rainfall</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.districts.map((d) => (
                    <tr key={d.slug}>
                      <td className="highlight-cell">
                        <Link to={`/districts/${d.slug}`}>{d.name}</Link>
                      </td>
                      <td>
                        <span className={`verdict-badge verdict-${d.verdict}`}>
                          {d.verdict === 'none' ? 'No data' : d.verdict}
                        </span>
                      </td>
                      <td>{d.wellCount > 0 ? `n = ${d.wellCount}` : '0 (No data)'}</td>
                      <td>
                        {d.medianSlopeMYr !== null
                          ? `${d.medianSlopeMYr > 0 ? '+' : ''}${d.medianSlopeMYr.toFixed(3)} m/yr (n=${d.wellsWithTrend})`
                          : 'insufficient data'}
                      </td>
                      <td>{d.latestGroundwaterDate || 'No data'}</td>
                      <td>{d.latestRainfallDate || 'No data (post-2007 split)'}</td>
                      <td>
                        <Link to={`/districts/${d.slug}`} className="card-link">
                          {d.wellCount > 0 ? 'View trends' : 'View status'} <ArrowRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="explore-actions" style={{ marginTop: '1.5rem' }}>
              <Link to="/map" className="btn btn-secondary">
                <MapPin size={16} /> View All Wells on Map
              </Link>
              <Link to="/data-and-methods" className="btn btn-outline">
                Read Methodology &amp; Thresholds
              </Link>
            </div>

            <p className="chart-source-line">
              Source: {data.sources.groundwater} &amp; {data.sources.rainfall} &bull; Units: m bgl, m/yr, mm &bull; Last updated: {data.lastUpdated}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
