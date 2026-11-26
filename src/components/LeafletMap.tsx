import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface WellFeatureProps {
  id: string;
  d: string; // district slug
  t: string; // type initial
  tr: 'rising' | 'falling' | 'stable' | 'insufficient data';
  sl: number | null;
  n: number;
  ld: string | null;
  lv: number | null;
}

interface LeafletMapProps {
  selectedDistrict: string;
}

// Okabe-Ito colour-blind-safe palette
const TREND_COLORS: Record<string, string> = {
  falling: '#D55E00',
  rising: '#009E73',
  stable: '#56B4E9',
  'insufficient data': '#64748B',
};

export default function LeafletMap({ selectedDistrict }: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const [geoData, setGeoData] = useState<GeoJSON.FeatureCollection<GeoJSON.Point, WellFeatureProps> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/data/wells.geojson')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setGeoData(data))
      .catch((err) => setError(`Failed to load wells GeoJSON: ${err.message}`));
  }, []);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [15.0, 76.2],
      zoom: 7,
      minZoom: 6,
      maxZoom: 15,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer || !geoData) return;

    layer.clearLayers();
    const filtered =
      selectedDistrict === 'all'
        ? geoData.features
        : geoData.features.filter((f) => f.properties.d === selectedDistrict);

    const bounds: L.LatLngExpression[] = [];
    for (const feat of filtered) {
      const [lon, lat] = feat.geometry.coordinates;
      const p = feat.properties;
      const color = TREND_COLORS[p.tr] || '#64748B';
      bounds.push([lat, lon]);

      const marker = L.circleMarker([lat, lon], {
        radius: selectedDistrict === 'all' ? 4 : 6,
        color: '#0f172a',
        weight: 1,
        fillColor: color,
        fillOpacity: 0.85,
      });

      const slopeStr = p.sl !== null ? `${p.sl > 0 ? '+' : ''}${p.sl} m/yr` : 'insufficient data';
      const depthStr = p.lv !== null ? `${p.lv} m bgl (${p.ld})` : 'Missing';
      marker.bindPopup(
        `<div style="min-width:190px;font-family:system-ui,sans-serif;">
          <strong>Well ${p.id}</strong><br/>
          District: ${p.d}<br/>
          Trend: <strong>${p.tr}</strong> (${slopeStr})<br/>
          Readings: n = ${p.n}<br/>
          Latest: ${depthStr}<br/>
          <a href="/districts/${p.d}?well=${p.id}">Open district chart &rarr;</a>
        </div>`
      );
      marker.addTo(layer);
    }

    if (bounds.length > 0) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [24, 24], maxZoom: 11 });
    }
  }, [geoData, selectedDistrict]);

  if (error) {
    return <div className="error-state">{error}</div>;
  }

  return (
    <div className="leaflet-wrapper">
      {!geoData && <div className="loading-state">Loading observation wells map...</div>}
      <div
        ref={containerRef}
        className="leaflet-container-box"
        aria-label="Interactive map of Karnataka CGWB observation wells"
      />
    </div>
  );
}
