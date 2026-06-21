import { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Circle, Popup, useMap } from 'react-leaflet';
import { getZoneColor } from '../utils/apiHelpers';

const legend = [
  { color: '#22c55e', label: 'Low (0-33)' },
  { color: '#eab308', label: 'Moderate (34-50)' },
  { color: '#f97316', label: 'High (51-66)' },
  { color: '#ef4444', label: 'Critical (67-100)' },
];

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

export default function RiskMap({ zones }) {
  const { center, zoom } = useMemo(() => {
    if (!zones || zones.length === 0) {
      return { center: [20, 0], zoom: 2 };
    }
    const avgLat = zones.reduce((s, z) => s + z.lat, 0) / zones.length;
    const avgLng = zones.reduce((s, z) => s + z.lng, 0) / zones.length;
    return { center: [avgLat, avgLng], zoom: 10.5 };
  }, [zones]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card overflow-hidden"
    >
      <div className="p-4 sm:p-5 pb-2 sm:pb-3">
        <h3 className="section-title">Climate Health Risk Map</h3>
      </div>
      <div className="relative h-[260px] sm:h-[400px] w-full">
        <MapContainer
          center={center}
          zoom={zoom}
          zoomControl={false}
          className="h-full w-full"
          attributionControl={false}
        >
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          <MapController center={center} zoom={zoom} />
          {zones?.map((zone) => (
            <Circle
              key={zone.id}
              center={[zone.lat, zone.lng]}
              radius={8000}
              pathOptions={{
                color: getZoneColor(zone.risk),
                fillColor: getZoneColor(zone.risk),
                fillOpacity: 0.35,
                weight: 2,
              }}
            >
              <Popup>
                <div className="text-xs text-slate-800 font-semibold p-0.5">
                  <p className="font-bold border-b border-gray-100 pb-1 mb-1 text-gray-900">{zone.name}</p>
                  <p className="flex items-center gap-1.5">
                    <span>Risk Level:</span>
                    <span className="font-bold text-sm" style={{ color: getZoneColor(zone.risk) }}>{zone.risk}%</span>
                  </p>
                </div>
              </Popup>
            </Circle>
          ))}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 z-[1000] bg-[#0f172a]/95 backdrop-blur-md rounded-xl p-3.5 shadow-2xl border border-[#1e293b]/70">
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-2">Risk Gradient</p>
          <div className="flex flex-col gap-1.5">
            {legend.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-medium text-slate-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
