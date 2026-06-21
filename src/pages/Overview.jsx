import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import useStore from '../utils/store';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import RiskMap from '../components/RiskMap';
import ForecastChart from '../components/ForecastChart';
import AlertsPanel from '../components/AlertsPanel';
import HealthRisks from '../components/HealthRisks';
import RiskTrend from '../components/RiskTrend';
import ImpactSummary from '../components/ImpactSummary';
import CityNotFound from '../components/CityNotFound';

function LoadingSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-5">
            <div className="skeleton h-10 w-10 rounded-lg mb-3" />
            <div className="skeleton h-8 w-24 mb-2" />
            <div className="skeleton h-3 w-32 mb-3" />
            <div className="skeleton h-4 w-20" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 card p-5">
          <div className="skeleton h-4 w-32 mb-4" />
          <div className="skeleton h-[350px] w-full rounded-lg" />
        </div>
        <div className="card p-5">
          <div className="skeleton h-4 w-24 mb-4" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-16 w-full mb-2 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Overview() {
  const {
    summaryData, forecastData, alerts, healthRisks,
    riskTrend, impactData, zoneRisks,
    isLoading, error, fetchAllData, location,
  } = useStore();

  /* Auto-fetch on mount when data is null */
  useEffect(() => {
    if (!summaryData && !isLoading) {
      fetchAllData();
    }
  }, [summaryData, isLoading, fetchAllData]);

  return (
    <div className="min-h-screen bg-[#070b19] text-slate-100 pb-12">
      <Header />
      {isLoading && !summaryData && <LoadingSkeleton />}

      {error && error.includes('not found') && !summaryData && (
        <CityNotFound city={location} />
      )}

      {error && !error.includes('not found') && !isLoading && !summaryData && (
        <main className="p-6">
          <div className="flex flex-col items-center justify-center py-20 bg-[#0f172a]/30 rounded-2xl border border-rose-500/10 max-w-lg mx-auto">
            <Loader2 className="w-8 h-8 text-rose-400 mb-4 animate-spin" />
            <p className="text-sm font-semibold text-rose-400">Failed to load data</p>
            <p className="text-xs text-rose-300 mt-1 text-center max-w-md px-6">{error}</p>
            <button onClick={() => fetchAllData()} className="btn-primary mt-4">
              Retry
            </button>
          </div>
        </main>
      )}

      {summaryData && (
        <main className="p-6 space-y-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SummaryCards data={summaryData} />
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <RiskMap zones={zoneRisks} />
            </div>
            <AlertsPanel alerts={alerts} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ForecastChart data={forecastData} />
            </div>
            <HealthRisks data={healthRisks} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RiskTrend data={riskTrend} />
            <ImpactSummary data={impactData} />
          </div>
        </main>
      )}
    </div>
  );
}
