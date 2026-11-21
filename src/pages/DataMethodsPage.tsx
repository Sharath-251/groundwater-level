import { Seo } from '../components/Seo';
import { Database, ShieldAlert, Cpu, Layers } from 'lucide-react';

export function DataMethodsPage() {
  return (
    <div className="page methods-page">
      <Seo
        title="Data Sources & Analytical Methods | Groundwater"
        description="Documentation of hydrological datasets, measurement intervals, data processing protocols, and methodological limits for observational pattern analysis."
        path="/data-and-methods"
      />

      <div className="container">
        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">Official CGWB & IMD Provenance</span>
            <span className="meta-text">Technical Documentation</span>
          </div>
          <h1 className="page-heading">Hydrological Data Sources and Methodological Scope</h1>
          <p className="page-lead">
            Review the observation protocols, sensor verification schedules, and analytical principles governing
            groundwater level observations, precipitation records, and recharge structures.
          </p>
        </header>

        {/* Data Architecture */}
        <section className="methods-section">
          <h2 className="section-title">Telemetry and Data Sources</h2>
          <div className="methods-grid">
            <div className="method-card">
              <div className="method-icon">
                <Cpu size={24} />
              </div>
              <h3 className="method-heading">Piezometric Water Level Telemetry</h3>
              <p className="method-text">
                Groundwater levels are recorded via submersible vented pressure transducers installed in dedicated
                piezometers. Readings are logged automatically and calibrated periodically against manual electric
                contact sounding tapes. Observations denote depth to water table in meters below ground level (m bgl).
              </p>
            </div>

            <div className="method-card">
              <div className="method-icon">
                <Database size={24} />
              </div>
              <h3 className="method-heading">Meteorological Precipitation Logs</h3>
              <p className="method-text">
                Rainfall data is acquired from automated tipping-bucket rain gauges situated across regional catchment
                zones. Daily cumulative values are aggregated into bi-monthly intervals to match observation well
                logging frequencies.
              </p>
            </div>

            <div className="method-card">
              <div className="method-icon">
                <Layers size={24} />
              </div>
              <h3 className="method-heading">Recharge Structure Status</h3>
              <p className="method-text">
                While aggregate district-level intervention tallies are published under national programs (Jal Shakti Abhiyan),
                individual geotagged point coordinates (exact latitude, longitude, and commissioning year) are restricted in
                departmental MIS systems and unavailable in open databases. In accordance with scientific data rules, they are reported as missing rather than synthetically filled.
              </p>
            </div>
          </div>
        </section>

        {/* Causality Disclaimer Section */}
        <section className="causality-section">
          <div className="alert-banner">
            <ShieldAlert size={28} className="alert-icon" />
            <div>
              <h2 className="alert-heading">Critical Methodological Principle: Correlation vs. Causation</h2>
              <p className="alert-body">
                The Groundwater Trend Dashboard is strictly an observational visualization tool. It presents empirical
                time-series and geospatial relationships. The presence of a recharge structure followed by a subsequent
                rise in local water table elevation does not constitute evidence of direct causation.
              </p>
            </div>
          </div>

          <div className="factors-card">
            <h3 className="factors-heading">Confounding Hydrological Factors</h3>
            <ul className="factors-list">
              <li>
                <strong>Regional Precipitation Timing:</strong> Seasonal monsoon rainfall exerts the primary regional
                forcing on groundwater recharge across entire basin scales.
              </li>
              <li>
                <strong>Subsurface Lithology:</strong> Heterogeneous soil porosity, bedrock fracturing, and hydraulic
                conductivity dictate water movement independently of surface structure proximity.
              </li>
              <li>
                <strong>Unmetered Groundwater Extraction:</strong> Agricultural irrigation pumping and municipal tube-well
                draft can mask or distort local recharge signatures.
              </li>
              <li>
                <strong>Infiltration Delay & Residence Time:</strong> Vadose zone transit times cause variable latency
                between surface pooling in recharge basins and deep aquifer response.
              </li>
            </ul>
          </div>
        </section>

        {/* Analytical Verification */}
        <section className="verification-section">
          <h2 className="section-title">Quality Assurance and Screening</h2>
          <div className="text-content">
            <p>
              All incoming telemetry undergoes outlier detection, automated drift compensation, and baseline verification
              against historical regional hydrographs. When sensor anomalies or data gaps occur, records are flagged and
              withheld until physical site inspection confirms operational fidelity.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
