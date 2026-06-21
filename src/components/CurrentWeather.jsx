import { motion } from 'framer-motion';
import {
  Sun, CloudSun, Cloud, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, Thermometer, Droplets, Wind,
} from 'lucide-react';

const weatherCodes = {
  0: { icon: Sun, label: 'Clear Sky' },
  1: { icon: CloudSun, label: 'Mainly Clear' },
  2: { icon: CloudSun, label: 'Partly Cloudy' },
  3: { icon: Cloud, label: 'Overcast' },
  45: { icon: CloudFog, label: 'Foggy' },
  48: { icon: CloudFog, label: 'Depositing Rime Fog' },
  51: { icon: CloudDrizzle, label: 'Light Drizzle' },
  53: { icon: CloudDrizzle, label: 'Moderate Drizzle' },
  55: { icon: CloudDrizzle, label: 'Dense Drizzle' },
  56: { icon: CloudDrizzle, label: 'Light Freezing Drizzle' },
  57: { icon: CloudDrizzle, label: 'Dense Freezing Drizzle' },
  61: { icon: CloudRain, label: 'Slight Rain' },
  63: { icon: CloudRain, label: 'Moderate Rain' },
  65: { icon: CloudRain, label: 'Heavy Rain' },
  66: { icon: CloudRain, label: 'Light Freezing Rain' },
  67: { icon: CloudRain, label: 'Heavy Freezing Rain' },
  71: { icon: CloudSnow, label: 'Slight Snow' },
  73: { icon: CloudSnow, label: 'Moderate Snow' },
  75: { icon: CloudSnow, label: 'Heavy Snow' },
  77: { icon: CloudSnow, label: 'Snow Grains' },
  80: { icon: CloudRain, label: 'Slight Rain Showers' },
  81: { icon: CloudRain, label: 'Moderate Rain Showers' },
  82: { icon: CloudRain, label: 'Violent Rain Showers' },
  85: { icon: CloudSnow, label: 'Slight Snow Showers' },
  86: { icon: CloudSnow, label: 'Heavy Snow Showers' },
  95: { icon: CloudLightning, label: 'Thunderstorm' },
  96: { icon: CloudLightning, label: 'Thunderstorm with Hail' },
  99: { icon: CloudLightning, label: 'Thunderstorm with Heavy Hail' },
};

export default function CurrentWeather({ weather, geo }) {
  if (!weather?.current) return null;

  const code = weather.current.weather_code ?? 0;
  const W = weatherCodes[code] || { icon: Sun, label: 'Unknown' };
  const Icon = W.icon;
  const temp = Math.round(weather.current.temperature_2m);
  const feels = Math.round(weather.current.apparent_temperature);
  const humidity = weather.current.relative_humidity_2m;
  const precip = weather.current.precipitation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4 sm:p-6"
    >
      {/* Header — stacks on mobile */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="section-title mb-1">Current Weather</h3>
          <p className="text-xs text-slate-400 mt-0.5">{geo?.name}, {geo?.country}</p>
        </div>
        <div className="flex items-center gap-2 self-start">
          <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-accent-cyan shrink-0" />
          <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{temp}°</span>
        </div>
      </div>

      <p className="text-sm text-slate-300 mb-4">{W.label} — Feels like {feels}°</p>

      {/* Metric cards — 1 col on mobile, 3 on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-center">
          <Thermometer className="w-4 h-4 text-cyan-400 mx-auto mb-1.5" />
          <p className="text-lg font-extrabold text-white">{temp}°C</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">Temperature</p>
        </div>
        <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20 text-center">
          <Droplets className="w-4 h-4 text-blue-400 mx-auto mb-1.5" />
          <p className="text-lg font-extrabold text-white">{humidity}%</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">Humidity</p>
        </div>
        <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/20 text-center">
          <Wind className="w-4 h-4 text-purple-400 mx-auto mb-1.5" />
          <p className="text-lg font-extrabold text-white">{precip ?? 0} mm</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">Precipitation</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-[#1e293b]/50 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-400">
        <span><span className="font-semibold text-slate-300">Feels Like</span> {feels}°C</span>
        <span><span className="font-semibold text-slate-300">Weather Code</span> {code}</span>
      </div>
    </motion.div>
  );
}
