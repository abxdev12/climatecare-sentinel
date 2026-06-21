import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HeartPulse, Activity, Timer, Cloud } from 'lucide-react';

const impactItems = [
  { id: 'erVisitsAvoided', icon: HeartPulse, label: 'ER Visits Prevented', color: 'text-emerald-400', bg: 'bg-emerald-500/5 border border-emerald-500/20', iconBg: 'bg-emerald-500/10', suffix: '' },
  { id: 'icuOverloadPrevented', icon: Activity, label: 'ICU Strain Avoided', color: 'text-cyan-400', bg: 'bg-cyan-500/5 border border-cyan-500/20', iconBg: 'bg-cyan-500/10', suffix: '' },
  { id: 'responseTimeImprovement', icon: Timer, label: 'Response Time Boost', color: 'text-purple-400', bg: 'bg-purple-500/5 border border-purple-500/20', iconBg: 'bg-purple-500/10', suffix: '%' },
  { id: 'co2Reduced', icon: Cloud, label: 'CO₂ Reduced (tons)', color: 'text-orange-400', bg: 'bg-orange-500/5 border border-orange-500/20', iconBg: 'bg-orange-500/10', suffix: '' },
];

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof target !== 'number') return;
    const duration = 1500;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [target]);

  return <>{count.toLocaleString()}{suffix}</>;
}

export default function ImpactSummary({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="card p-5"
    >
      <div className="mb-4">
        <h3 className="section-title mb-1">Impact Summary</h3>
        <p className="text-xs text-slate-400">Intervention effectiveness metrics</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {impactItems.map((item, idx) => {
          const Icon = item.icon;
          const value = data[item.id] || 0;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className={`p-4 rounded-xl ${item.bg} text-center`}
            >
              <div className={`inline-flex p-2 rounded-lg ${item.iconBg} mb-2`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <p className="text-2xl font-extrabold text-white tracking-tight">
                <AnimatedCounter target={value} suffix={item.suffix} />
              </p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
