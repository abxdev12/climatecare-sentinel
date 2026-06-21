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
  green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', dot: 'bg-green-500' },
  yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-600', dot: 'bg-yellow-500' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600', dot: 'bg-orange-500' },
  red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', dot: 'bg-red-500' },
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
        <div className={`p-2 rounded-lg ${colors.bg}`}>
          <Icon className={`w-5 h-5 ${colors.text}`} />
        </div>
        <span
          className={`flex items-center gap-1 text-xs font-medium ${
            data.trend >= 0 ? 'text-red-500' : 'text-green-500'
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
      <p className="text-3xl font-bold text-gray-900 mb-1">{displayValue}</p>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{config.label}</p>
      <div className="flex items-center gap-2 mt-2">
        <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
        <span className={`text-xs font-semibold ${colors.text}`}>{data.label}</span>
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
