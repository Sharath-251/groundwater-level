import { useState } from 'react';
import { BarChart2, Table2 } from 'lucide-react';
import type { PrePostEntry } from '../types/data';

interface PrePostChartProps {
  entries: PrePostEntry[];
  districtName: string;
  lastUpdated: string;
}

export function PrePostChart({ entries, districtName, lastUpdated }: PrePostChartProps) {
  const [showTable, setShowTable] = useState(false);

  if (entries.length === 0) {
    return (
      <section className="chart-section">
        <h2 className="section-title">Pre- vs Post-Monsoon Seasonal Change</h2>
        <div className="empty-state">Insufficient paired May/Nov readings to compute seasonal change in {districtName}.</div>
      </section>
    );
  }

  const maxAbs = Math.max(...entries.map((e) => Math.abs(e.medianChangeM)), 1);
  const yearRange = `${entries[0].year} to ${entries[entries.length - 1].year}`;
  const positiveYears = entries.filter((e) => e.medianChangeM > 0).length;
  const summaryText = `Across ${entries.length} years (${yearRange}) in ${districtName}, median post-monsoon (Nov) water levels were shallower than pre-monsoon (May) in ${positiveYears} of ${entries.length} years (positive = recovery).`;

  return (
    <section className="chart-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Pre- vs Post-Monsoon Water Level Change</h2>
          <p className="chart-subtitle">
            District median (May depth minus Nov depth, in metres) &bull; Positive = water table rose after monsoon
          </p>
        </div>
        <button
          type="button"
          className="btn-outline"
          onClick={() => setShowTable((v) => !v)}
          aria-pressed={showTable}
        >
          {showTable ? <BarChart2 size={15} /> : <Table2 size={15} />}
          <span>{showTable ? 'View as chart' : 'View as table'}</span>
        </button>
      </div>

      {!showTable ? (
        <div className="chart-container">
          <div className="chart-display-wrapper">
            <svg
              className="trend-svg"
              viewBox="0 0 820 260"
              role="img"
              aria-label={`Pre vs post monsoon change in ${districtName}: ${summaryText}`}
            >
              <line x1="60" y1="130" x2="780" y2="130" stroke="#64748b" strokeWidth="1.5" />
              <text x="8" y="34" fill="#009E73" fontSize="11">+{maxAbs.toFixed(1)} m</text>
              <text x="8" y="134" fill="#94a3b8" fontSize="11">0.0 m</text>
              <text x="8" y="234" fill="#D55E00" fontSize="11">-{maxAbs.toFixed(1)} m</text>

              {entries.map((e, i) => {
                const x = 80 + (i * 680) / Math.max(entries.length - 1, 1);
                const h = (Math.abs(e.medianChangeM) / maxAbs) * 95;
                const y = e.medianChangeM >= 0 ? 130 - h : 130;
                const color = e.medianChangeM >= 0 ? '#009E73' : '#D55E00';
                const barW = Math.max(8, Math.min(20, 500 / entries.length));
                const showYear = entries.length <= 12 || i % 2 === 0 || i === entries.length - 1;
                return (
                  <g key={e.year}>
                    <rect x={x - barW / 2} y={y} width={barW} height={h} fill={color} rx="2">
                      <title>{`${e.year}: ${e.medianChangeM >= 0 ? '+' : ''}${e.medianChangeM.toFixed(2)} m (n = ${e.n} wells)`}</title>
                    </rect>
                    {showYear && (
                      <text x={x} y={248} fill="#94a3b8" fontSize="10" textAnchor="middle">
                        {e.year}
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
                <th scope="col">Year</th>
                <th scope="col">Median May&minus;Nov Change (m)</th>
                <th scope="col">Wells with Paired Readings (n)</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.year}>
                  <td>{e.year}</td>
                  <td className="highlight-cell">
                    {e.medianChangeM >= 0 ? '+' : ''}
                    {e.medianChangeM.toFixed(2)} m
                  </td>
                  <td>n = {e.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="chart-summary-sentence">{summaryText}</p>
      <p className="chart-source-line">
        Source: Central Ground Water Board (CGWB) &bull; Units: metres (m) &bull; Date range: {yearRange} &bull; Last updated: {lastUpdated}
      </p>
    </section>
  );
}
