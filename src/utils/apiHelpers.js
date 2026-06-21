/**
 * Format a number for display with commas and abbreviations.
 */
export function formatNumber(num) {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return num.toLocaleString();
  return num.toString();
}

/**
 * Get severity color class based on value threshold.
 */
export function getSeverityColor(value, type = 'risk') {
  if (type === 'aqi') {
    if (value <= 50) return 'text-emerald-400';
    if (value <= 100) return 'text-amber-400';
    if (value <= 150) return 'text-orange-400';
    return 'text-rose-400';
  }
  // risk-based
  if (value <= 33) return 'text-emerald-400';
  if (value <= 66) return 'text-amber-400';
  return 'text-rose-400';
}

/**
 * Get severity background color for badges.
 */
export function getSeverityBg(value) {
  if (value <= 33) return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
  if (value <= 66) return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
  return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
}

/**
 * Get alert severity styling.
 */
export function getAlertStyle(severity) {
  switch (severity) {
    case 'critical': return 'border-l-4 border-rose-500 bg-rose-950/20 text-rose-200';
    case 'warning': return 'border-l-4 border-amber-500 bg-amber-950/20 text-amber-200';
    case 'info': return 'border-l-4 border-cyan-500 bg-cyan-950/20 text-cyan-200';
    default: return 'border-l-4 border-slate-500 bg-slate-900/30 text-slate-300';
  }
}

/**
 * Get alert icon color.
 */
export function getAlertColor(severity) {
  switch (severity) {
    case 'critical': return 'text-rose-400';
    case 'warning': return 'text-amber-400';
    case 'info': return 'text-cyan-400';
    default: return 'text-slate-400';
  }
}

/**
 * Get risk level color for map zones.
 */
export function getZoneColor(risk) {
  if (risk <= 33) return '#10b981'; // emerald-500
  if (risk <= 50) return '#f59e0b'; // amber-500
  if (risk <= 66) return '#f97316'; // orange-500
  return '#f43f5e'; // rose-500
}
