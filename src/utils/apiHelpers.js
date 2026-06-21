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
    if (value <= 50) return 'text-green-500';
    if (value <= 100) return 'text-yellow-500';
    if (value <= 150) return 'text-orange-500';
    return 'text-red-500';
  }
  // risk-based
  if (value <= 33) return 'text-green-500';
  if (value <= 66) return 'text-yellow-500';
  return 'text-red-500';
}

/**
 * Get severity background color for badges.
 */
export function getSeverityBg(value) {
  if (value <= 33) return 'bg-green-100 text-green-700';
  if (value <= 66) return 'bg-yellow-100 text-yellow-700';
  return 'bg-red-100 text-red-700';
}

/**
 * Get alert severity styling.
 */
export function getAlertStyle(severity) {
  switch (severity) {
    case 'critical': return 'border-l-4 border-red-500 bg-red-50';
    case 'warning': return 'border-l-4 border-orange-500 bg-orange-50';
    case 'info': return 'border-l-4 border-cyan-500 bg-cyan-50';
    default: return 'border-l-4 border-gray-400 bg-gray-50';
  }
}

/**
 * Get alert icon color.
 */
export function getAlertColor(severity) {
  switch (severity) {
    case 'critical': return 'text-red-500';
    case 'warning': return 'text-orange-500';
    case 'info': return 'text-cyan-500';
    default: return 'text-gray-400';
  }
}

/**
 * Get risk level color for map zones.
 */
export function getZoneColor(risk) {
  if (risk <= 33) return '#22c55e';
  if (risk <= 50) return '#eab308';
  if (risk <= 66) return '#f97316';
  return '#ef4444';
}
