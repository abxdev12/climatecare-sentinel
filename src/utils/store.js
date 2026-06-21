import { create } from 'zustand';
import { fetchFreeDashboardData } from './freeApi';

/* Location — default London. On first run, also save to localStorage. */
const useStore = create((set, get) => ({
  /* Always starts on London. Use the header search bar to change. */
  location: 'London',
  setLocation: (loc) => {
    set({ location: loc });
  },

  /* Sidebar collapse state */
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  /* Data state */
  isLoading: false,
  error: null,

  /* Dashboard data — null until fetched */
  summaryData: null,
  forecastData: null,
  alerts: null,
  healthRisks: null,
  riskTrend: null,
  impactData: null,
  zoneRisks: null,

  /* Raw API data for detail views */
  weatherData: null,
  airData: null,
  geo: null,

  /** Clear all data (used when starting fresh for a new city) */
  clearData: () =>
    set({
      summaryData: null,
      forecastData: null,
      alerts: null,
      healthRisks: null,
      riskTrend: null,
      impactData: null,
      zoneRisks: null,
      weatherData: null,
      airData: null,
      geo: null,
      error: null,
    }),

  /** Fetch all dashboard data from free public APIs (no key needed) */
  fetchAllData: async () => {
    const { location } = get();
    if (!location) return;

    set({ isLoading: true, error: null });

    try {
      const data = await fetchFreeDashboardData(location);

      set({
        summaryData: data.summaryData,
        forecastData: data.forecastData,
        alerts: data.alerts,
        healthRisks: data.healthRisks,
        riskTrend: data.riskTrend,
        impactData: data.impactData,
        zoneRisks: data.zoneRisks,
        weatherData: data.weatherData,
        airData: data.airData,
        geo: data.geo,
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err.message || 'Failed to fetch data',
        isLoading: false,
      });
    }
  },
}));

export default useStore;
