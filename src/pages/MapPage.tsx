import { lazy, Suspense } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useDistrictsIndex } from '../hooks/useDistrictData';
import { Layers, AlertTriangle } from 'lucide-react';

const LeafletMap = lazy(() => import('../components/LeafletMap'));

export function MapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: indexData } = useDistrictsIndex();
  const selectedDistrict = searchParams.get('district') || 'all';

  const handleDistrictChange = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val === 'all') {
      next.delete('district');
    } else {
      next.set('district', val);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="page map-page">
      <Seo
        title="Observation Wells Spatial Map | Karnataka"
        description="Interactive Leaflet map of 2,510 CGWB groundwater observation wells across Karnataka coloured by Theil-Sen water-table trend."
        path="/map"
      />

      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Map' }]} />

        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">2,510 CGWB Observation Wells</span>
            <span className="meta-text">EPSG:4326 Spatial Network</span>
          </div>
          <h1 className="page-heading">Spatial Distribution of Observation Wells</h1>
          <p className="page-lead">
            Explore verified Central Ground Water Board (CGWB) well coordinates across Karnataka, coloured by
            Theil-Sen water-table trend (1996&ndash;2017). Click any well to inspect its slope, sample size n, and open its district chart.
          </p>
        </header>

        <section className="filter-panel" aria-label="Map Filters">
          <div className="filter-header">
            <Layers size={18} />
            <h2 className="filter-title">Spatial District Filter</h2>
          </div>
          <div className="filter-row">
            <label htmlFor="map-region-select" className="filter-label">Select District</label>
            <select
              id="map-region-select"
              className="filter-select"
              value={selectedDistrict}
              onChange={(e) => handleDistrictChange(e.target.value)}
            >
              <option value="all">All Karnataka Districts (n = 2,510 wells)</option>
              {indexData?.districts.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name} ({d.wellCount > 0 ? `n = ${d.wellCount}` : 'No data'})
                </option>
              ))}
            </select>
          </div>
        </section>

        <div className="missing-banner">
          <div className="missing-title">
            <AlertTriangle size={18} />
            <span>Recharge Structure Layer Omitted: Missing in Open Data</span>
          </div>
          <p className="missing-desc">
            Individual geotagged recharge structure coordinates (latitude, longitude, installation year) are not
            published in open public repositories. Per project rules, no synthetic points are plotted. See{' '}
            <Link to="/data-and-methods">Data &amp; Methods</Link> for details.
          </p>
        </div>

        <section className="map-view-section">
          <div className="map-legend-bar" aria-label="Map Legend">
            <div className="legend-entry">
              <span className="dot" style={{ backgroundColor: '#D55E00' }}></span>
              <span>Falling water table (&gt; +0.05 m/yr depth)</span>
            </div>
            <div className="legend-entry">
              <span className="dot" style={{ backgroundColor: '#009E73' }}></span>
              <span>Rising water table (&lt; &minus;0.05 m/yr depth)</span>
            </div>
            <div className="legend-entry">
              <span className="dot" style={{ backgroundColor: '#56B4E9' }}></span>
              <span>Stable (&plusmn;0.05 m/yr)</span>
            </div>
            <div className="legend-entry">
              <span className="dot" style={{ backgroundColor: '#64748B' }}></span>
              <span>Insufficient data (&lt;5 yr or &lt;60% readings)</span>
            </div>
          </div>

          <Suspense fallback={<div className="loading-state">Loading interactive map module...</div>}>
            <LeafletMap selectedDistrict={selectedDistrict} />
          </Suspense>

          <p className="chart-source-line">
            Source: Central Ground Water Board (CGWB) &bull; Basemap: OpenStreetMap contributors &bull; Units: decimal degrees (WGS84), m/yr &bull; Date range: 1996-05 to 2017-01 &bull; Last updated: {indexData?.lastUpdated || '2026-11-26'}
          </p>
        </section>
      </div>
    </div>
  );
}
