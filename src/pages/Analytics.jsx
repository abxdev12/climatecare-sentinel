import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Map, Activity, HeartPulse, AlertTriangle,
  Sun, Wind, Thermometer, Loader2, MapPin,
} from 'lucide-react';
import useStore from '../utils/store';
import Header from '../components/Header';
import RiskMap from '../components/RiskMap';
import ForecastChart from '../components/ForecastChart';
import HealthRisks from '../components/HealthRisks';
import AlertsPanel from '../components/AlertsPanel';
import CurrentWeather from '../components/CurrentWeather';
import AirQualityDetail from '../components/AirQualityDetail';
import TempForecast from '../components/TempForecast';
import CityNotFound from '../components/CityNotFound';

const tabs = [
  { id: 'weather', label: 'Weather', icon: Sun },
  { id: 'air', label: 'Air Quality', icon: Wind },
  { id: 'temp', label: 'Temperature', icon: Thermometer },
  { id: 'map', label: 'Risk Map', icon: Map },
  { id: 'forecast', label: 'Forecast', icon: Activity },
  { id: 'risks', label: 'Health Risks', icon: HeartPulse },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
];

export default function Analytics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'weather';

  const {
    forecastData, alerts, healthRisks, zoneRisks,
    weatherData, airData, geo,
    isLoading, summaryData, location, error,
  } = useStore();

  const setTab = (tab) => {
    setSearchParams({ tab });
  };

  if (!location && !summaryData && !isLoading) {
    return (
      <div className="min-h-screen bg-[#070b19] text-slate-200">
        <Header />
        <div className="flex flex-col items-center justify-center py-24 px-4 bg-[#0f172a]/20 border border-[#1e293b]/50 rounded-2xl max-w-md mx-auto mt-12">
          <MapPin className="w-12 h-12 text-slate-600 mb-4 animate-bounce" />
          <p className="text-sm font-semibold text-slate-300">No location set</p>
          <p className="text-xs text-slate-400 mt-1 text-center">
            Go to{' '}
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 font-semibold underline">
              Overview
            </Link>{' '}
            to enter a city first.
          </p>
        </div>
      </div>
    );
  }

  /* City not found — show 404 */
  if (location && error?.includes?.('not found') && !summaryData) {
    return (
      <div className="min-h-screen bg-[#070b19]">
        <Header />
        <CityNotFound city={location} />
      </div>
    );
  }

  const hasData = !!zoneRisks;

  return (
    <div className="min-h-screen bg-[#070b19] text-slate-200 pb-12">
      <Header />
      <main className="p-3 sm:p-6">
        {/* Tab navigation — scrollable on mobile */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 p-1.5 bg-[#0f172a]/60 backdrop-blur-md rounded-xl border border-[#1e293b]/50 shadow-lg mb-5 overflow-x-auto scrollbar-thin"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {!hasData && isLoading && (
          <div className="flex flex-col items-center justify-center py-20 bg-[#0f172a]/20 rounded-2xl border border-[#1e293b]/50 max-w-sm mx-auto">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mb-3" />
            <p className="text-sm text-slate-400 font-medium">Loading data from free APIs...</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {hasData && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === 'weather' && <CurrentWeather weather={weatherData} geo={geo} />}
              {activeTab === 'air' && <AirQualityDetail air={airData} />}
              {activeTab === 'temp' && <TempForecast weather={weatherData} />}
              {activeTab === 'map' && <RiskMap zones={zoneRisks} />}
              {activeTab === 'forecast' && <ForecastChart data={forecastData} />}
              {activeTab === 'risks' && <HealthRisks data={healthRisks} />}
              {activeTab === 'alerts' && <AlertsPanel alerts={alerts} />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
