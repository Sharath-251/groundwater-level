import { Seo } from '../components/Seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Database, ShieldAlert, Cpu, Layers } from 'lucide-react';

export function DataMethodsPage() {
  return (
    <div className="page methods-page">
      <Seo
        title="Data Sources & Analytical Methods | Groundwater"
        description="Official CGWB and IMD data sources, cleaning thresholds, Theil-Sen slope rules, deseasonalized correlation, and known Karnataka data gaps."
        path="/data-and-methods"
      />

      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Data & Methods' }]} />

        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">Official CGWB &amp; IMD Provenance</span>
            <span className="meta-text">Last Updated: 2026-11-26</span>
          </div>
          <h1 className="page-heading">Hydrological Data Sources, Thresholds &amp; Methods</h1>
          <p className="page-lead">
            Full documentation of source provenance, cleaning rules, statistical thresholds, and data gaps across
            Karnataka&apos;s 31 districts.
          </p>
        </header>

        <section className="methods-section">
          <h2 className="section-title">Official Data Sources &amp; Licences</h2>
          <div className="methods-grid">
            <div className="method-card">
              <div className="method-icon"><Cpu size={24} /></div>
              <h3 className="method-heading">CGWB Observation Wells (Groundwater)</h3>
              <p className="method-text">
                <strong>Source:</strong> Central Ground Water Board (CGWB) / India-WRIS (
                <a href="https://indiawris.gov.in/wris/#/Download" target="_blank" rel="noreferrer">indiawris.gov.in</a>).
                <br /><strong>Retrieved:</strong> 2026-11-20 &bull; <strong>Range:</strong> May 1996 &ndash; Jan 2017.
                <br /><strong>Licence:</strong> Govt. of India Open Data / NWIC Terms.
                <br /><strong>Units:</strong> Metres below ground level (m bgl); positive values = deeper water table.
              </p>
            </div>

            <div className="method-card">
              <div className="method-icon"><Database size={24} /></div>
              <h3 className="method-heading">IMD District Monthly Rainfall</h3>
              <p className="method-text">
                <strong>Source:</strong> India Meteorological Department (IMD) via Open Government Data (
                <a href="https://data.gov.in/" target="_blank" rel="noreferrer">data.gov.in</a>).
                <br /><strong>Retrieved:</strong> 2026-11-20 &bull; <strong>Range:</strong> 2004 &ndash; 2010.
                <br /><strong>Licence:</strong> National Data Sharing and Accessibility Policy (NDSAP).
                <br /><strong>Units:</strong> Millimetres per month (mm).
              </p>
            </div>

            <div className="method-card">
              <div className="method-icon"><Layers size={24} /></div>
              <h3 className="method-heading">Artificial Recharge Structures</h3>
              <p className="method-text">
                <strong>Status:</strong> Missing in open data (0 geotagged records). While district aggregates exist under
                Jal Shakti Abhiyan, individual GPS coordinates and commissioning years are restricted inside departmental
                MIS. Per project rules, no synthetic points are created and the recharge comparison module is hidden.
              </p>
            </div>
          </div>
        </section>

        <section className="methods-section" style={{ marginTop: '2rem' }}>
          <h2 className="section-title">Cleaning, Thresholds &amp; Statistical Methods</h2>
          <div className="factors-card">
            <ul className="factors-list">
              <li>
                <strong>Flagging vs Deleting:</strong> Readings &lt; 0 m bgl (55 observations, including 22 occurrences of
                &minus;0.7 m bgl likely from unadjusted measuring-point height) and runs of &ge; 6 identical consecutive
                values (1,964 observations) are <strong>flagged</strong> in outputs and excluded from slope fits rather
                than silently deleted.
              </li>
              <li>
                <strong>Theil-Sen Trend Threshold:</strong> A well receives a Theil-Sen median slope only if it spans
                <strong> &ge; 5.0 years</strong> and has <strong>&ge; 60% of expected quarterly readings</strong> (minimum
                n &ge; 12 valid readings). Wells below this threshold are marked <code>insufficient data</code>. Slopes
                within &plusmn;0.05 m/yr are labelled <code>stable</code>; &gt; +0.05 m/yr = <code>falling</code>;
                &lt; &minus;0.05 m/yr = <code>rising</code>.
              </li>
              <li>
                <strong>Deseasonalized Correlation:</strong> Before computing Pearson <em>r</em> between rainfall and depth,
                each well&apos;s quarterly mean depth and each district&apos;s monthly mean rainfall are subtracted to remove
                the shared monsoon cycle. Requires n &ge; 12 paired observations, with <code>n</code> always displayed.
              </li>
              <li>
                <strong>Known District Gaps:</strong> <em>Vijayanagara</em> (carved from Ballari in 2021) has 0 dedicated
                rows; <em>Chikkaballapura</em>, <em>Ramanagara</em>, and <em>Yadgir</em> lack 2004&ndash;2010 own-district
                IMD rainfall due to post-2007 splits; <em>Chitradurga</em> has 0 CGWB readings in the final Jan 2017 column.
              </li>
            </ul>
          </div>
        </section>

        <section className="causality-section" style={{ marginTop: '2rem' }}>
          <div className="alert-banner">
            <ShieldAlert size={28} className="alert-icon" />
            <div>
              <h2 className="alert-heading">No Causal Claims &amp; Terminology Policy</h2>
              <p className="alert-body">
                Observational association is not causation. Seasonal monsoon variability, aquifer lithology, and pumping
                extraction all influence groundwater levels. This site never claims a recharge structure caused a water
                level change and never uses official CGWB block category labels.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
