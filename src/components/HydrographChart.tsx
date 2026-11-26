import { useState } from 'react';
import { Calendar, Download, Table2, BarChart2 } from 'lucide-react';
import type { DistrictWell } from '../types/data';

interface HydrographChartProps {
  well: DistrictWell;
  districtName: string;
  fromYear: string;
  toYear: string;
  lastUpdated: string;
  rainfallSource: string;
}

export function HydrographChart({
  well,
  districtName,
  fromYear,
  toYear,
  lastUpdated,
  rainfallSource,
}: HydrographChartProps) {
  const [showTable, setShowTable] = useState(false);

  const filtered = well.records.filter((r) => {
    const yr = r.date.slice(0, 4);
    if (fromYear && yr < fromYear) return false;
    if (toYear && yr > toYear) return false;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        No observations recorded for {well.id} between {fromYear || 'start'} and {toYear || 'end'}.
      </div>
    );
  }

  const depths = filtered.map((r) => r.d);
  const minDepth = Math.min(...depths);
  const maxDepth = Math.max(...depths);
  const depthRange = Math.max(maxDepth - minDepth, 1);

  const rains = filtered.map((r) => r.r ?? 0);
  const maxRain = Math.max(...rains, 50);

  const dateRange = `${filtered[0].date} to ${filtered[filtered.length - 1].date}`;
  const validCount = filtered.filter((r) => r.d >= 0 && r.d <= 150).length;

  const slopeText =
    well.slope !== null
      ? `Theil-Sen slope is ${well.slope > 0 ? '+' : ''}${well.slope.toFixed(3)} m/yr (${well.trend}, n = ${well.n})`
      : `trend is marked insufficient data (n = ${well.n})`;

  const summaryText = `Across n = ${filtered.length} quarterly readings (${dateRange}) in ${well.id}, depth ranged from ${minDepth.toFixed(2)} m bgl (shallowest) to ${maxDepth.toFixed(2)} m bgl (deepest); overall ${slopeText}.`;

  const handleDownloadCsv = () => {
    const header = [
      `# Source: Central Ground Water Board (CGWB) & ${rainfallSource}`,
      `# District: ${districtName} | Well: ${well.id} (${well.type}) | Units: depth_m_bgl, rainfall_mm | Last Updated: ${lastUpdated}`,
      'date,well_id,district,depth_m_bgl,rainfall_mm,flags',
    ];
    const rows = filtered.map(
      (r) => `${r.date},${well.id},"${districtName}",${r.d},${r.r ?? ''},"${r.f ?? ''}"`
    );
    const blob = new Blob([header.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${districtName.toLowerCase().replace(/\s+/g, '-')}-${well.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="chart-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Hydrograph &amp; Rainfall Pattern — {well.id}</h2>
          <p className="chart-subtitle">
            {well.type} ({well.lat.toFixed(4)}&deg;N, {well.lon.toFixed(4)}&deg;E) &bull; n = {validCount} valid readings
          </p>
        </div>
        <div className="chart-actions">
          {well.latestDate && (
            <span className="official-badge">
              Latest reading: {well.latestDate} ({well.latestDepthM?.toFixed(2)} m bgl)
            </span>
          )}
          <button
            type="button"
            className="btn-outline"
            onClick={() => setShowTable((v) => !v)}
            aria-pressed={showTable}
          >
            {showTable ? <BarChart2 size={15} /> : <Table2 size={15} />}
            <span>{showTable ? 'View as chart' : 'View as table'}</span>
          </button>
          <button type="button" className="btn-outline" onClick={handleDownloadCsv}>
            <Download size={15} />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {!showTable ? (
        <div className="chart-container">
          <div className="chart-legend">
            <div className="legend-item">
              <span className="legend-marker marker-line"></span>
              <span>Depth to Water (m bgl &mdash; deeper = lower on chart)</span>
            </div>
            <div className="legend-item">
              <span className="legend-marker marker-bar"></span>
              <span>Monthly Rainfall (mm, left axis)</span>
            </div>
          </div>
          <div className="chart-display-wrapper">
            <svg
              className="trend-svg"
              viewBox="0 0 820 320"
              role="img"
              aria-label={`Hydrograph for well ${well.id}: ${summaryText}`}
            >
              {/* Grid lines */}
              {[40, 110, 180, 250].map((yPos) => (
                <line key={yPos} x1="55" y1={yPos} x2="745" y2={yPos} stroke="#334155" strokeDasharray="3 3" />
              ))}

              {/* Left Y-axis: Rainfall (mm) */}
              <text x="8" y="44" fill="#7dd3fc" fontSize="11">{Math.round(maxRain)} mm</text>
              <text x="8" y="149" fill="#7dd3fc" fontSize="11">{Math.round(maxRain / 2)} mm</text>
              <text x="8" y="254" fill="#7dd3fc" fontSize="11">0 mm</text>

              {/* Right Y-axis: Inverted Depth (m bgl: shallowest at top y=40, deepest at bottom y=250) */}
              <text x="752" y="44" fill="#f8fafc" fontSize="11">{minDepth.toFixed(1)} m</text>
              <text x="752" y="149" fill="#f8fafc" fontSize="11">{((minDepth + maxDepth) / 2).toFixed(1)} m</text>
              <text x="752" y="254" fill="#f8fafc" fontSize="11">{maxDepth.toFixed(1)} m</text>
              <text x="752" y="272" fill="#94a3b8" fontSize="10">deeper &darr;</text>

              {/* Rainfall bars */}
              {filtered.map((r, i) => {
                const x = 65 + (i * 670) / Math.max(filtered.length - 1, 1);
                const rainVal = r.r ?? 0;
                const barH = (rainVal / maxRain) * 210;
                const barW = Math.max(4, Math.min(14, 520 / filtered.length));
                return (
                  <rect
                    key={`bar-${r.date}`}
                    x={x - barW / 2}
                    y={250 - barH}
                    width={barW}
                    height={barH}
                    fill="#0284c7"
                    opacity="0.45"
                    rx="1"
                  />
                );
              })}

              {/* Depth polyline (shallowest at top y=40, deepest at bottom y=250) */}
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                points={filtered
                  .map((r, i) => {
                    const x = 65 + (i * 670) / Math.max(filtered.length - 1, 1);
                    const y = 40 + ((r.d - minDepth) / depthRange) * 210;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />

              {/* Points & sparse X-axis labels */}
              {filtered.map((r, i) => {
                const x = 65 + (i * 670) / Math.max(filtered.length - 1, 1);
                const y = 40 + ((r.d - minDepth) / depthRange) * 210;
                const showLabel = filtered.length <= 14 || i % Math.ceil(filtered.length / 8) === 0 || i === filtered.length - 1;
                const isFlagged = Boolean(r.f);
                return (
                  <g key={`pt-${r.date}`}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isFlagged ? 4.5 : 3.5}
                      fill={isFlagged ? '#E69F00' : '#38bdf8'}
                      stroke="#0f172a"
                      strokeWidth="1.5"
                    >
                      <title>{`${r.date}: ${r.d} m bgl${r.r !== undefined ? `, ${r.r} mm rain` : ''}${r.f ? ` [${r.f}]` : ''}`}</title>
                    </circle>
                    {showLabel && (
                      <text x={x} y={288} fill="#94a3b8" fontSize="10" textAnchor="middle">
                        {r.date}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Date (YYYY-MM)</th>
                <th scope="col">Depth to Water (m bgl)</th>
                <th scope="col">Rainfall (mm)</th>
                <th scope="col">Quality Flags</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.date}>
                  <td>
                    <span className="date-badge">
                      <Calendar size={12} /> {r.date}
                    </span>
                  </td>
                  <td className="highlight-cell">{r.d.toFixed(2)} m</td>
                  <td>{r.r !== undefined ? `${r.r.toFixed(1)} mm` : 'Missing'}</td>
                  <td>{r.f || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="chart-summary-sentence">{summaryText}</p>
      <p className="chart-source-line">
        Source: Central Ground Water Board (CGWB) &amp; {rainfallSource} &bull; Units: m bgl, mm &bull; Date range: {dateRange} &bull; Last updated: {lastUpdated}
      </p>
    </section>
  );
}
