import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { OFFICIAL_WELLS, OFFICIAL_RECHARGE_STRUCTURES } from '../data/groundwaterData';
import { ArrowRight, BarChart3, MapPin, Database, AlertCircle, CheckCircle } from 'lucide-react';

export function HomePage() {
  return (
    <div className="page home-page">
      <Seo
        title="Groundwater Trend Dashboard | Water Table Patterns"
        description="Explore historical groundwater level patterns alongside precipitation and artificial recharge assets across regional observation monitoring networks."
        path="/"
      />

      <section className="hero-banner">
        <div className="container">
          <div className="banner-badge">
            <span className="official-badge">
              <CheckCircle size={12} /> Official CGWB & IMD Data
            </span>
            <span>Karnataka Observational Monitoring</span>
          </div>
          <h1 className="page-heading">Groundwater Trend Analysis and Observation Dashboard</h1>
          <p className="hero-subtext">
            Explore authentic groundwater level fluctuations across Central Ground Water Board (CGWB) observation wells,
            evaluate historical monthly rainfall records from the India Meteorological Department (IMD), and inspect
            regional hydrological patterns across Karnataka.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="btn btn-primary">
              <BarChart3 size={18} />
              <span>Explore Dashboard</span>
              <ArrowRight size={16} />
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
            <h2 className="callout-title">Understanding Observational Patterns</h2>
            <p className="callout-text">
              The data presented across this platform depicts observational trends over time. Spatial proximity or
              temporal correlation between recharge infrastructure and groundwater fluctuations does not establish
              direct causation. Regional rainfall, pumping rates, and aquifer geometry jointly influence observed water levels.
            </p>
          </div>
        </div>
      </section>

      <section className="container metrics-section">
        <div className="section-header">
          <h2 className="section-title">Network Monitoring Summary</h2>
          <span className="official-badge">Official CGWB Records</span>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Observation Wells</span>
            <span className="stat-value">{OFFICIAL_WELLS.length}</span>
            <span className="stat-caption">CGWB telemetry & sounding stations</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Geotagged Recharge Structures</span>
            <span className="stat-value">{OFFICIAL_RECHARGE_STRUCTURES.length}</span>
            <span className="stat-caption">Missing in open databases (Not filled)</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Monitored Districts</span>
            <span className="stat-value">30</span>
            <span className="stat-caption">All monitored Karnataka districts</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Temporal Window</span>
            <span className="stat-value">2005 - 2010</span>
            <span className="stat-caption">Multi-year seasonal observations</span>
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
            <h3 className="feature-heading">Interactive Trend Visualizer</h3>
            <p className="feature-desc">
              Filter authentic groundwater hydrographs by individual well, district, and date range alongside official IMD
              rainfall records to inspect seasonal recovery and drawdown dynamics.
            </p>
            <Link to="/dashboard" className="card-link">
              Go to Dashboard <ArrowRight size={14} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <MapPin size={24} />
            </div>
            <h3 className="feature-heading">Geospatial Distribution Map</h3>
            <p className="feature-desc">
              Locate authentic observation piezometers across regional Karnataka districts using verified geographic
              coordinates from Central Ground Water Board records.
            </p>
            <Link to="/map" className="card-link">
              Go to Map <ArrowRight size={14} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Database size={24} />
            </div>
            <h3 className="feature-heading">Hydrological Data & Methods</h3>
            <p className="feature-desc">
              Read comprehensive documentation covering measurement methods, data provenance from CGWB and IMD,
              analytical limits, and our strict policy against unverified causal claims.
            </p>
            <Link to="/data-and-methods" className="card-link">
              View Methods <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
