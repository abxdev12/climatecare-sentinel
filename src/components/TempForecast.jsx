import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0f172a]/95 backdrop-blur-sm rounded-xl shadow-2xl border border-[#1e293b] p-3 text-slate-200">
      <p className="text-xs font-semibold text-slate-400 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-400">{entry.name}: </span>
          <span className="font-bold text-white">{entry.value}°C</span>
        </p>
      ))}
    </div>
  );
}

export default function TempForecast({ weather }) {
  if (!weather?.hourly?.temperature_2m) return null;

  const hourlyTemp = weather.hourly.temperature_2m;
  const hourlyFeels = weather.hourly.apparent_temperature ?? [];
  const times = weather.hourly.time ?? [];

  // Sample every 3 hours for cleaner display
  const data = [];
  const step = 3;
  for (let i = 0; i < Math.min(hourlyTemp.length, 72); i += step) {
    const t = new Date(times[i] + 'Z');
    const label = `${t.getHours()}:00`;
    data.push({
      time: label,
      Temperature: Math.round(hourlyTemp[i] * 10) / 10,
      'Feels Like': hourlyFeels[i] != null ? Math.round(hourlyFeels[i] * 10) / 10 : null,
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4 sm:p-5"
    >
      <div className="mb-3 sm:mb-4">
        <h3 className="section-title mb-1">Temperature Outlook</h3>
        <p className="text-xs text-slate-400">3-day forecast (3-hour intervals)</p>
      </div>
      <div className="h-[220px] sm:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="feelsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10, fill: '#64748b' }}
              axisLine={{ stroke: '#1e293b' }}
              tickLine={false}
              interval={3}
            />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}°`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="Temperature"
              stroke="#f97316"
              strokeWidth={2.5}
              fill="url(#tempGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="Feels Like"
              stroke="#06b6d4"
              strokeWidth={2}
              strokeDasharray="4 3"
              fill="url(#feelsGrad)"
              dot={false}
              activeDot={{ r: 3, fill: '#06b6d4', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 pt-3 border-t border-[#1e293b]/50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-0.5 rounded bg-orange-500" />
          <span className="text-xs text-slate-400">Temperature</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-0.5 rounded bg-cyan-500 border border-dashed border-cyan-400" />
          <span className="text-xs text-slate-400">Feels Like</span>
        </div>
      </div>
    </motion.div>
  );
}
