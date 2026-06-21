import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Loader2 } from 'lucide-react';
import useStore from '../utils/store';

export default function Header() {
  const [searchInput, setSearchInput] = useState('');
  const location = useStore((s) => s.location);
  const isLoading = useStore((s) => s.isLoading);
  const clearData = useStore((s) => s.clearData);
  const setLocation = useStore((s) => s.setLocation);
  const fetchAllData = useStore((s) => s.fetchAllData);

  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const city = searchInput.trim();
    if (!city || isLoading) return;
    clearData();
    setLocation(city);
    setSearchInput('');
    // Fetch after store update
    setTimeout(() => fetchAllData(), 50);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-16 flex items-center justify-between px-4 sm:px-6 bg-[#070b19]/80 backdrop-blur-md border-b border-[#1e293b]/40 gap-4 sticky top-0 z-40"
    >
      {/* Left: title + date + current location */}
      <div className="flex-1 min-w-0">
        <h2 className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
          ClimateCare Sentinel
        </h2>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          <span className="text-[10px] sm:text-xs text-slate-400 hidden sm:inline">{dateStr}</span>
          <span className="text-[#1e293b] hidden sm:inline">•</span>
          <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
          <span className="text-[11px] sm:text-xs text-slate-200 font-semibold truncate max-w-[100px] sm:max-w-[180px]">
            {location}
          </span>
          <span className="text-[#1e293b]">•</span>
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-cyan-500/80">
            Live Sentinel Feed
          </span>
        </div>
      </div>

      {/* Right: location search bar */}
      <form onSubmit={handleSearch} className="flex items-center gap-1.5 shrink-0">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search city..."
            className="w-28 sm:w-44 pl-8 pr-3 py-1.5 text-xs border border-[#1e293b] rounded-lg bg-[#0f172a]/80 text-white
                       focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                       placeholder:text-slate-500 transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={!searchInput.trim() || isLoading}
          className="p-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500 transition-all
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Search className="w-3.5 h-3.5" />
          )}
        </button>
      </form>
    </motion.header>
  );
}
