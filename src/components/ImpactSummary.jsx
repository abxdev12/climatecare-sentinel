import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HeartPulse, Activity, Timer, Cloud } from 'lucide-react';

const impactItems = [
  { id: 'erVisitsAvoided', icon: HeartPulse, label: 'ER Visits Avoided', color: 'text-green-500', bg: 'bg-green-50', suffix: '' },
  { id: 'icuOverloadPrevented', icon: Activity, label: 'ICU Overload Prevented', color: 'text-cyan-500', bg: 'bg-cyan-50', suffix: '' },
  { id: 'responseTimeImprovement', icon: Timer, label: 'Response Time Improve', color: 'text-purple-500', bg: 'bg-purple-50', suffix: '%' },
  { id: 'co2Reduced', icon: Cloud, label: 'CO₂ Reduced (tons)', color: 'text-orange-500', bg: 'bg-orange-50', suffix: '' },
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
        <p className="text-xs text-gray-400">Intervention effectiveness metrics</p>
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
              <div className={`inline-flex p-2 rounded-lg ${item.bg} mb-2`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                <AnimatedCounter target={value} suffix={item.suffix} />
              </p>
              <p className="text-[11px] text-gray-500 font-medium mt-1">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
