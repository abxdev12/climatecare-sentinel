import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  return (
    <div className="bg-[#0f172a]/95 backdrop-blur-sm rounded-xl shadow-2xl border border-[#1e293b] p-3 text-slate-200">
      <p className="text-xs font-semibold text-slate-400 mb-1">{label}</p>
      <p className="text-lg font-bold text-white">{val}%</p>
      <p className="text-xs text-slate-400 mt-0.5">
        {val > 62 ? '⚠ Elevated' : val > 55 ? '→ Stable' : '✓ Normal'}
      </p>
    </div>
  );
}

export default function RiskTrend({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="section-title mb-1">Risk Trend (7 Days)</h3>
          <p className="text-xs text-slate-400">Overall risk progression</p>
        </div>
        <span className="badge bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm font-semibold">
          +7% this week
        </span>
      </div>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={{ stroke: '#1e293b' }}
              tickLine={false}
            />
            <YAxis
              domain={[30, 90]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v + '%'}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="risk"
              stroke="#f97316"
              strokeWidth={2.5}
              fill="url(#riskGradient)"
              dot={{ r: 3, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }}
              activeDot={{ r: 5, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
