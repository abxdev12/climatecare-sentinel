import { motion } from 'framer-motion';
import { AlertTriangle, Wind, HeartPulse, Clock } from 'lucide-react';
import { getAlertStyle, getAlertColor } from '../utils/apiHelpers';

const alertIcons = {
  Heatwave: AlertTriangle,
  'Air Quality': Wind,
  'Hospital Load': HeartPulse,
};

const severityLabels = {
  critical: 'CRITICAL',
  warning: 'WARNING',
  info: 'INFO',
};

export default function AlertsPanel({ alerts }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="card p-4 sm:p-5"
    >
      <div className="flex items-start sm:items-center justify-between gap-2 mb-4">
        <div className="min-w-0">
          <h3 className="section-title mb-1">Recent Alerts</h3>
          <p className="text-xs text-slate-400">{alerts.length} active alerts</p>
        </div>
        <span className="badge bg-rose-500/10 text-rose-400 border border-rose-500/20 shrink-0">
          {alerts.filter((a) => a.severity === 'critical').length} Critical
        </span>
      </div>

      <div className="space-y-2 max-h-[320px] sm:max-h-[420px] overflow-y-auto pr-1">
        {alerts.map((alert, idx) => {
          const Icon = alertIcons[alert.type] || AlertTriangle;
          const style = getAlertStyle(alert.severity);
          const iconColor = getAlertColor(alert.severity);

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-3 rounded-lg ${style} transition-all hover:shadow-[0_0_12px_rgba(244,63,94,0.05)] cursor-pointer`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${iconColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                      {alert.type}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">
                      {severityLabels[alert.severity]}
                    </span>
                  </div>
                  <p className="text-[13px] text-slate-300 leading-relaxed">{alert.message}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span className="text-[10px] text-slate-400">{alert.time}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
