import { useState, useMemo } from 'react';
import { Seo } from '../components/Seo';
import { OFFICIAL_WELLS, STUDY_LOCATIONS } from '../data/groundwaterData';
import { Filter, Info, Calendar, Droplets, CheckCircle } from 'lucide-react';

export function DashboardPage() {
  const [selectedLocation, setSelectedLocation] = useState<string>('All Districts');
  const [selectedWellId, setSelectedWellId] = useState<string>(OFFICIAL_WELLS[0]?.id || 'W05482');
  const [yearFilter, setYearFilter] = useState<string>('All');

  // Filter wells by district
  const availableWells = useMemo(() => {
    if (selectedLocation === 'All Districts') return OFFICIAL_WELLS;
    return OFFICIAL_WELLS.filter((w) => w.location === selectedLocation);
  }, [selectedLocation]);

  // Active well
  const currentWell = useMemo(() => {
    const found = availableWells.find((w) => w.id === selectedWellId);
    return found || availableWells[0] || OFFICIAL_WELLS[0];
  }, [availableWells, selectedWellId]);

  // Filter records by year
  const filteredRecords = useMemo(() => {
    if (yearFilter === 'All') return currentWell.records;
    return currentWell.records.filter((r) => r.date.startsWith(yearFilter));
  }, [currentWell, yearFilter]);

  // Derived stats
  const minDepth = useMemo(() => {
    if (filteredRecords.length === 0) return 0;
    return Math.min(...filteredRecords.map((r) => r.waterLevelDepthM));
  }, [filteredRecords]);

  const maxDepth = useMemo(() => {
    if (filteredRecords.length === 0) return 0;
    return Math.max(...filteredRecords.map((r) => r.waterLevelDepthM));
  }, [filteredRecords]);

  const totalRainfall = useMemo(() => {
    return filteredRecords.reduce((acc, curr) => acc + curr.rainfallMm, 0);
  }, [filteredRecords]);

  const maxRainfallInPeriod = useMemo(() => {
    if (filteredRecords.length === 0) return 200;
    const maxVal = Math.max(...filteredRecords.map((r) => r.rainfallMm));
    return Math.max(maxVal, 100);
  }, [filteredRecords]);

  return (
    <div className="page dashboard-page">
      <Seo
        title="Groundwater Level Trends & Rainfall Charts"
        description="Analyze historical groundwater depth variations, seasonal recharge patterns, and rainfall correlation records through interactive time-series filters."
        path="/dashboard"
      />

      <div className="container">
        <header className="page-header">
          <div className="header-meta">
            <span className="official-badge">
              <CheckCircle size={12} /> Official CGWB & IMD Data
            </span>
            <span className="meta-text">Karnataka Observation Network</span>
          </div>
          <h1 className="page-heading">Interactive Groundwater Level & Rainfall Trend Analysis</h1>
          <p className="page-lead">
            Inspect observed seasonal water table depths recorded by the Central Ground Water Board (CGWB) alongside
            official monthly rainfall records from the India Meteorological Department (IMD).
          </p>
        </header>

        {/* Filters */}
        <section className="filter-panel" aria-label="Dashboard Filters">
          <div className="filter-header">
            <Filter size={18} />
            <h2 className="filter-title">Observation Filters</h2>
          </div>
          <div className="filter-grid">
            <div className="filter-group">
              <label htmlFor="location-select" className="filter-label">District Selection</label>
              <select
                id="location-select"
                className="filter-select"
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  const matching = OFFICIAL_WELLS.filter(
                    (w) => e.target.value === 'All Districts' || w.location === e.target.value
                  );
                  if (matching.length > 0) {
                    setSelectedWellId(matching[0].id);
                  }
                }}
              >
                {STUDY_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="well-select" className="filter-label">Observation Well (CGWB Code)</label>
              <select
                id="well-select"
                className="filter-select"
                value={currentWell.id}
                onChange={(e) => setSelectedWellId(e.target.value)}
              >
                {availableWells.map((well) => (
                  <option key={well.id} value={well.id}>
                    {well.name} ({well.aquiferType.replace('Monitoring Network', '')})
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="year-select" className="filter-label">Temporal Window</label>
              <select
                id="year-select"
                className="filter-select"
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                <option value="All">Full Period (2005 - 2010)</option>
                <option value="2005">Calendar Year 2005</option>
                <option value="2006">Calendar Year 2006</option>
                <option value="2007">Calendar Year 2007</option>
                <option value="2008">Calendar Year 2008</option>
                <option value="2009">Calendar Year 2009</option>
                <option value="2010">Calendar Year 2010</option>
              </select>
            </div>
          </div>
        </section>

        {/* Summary Metric Cards */}
        <section className="metrics-summary">
          <div className="summary-grid">
            <div className="summary-card">
              <span className="summary-label">Highest Observed Water Level</span>
              <span className="summary-val">{minDepth.toFixed(2)} m bgl</span>
              <span className="summary-desc">Shallowest depth below ground level</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Deepest Observed Drawdown</span>
              <span className="summary-val">{maxDepth.toFixed(2)} m bgl</span>
              <span className="summary-desc">Maximum recorded seasonal depth</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Cumulative Rainfall</span>
              <span className="summary-val">{totalRainfall.toFixed(1)} mm</span>
              <span className="summary-desc">Official IMD precipitation for selected window</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Well Coordinates & Classification</span>
              <span className="summary-val">{currentWell.latitude}&deg;N, {currentWell.longitude}&deg;E</span>
              <span className="summary-desc">{currentWell.aquiferType}</span>
            </div>
          </div>
        </section>

        {/* Visual Trend Chart */}
        <section className="chart-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Hydrograph & Rainfall Pattern</h2>
              <p className="chart-subtitle">
                Official CGWB Water Table Depth (m bgl) and IMD Monthly Precipitation (mm) for {currentWell.name}
              </p>
            </div>
            <span className="official-badge">Authentic Telemetry</span>
          </div>

          <div className="chart-container">
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-marker marker-line"></span>
                <span>Water Table Depth (m bgl - lower on chart is shallower)</span>
              </div>
              <div className="legend-item">
                <span className="legend-marker marker-bar"></span>
                <span>Precipitation (mm)</span>
              </div>
            </div>

            {/* Custom SVG Data Visualization */}
            <div className="chart-display-wrapper">
              <svg className="trend-svg" viewBox="0 0 800 320" preserveAspectRatio="none">
                {/* Horizontal grid lines */}
                <line x1="50" y1="40" x2="760" y2="40" stroke="#334155" strokeDasharray="3 3" />
                <line x1="50" y1="110" x2="760" y2="110" stroke="#334155" strokeDasharray="3 3" />
                <line x1="50" y1="180" x2="760" y2="180" stroke="#334155" strokeDasharray="3 3" />
                <line x1="50" y1="250" x2="760" y2="250" stroke="#334155" strokeDasharray="3 3" />

                {/* Y Axis labels for Rainfall (left, bars) and Depth */}
                <text x="15" y="45" fill="#94a3b8" fontSize="11">{Math.round(maxRainfallInPeriod)}mm</text>
                <text x="15" y="115" fill="#94a3b8" fontSize="11">{Math.round(maxRainfallInPeriod * 0.66)}mm</text>
                <text x="15" y="185" fill="#94a3b8" fontSize="11">{Math.round(maxRainfallInPeriod * 0.33)}mm</text>
                <text x="15" y="255" fill="#94a3b8" fontSize="11">0mm</text>

                {/* Rainfall bars */}
                {filteredRecords.map((r, i) => {
                  const x = 70 + (i * (670 / Math.max(filteredRecords.length - 1, 1)));
                  const barHeight = (r.rainfallMm / maxRainfallInPeriod) * 210;
                  const y = 250 - barHeight;
                  return (
                    <g key={`bar-${r.date}`}>
                      <rect
                        x={x - 10}
                        y={y}
                        width="20"
                        height={barHeight}
                        fill="#0284c7"
                        opacity="0.45"
                        rx="2"
                      />
                      <text x={x} y={270} fill="#94a3b8" fontSize="10" textAnchor="middle">
                        {r.date}
                      </text>
                    </g>
                  );
                })}

                {/* Water Level Line (interpolated across filtered records) */}
                {(() => {
                  if (filteredRecords.length === 0) return null;
                  const range = Math.max(maxDepth - minDepth, 2);
                  const points = filteredRecords.map((r, i) => {
                    const x = 70 + (i * (670 / Math.max(filteredRecords.length - 1, 1)));
                    const y = 40 + ((r.waterLevelDepthM - minDepth) / range) * 210;
                    return `${x},${y}`;
                  }).join(' ');

                  return (
                    <polyline
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      points={points}
                    />
                  );
                })()}

                {/* Data points */}
                {filteredRecords.map((r, i) => {
                  const range = Math.max(maxDepth - minDepth, 2);
                  const x = 70 + (i * (670 / Math.max(filteredRecords.length - 1, 1)));
                  const y = 40 + ((r.waterLevelDepthM - minDepth) / range) * 210;
                  return (
                    <g key={`point-${r.date}`}>
                      <circle cx={x} cy={y} r="5" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
                      <text x={x} y={y - 10} fill="#f1f5f9" fontSize="10" textAnchor="middle">
                        {r.waterLevelDepthM.toFixed(1)}m
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </section>

        {/* Contextual Disclaimer */}
        <section className="disclaimer-callout">
          <div className="callout-header">
            <Info size={18} />
            <h2 className="callout-subheading">Analytical Interpretation Notice</h2>
          </div>
          <p className="callout-explanation">
            Observed variations in groundwater depth demonstrate seasonal responses to monsoon cycles, localized
            pumping, and subsurface infiltration patterns. These visual correlations depict observational patterns only.
            They do not prove that a specific recharge structure caused an observed rise in water levels.
          </p>
        </section>

        {/* Tabular Data View */}
        <section className="table-section">
          <div className="section-header">
            <h2 className="section-title">Telemetry Observation Log</h2>
            <span className="official-badge">Verified CGWB Records</span>
          </div>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Date (YYYY-MM)</th>
                  <th scope="col">Observation Well</th>
                  <th scope="col">District Location</th>
                  <th scope="col">Depth to Water (m bgl)</th>
                  <th scope="col">Rainfall (mm)</th>
                  <th scope="col">Seasonal Phase</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((rec) => (
                  <tr key={rec.date}>
                    <td>
                      <span className="date-badge">
                        <Calendar size={12} /> {rec.date}
                      </span>
                    </td>
                    <td>{currentWell.name}</td>
                    <td>{currentWell.location}</td>
                    <td className="highlight-cell">{rec.waterLevelDepthM.toFixed(2)} m</td>
                    <td>
                      <span className="rain-badge">
                        <Droplets size={12} /> {rec.rainfallMm.toFixed(1)} mm
                      </span>
                    </td>
                    <td>
                      {rec.rainfallMm > 80
                        ? 'Monsoon / Wet Season'
                        : rec.waterLevelDepthM > 10
                        ? 'Pre-Monsoon / Low Table'
                        : 'Post-Monsoon / Recovery'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
