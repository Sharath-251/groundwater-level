import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-disclaimer">
          <p className="disclaimer-title">Scientific Caveat &amp; Analytical Scope</p>
          <p className="disclaimer-text">
            This dashboard displays observational patterns and deseasonalized associations across CGWB observation
            wells and IMD rainfall records. Observed water-table fluctuations reflect seasonal variability and
            multi-factor hydrologic dynamics. Patterns shown do not prove causation.
          </p>
        </div>
        <div className="footer-bottom">
          <p className="copyright">
            Groundwater Trend Dashboard &bull; Karnataka Observational Hydrology
          </p>
          <nav className="footer-nav" aria-label="Footer Navigation">
            <Link to="/districts">Districts</Link>
            <span className="divider">|</span>
            <Link to="/dashboard">Dashboard</Link>
            <span className="divider">|</span>
            <Link to="/map">Map</Link>
            <span className="divider">|</span>
            <Link to="/data-and-methods">Data &amp; Methods</Link>
            <span className="divider">|</span>
            <Link to="/about">About</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
