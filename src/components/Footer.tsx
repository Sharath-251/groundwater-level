import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-disclaimer">
          <p className="disclaimer-title">Scientific Caveat & Analytical Scope</p>
          <p className="disclaimer-text">
            This dashboard displays observational patterns and spatial correlations across monitored well networks,
            rainfall records, and recharge structures. Observed water table fluctuations reflect seasonal variability
            and multi-factor hydrologic dynamics. Visualized patterns do not prove or establish that a recharge structure
            caused a specific water level change.
          </p>
        </div>
        <div className="footer-bottom">
          <p className="copyright">
            Groundwater Trend Dashboard &bull; Observational Hydrology Portal
          </p>
          <nav className="footer-nav" aria-label="Footer Navigation">
            <Link to="/dashboard">Dashboard</Link>
            <span className="divider">|</span>
            <Link to="/map">Map</Link>
            <span className="divider">|</span>
            <Link to="/data-and-methods">Data & Methods</Link>
            <span className="divider">|</span>
            <Link to="/about">About</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
