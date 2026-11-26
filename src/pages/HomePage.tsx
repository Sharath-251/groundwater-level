import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Seo } from '../components/Seo';
import { useDistrictsIndex } from '../hooks/useDistrictData';
import { SITE_URL } from '../config/site';
import { ArrowRight, BarChart3, MapPin, Database, AlertCircle, ListTree } from 'lucide-react';

export function HomePage() {
  const { data } = useDistrictsIndex();
  const totalWells = data ? data.districts.reduce((acc, d) => acc + d.wellCount, 0) : 2510;
  const coveredDistricts = data ? data.districts.filter((d) => d.wellCount > 0).length : 30;

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Groundwater Trend Dashboard',
    url: SITE_URL,
  };

  return (
    <div className="page home-page">
      <Seo
        title="Groundwater Trend Dashboard | Karnataka Patterns"
        description="Explore historical CGWB groundwater depth patterns alongside IMD monthly rainfall across 30 monitored Karnataka districts."
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
      </Helmet>

      <section className="hero-banner">
        <div className="container">
          <div className="banner-badge">
            <span className="official-badge">Official CGWB &amp; IMD Data</span>
            <span>Karnataka Observational Monitoring</span>
          </div>
          <h1 className="page-heading">Groundwater Trend Analysis and Observation Dashboard</h1>
          <p className="hero-subtext">
            Explore empirical groundwater depth fluctuations across {totalWells.toLocaleString()} Central Ground Water
            Board (CGWB) observation wells in Karnataka, paired with official India Meteorological Department (IMD)
            district rainfall records.
          </p>

          <div className="hero-actions">
            <Link to="/districts" className="btn btn-primary">
              <ListTree size={18} />
              <span>Browse All 31 Districts</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              <BarChart3 size={18} />
              <span>Interactive Dashboard</span>
            </Link>
            <Link to="/map" className="btn btn-secondary">
              <MapPin size={18} />
              <span>View Wells Map</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="container notice-section">
        <div className="callout-card">
          <div className="callout-icon">
            <AlertCircle size={24} />
          </div>
          <div className="callout-body">
            <h2 className="callout-title">Observational Patterns Only &mdash; Not Causal Proof</h2>
            <p className="callout-text">
              This platform visualizes empirical patterns and deseasonalized statistical associations. Seasonal monsoon
              forcing, local aquifer lithology, and unmetered extraction jointly govern water levels. Nothing on this
              site claims or proves that a recharge structure caused a groundwater change.
            </p>
          </div>
        </div>
      </section>

      <section className="container metrics-section">
        <div className="section-header">
          <h2 className="section-title">Verified Network Summary</h2>
          <span className="official-badge">Updated {data?.lastUpdated || '2026-11-26'}</span>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Observation Wells</span>
            <span className="stat-value">n = {totalWells.toLocaleString()}</span>
            <span className="stat-caption">CGWB national wide catalog (1996&ndash;2017)</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Geotagged Recharge Structures</span>
            <span className="stat-value">0</span>
            <span className="stat-caption">Unavailable in open data (never fabricated)</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Districts Covered</span>
            <span className="stat-value">{coveredDistricts} / 31</span>
            <span className="stat-caption">Vijayanagara marked No data (2021 split)</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Rainfall Window</span>
            <span className="stat-value">2004&ndash;2010</span>
            <span className="stat-caption">IMD monthly district records (27 districts)</span>
          </div>
        </div>
      </section>

      <section className="container features-section">
        <h2 className="section-title">Analytical Tools</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <BarChart3 size={24} />
            </div>
            <h3 className="feature-heading">Districts &amp; Hydrograph Explorer</h3>
            <p className="feature-desc">
              Filter all {coveredDistricts} covered districts, inspect inverted depth-to-water hydrographs (m bgl),
              pre/post-monsoon shifts, and export clean CSVs.
            </p>
            <Link to="/districts" className="card-link">
              Open Districts Directory <ArrowRight size={14} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <MapPin size={24} />
            </div>
            <h3 className="feature-heading">Geospatial Trend Map</h3>
            <p className="feature-desc">
              Inspect all {totalWells.toLocaleString()} CGWB observation wells coloured by Theil-Sen trend direction
              with colour-blind-safe markers.
            </p>
            <Link to="/map" className="card-link">
              Go to Map <ArrowRight size={14} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Database size={24} />
            </div>
            <h3 className="feature-heading">Data Sources &amp; Methodology</h3>
            <p className="feature-desc">
              Review exact data sources, cleaning flags, statistical thresholds (&ge;5 yr, &ge;60% coverage),
              and known district data gaps.
            </p>
            <Link to="/data-and-methods" className="card-link">
              View Data &amp; Methods <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
