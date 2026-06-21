import { motion } from 'framer-motion';
import { Wind, AlertTriangle } from 'lucide-react';

function AQIGauge({ value, label, max, color }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="text-center">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-2">
        <svg className="w-16 h-16 sm:w-20 sm:h-20 -rotate-90" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r="30" fill="none" stroke="#f3f4f6" strokeWidth="6" />
          <circle
            cx="36" cy="36" r="30"
            fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={`${(pct / 100) * 188.5} 188.5`}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm sm:text-lg font-bold text-gray-900">
          {value}
        </span>
      </div>
      <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-500 truncate">{label}</p>
    </div>
  );
}

function aqiColor(v) {
  if (v <= 50) return '#22c55e';
  if (v <= 80) return '#eab308';
  if (v <= 100) return '#f97316';
  if (v <= 120) return '#ef4444';
  return '#7c3aed';
}

function aqiLabel(v) {
  if (v <= 50) return 'Good';
  if (v <= 80) return 'Moderate';
  if (v <= 100) return 'Unhealthy for Sensitive Groups';
  if (v <= 120) return 'Unhealthy';
  return 'Very Unhealthy';
}

export default function AirQualityDetail({ air }) {
  if (!air?.current) return null;

  const eaqi = air.current.european_aqi ?? 0;
  const usAqi = air.current.us_aqi ?? 0;
  const pm25 = air.current.pm2_5 ?? 0;
  const pm10 = air.current.pm10 ?? 0;
  const ozone = air.current.ozone ?? 0;
  const no2 = air.current.nitrogen_dioxide ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4 sm:p-6"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-5">
        <div className={`p-2 rounded-xl shrink-0 ${eaqi > 80 ? 'bg-orange-50' : 'bg-green-50'}`}>
          <Wind className={`w-4 h-4 sm:w-5 sm:h-5 ${eaqi > 80 ? 'text-orange-600' : 'text-green-600'}`} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="section-title">Air Quality Index</h3>
          <p className="text-xs text-gray-400 mt-0.5">European AQI Standard</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{eaqi}</p>
          <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold leading-tight" style={{ color: aqiColor(eaqi) }}>
            {aqiLabel(eaqi)}
          </p>
        </div>
      </div>

      {/* Warning */}
      {eaqi >= 80 && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-orange-50 border border-orange-200 mb-4">
          <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
          <p className="text-xs text-orange-700">
            AQI elevated. Sensitive groups should limit outdoor activity.
          </p>
        </div>
      )}

      {/* Gauges — 2 cols mobile, 4 on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5">
        <AQIGauge value={Math.round(pm25 * 10) / 10} label="PM2.5" max={50} color="#f97316" />
        <AQIGauge value={Math.round(pm10 * 10) / 10} label="PM10" max={80} color="#eab308" />
        <AQIGauge value={Math.round(ozone)} label="O₃" max={120} color="#06b6d4" />
        <AQIGauge value={Math.round(no2)} label="NO₂" max={100} color="#a855f7" />
      </div>

      {/* Breakdown — no fixed widths, responsive */}
      <div className="border-t border-gray-100 pt-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-3">Pollutant Breakdown</p>
        <div className="space-y-2.5">
          {[
            { label: 'PM2.5', value: pm25, unit: 'µg/m³', color: '#f97316', max: 50 },
            { label: 'PM10', value: pm10, unit: 'µg/m³', color: '#eab308', max: 80 },
            { label: 'Ozone (O₃)', value: ozone, unit: 'ppb', color: '#06b6d4', max: 120 },
            { label: 'Nitrogen Dioxide (NO₂)', value: no2, unit: 'ppb', color: '#a855f7', max: 100 },
            { label: 'US AQI', value: usAqi, unit: '', color: '#22c55e', max: 200 },
          ].map((p) => {
            const pct = Math.min(100, (p.value / p.max) * 100);
            const displayVal = typeof p.value === 'number' ? p.value.toFixed(1) : p.value;
            return (
              <div key={p.label} className="flex items-center gap-2 sm:gap-3">
                <span className="text-[11px] sm:text-xs text-gray-600 w-24 sm:w-32 shrink-0 truncate">{p.label}</span>
                <div className="flex-1 h-1.5 sm:h-2 bg-gray-100 rounded-full overflow-hidden min-w-0">
                  <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: p.color }} />
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-gray-900 w-16 sm:w-24 text-right shrink-0">
                  {displayVal} {p.unit}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
