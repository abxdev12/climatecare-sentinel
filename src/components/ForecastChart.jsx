import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-[#0f172a]/95 backdrop-blur-sm rounded-xl shadow-2xl border border-[#1e293b] p-3 text-slate-200">
      <p className="text-xs font-semibold text-slate-400 mb-2">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-400">{entry.name}: </span>
          <span className="font-bold text-white">
            {entry.name === 'ER Visits' ? entry.value.toLocaleString() : entry.value + '%'}
          </span>
        </p>
      ))}
    </div>
  );
}

export default function ForecastChart({ data }) {
  const hasHighStrain = data.some((d) => d.icuOccupancy > 65);
  const lastIcu = data[data.length - 1]?.icuOccupancy || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="card p-4 sm:p-5"
    >
      <div className="flex items-start sm:items-center justify-between gap-2 mb-4">
        <div className="min-w-0">
          <h3 className="section-title mb-1">Hospital Load Forecast</h3>
          <p className="text-xs text-slate-400">72-hour prediction</p>
        </div>
        {hasHighStrain && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="badge bg-rose-500/10 text-rose-400 border border-rose-500/20 shrink-0 animate-pulse"
          >
            ⚠ High Strain
          </motion.span>
        )}
      </div>
      <div className="h-[220px] sm:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={{ stroke: '#1e293b' }}
              tickLine={false}
            />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v.toLocaleString()}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v + '%'}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              iconType="circle"
              iconSize={8}
            />
            <ReferenceLine
              y={65}
              yAxisId="right"
              stroke="#f43f5e"
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{
                value: 'ICU Threshold',
                position: 'right',
                fontSize: 10,
                fill: '#f43f5e',
              }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="erVisits"
              name="ER Visits"
              stroke="#f97316"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="icuOccupancy"
              name="ICU Occupancy"
              stroke="#06b6d4"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-[#1e293b]/50">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
            <span className="text-xs text-slate-400">ER Visits</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 shrink-0" />
            <span className="text-xs text-slate-400">ICU Occupancy</span>
          </div>
        </div>
        <span className="text-xs text-slate-400">
          Current ICU: <span className="font-bold text-slate-200">{lastIcu}%</span>
        </span>
      </div>
    </motion.div>
  );
}
