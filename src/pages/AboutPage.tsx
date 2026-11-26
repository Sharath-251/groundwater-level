import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Droplet, Compass, FileCheck, ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="page about-page">
      <Seo
        title="About the Groundwater Trend Monitoring Project"
        description="Learn about the Groundwater Trend Dashboard initiative, our objective to visualize aquifer patterns, and vital caveats regarding causal attribution."
        path="/about"
      />

      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About' }]} />

        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">Official Hydrological Data</span>
            <span className="meta-text">Project Overview</span>
          </div>
          <h1 className="page-heading">About the Groundwater Trend Observation Initiative</h1>
          <p className="page-lead">
            An open observational platform dedicated to visualizing longitudinal water table behavior, seasonal
            precipitation interactions, and regional artificial recharge structure spatial distributions.
          </p>
        </header>

        {/* Mission & Purpose */}
        <section className="about-grid">
          <div className="about-card">
            <div className="card-icon-wrapper">
              <Compass size={24} />
            </div>
            <h2 className="about-card-title">Project Objective</h2>
            <p className="about-card-text">
              The primary purpose of the Groundwater Trend Dashboard is to provide researchers, water managers, and
              community stakeholders with accessible, transparent visual representations of regional groundwater dynamics.
              By rendering time-series hydrographs alongside precipitation logs and infrastructure coordinates, users can
              easily observe aquifer patterns across varying seasons.
            </p>
          </div>

          <div className="about-card">
            <div className="card-icon-wrapper">
              <Droplet size={24} />
            </div>
            <h2 className="about-card-title">Scope and Boundaries</h2>
            <p className="about-card-text">
              This system focuses exclusively on empirical pattern visualization. It synthesizes observational data
              from dedicated observation piezometers and rainfall monitoring stations. The dashboard does not provide
              hydrologic modeling, predictive groundwater forecasting, or causal impact claims.
            </p>
          </div>

          <div className="about-card">
            <div className="card-icon-wrapper">
              <FileCheck size={24} />
            </div>
            <h2 className="about-card-title">Commitment to Scientific Integrity</h2>
            <p className="about-card-text">
              Hydrogeology involves complex, multi-scale underground processes. We explicitly disclaim any assertion that
              proximity to a check dam, percolation tank, or recharge shaft proves that the structure caused an observed
              water level recovery. Accurate attribution requires rigorous hydrogeological tracer studies and calibrated numerical models.
            </p>
          </div>
        </section>

        {/* Explore Links */}
        <section className="explore-section">
          <h2 className="section-title">Explore the Platform</h2>
          <div className="explore-actions">
            <Link to="/dashboard" className="btn btn-primary">
              Open Interactive Dashboard <ArrowRight size={16} />
            </Link>
            <Link to="/map" className="btn btn-secondary">
              View Spatial Map
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
