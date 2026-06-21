import { motion } from 'framer-motion';
import {
  Activity,
  Thermometer,
  Wind,
  Ambulance,
  HeartPulse,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

const cardConfig = {
  overallRisk: { icon: Activity, label: 'Overall Risk Level', suffix: '%' },
  heatRisk: { icon: Thermometer, label: 'Heat Risk', suffix: '%' },
  airQuality: { icon: Wind, label: 'Air Quality (AQI)', suffix: '' },
  erVisits: { icon: Ambulance, label: 'ER Visits (Predicted)', suffix: '' },
  icuStrain: { icon: HeartPulse, label: 'ICU Strain', suffix: '%' },
};

const severityColors = {
  green: {
    bg: 'bg-emerald-950/10 hover:bg-emerald-950/20',
    border: 'border-emerald-500/20 hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]',
    text: 'text-emerald-400',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]',
    iconBg: 'bg-emerald-500/10 border border-emerald-500/20',
  },
  yellow: {
    bg: 'bg-amber-950/10 hover:bg-amber-950/20',
    border: 'border-amber-500/20 hover:border-amber-500/40 hover:shadow-[0_0_20px_rgba(245,158,11,0.1)]',
    text: 'text-amber-400',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.6)]',
    iconBg: 'bg-amber-500/10 border border-amber-500/20',
  },
  orange: {
    bg: 'bg-orange-950/10 hover:bg-orange-950/20',
    border: 'border-orange-500/20 hover:border-orange-500/40 hover:shadow-[0_0_20px_rgba(249,115,22,0.1)]',
    text: 'text-orange-400',
    dot: 'bg-orange-400 shadow-[0_0_8px_rgba(249,115,22,0.6)]',
    iconBg: 'bg-orange-500/10 border border-orange-500/20',
  },
  red: {
    bg: 'bg-rose-950/10 hover:bg-rose-950/20',
    border: 'border-rose-500/20 hover:border-rose-500/40 hover:shadow-[0_0_20px_rgba(244,63,94,0.1)]',
    text: 'text-rose-400',
    dot: 'bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]',
    iconBg: 'bg-rose-500/10 border border-rose-500/20',
  },
};

function Card({ id, data }) {
  const config = cardConfig[id];
  if (!config) return null;

  const Icon = config.icon;
  const colors = severityColors[data.color] || severityColors.green;
  const displayValue = data.format === 'number'
    ? data.value.toLocaleString()
    : data.value + config.suffix;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Object.keys(cardConfig).indexOf(id) * 0.08 }}
      className={`card card-glow p-5 ${colors.bg} ${colors.border}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${colors.iconBg}`}>
          <Icon className={`w-5 h-5 ${colors.text}`} />
        </div>
        <span
          className={`flex items-center gap-1 text-xs font-semibold ${
            data.trend >= 0 ? 'text-rose-400' : 'text-emerald-400'
          }`}
        >
          {data.trend >= 0 ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          {Math.abs(data.trend)}%
        </span>
      </div>
      <p className="text-3xl font-extrabold text-white mb-1 tracking-tight">{displayValue}</p>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{config.label}</p>
      <div className="flex items-center gap-2 mt-2.5">
        <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
        <span className={`text-xs font-bold uppercase tracking-wider ${colors.text}`}>{data.label}</span>
      </div>
    </motion.div>
  );
}

export default function SummaryCards({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {Object.entries(cardConfig).map(([id]) => (
        <Card key={id} id={id} data={data[id]} />
      ))}
    </div>
  );
}
