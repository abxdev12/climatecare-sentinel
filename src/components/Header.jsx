import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Loader2 } from 'lucide-react';
import useStore from '../utils/store';

export default function Header() {
  const [dateStr, setDateStr] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const location = useStore((s) => s.location);
  const isLoading = useStore((s) => s.isLoading);
  const clearData = useStore((s) => s.clearData);
  const setLocation = useStore((s) => s.setLocation);
  const fetchAllData = useStore((s) => s.fetchAllData);

  useEffect(() => {
    const now = new Date();
    setDateStr(
      now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    );
  }, []);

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
      className="h-16 flex items-center justify-between px-4 sm:px-6 bg-white border-b border-gray-100 gap-4"
    >
      {/* Left: title + date + current location */}
      <div className="flex-1 min-w-0">
        <h2 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
          ClimateCare Sentinel
        </h2>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          <span className="text-[10px] sm:text-xs text-gray-400 hidden sm:inline">{dateStr}</span>
          <span className="text-gray-200 hidden sm:inline">•</span>
          <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
          <span className="text-[11px] sm:text-xs text-gray-500 font-medium truncate max-w-[100px] sm:max-w-[180px]">
            {location}
          </span>
          <span className="text-gray-200">•</span>
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Open Data
          </span>
        </div>
      </div>

      {/* Right: location search bar */}
      <form onSubmit={handleSearch} className="flex items-center gap-1.5 shrink-0">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Change city..."
            className="w-28 sm:w-44 pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50
                       focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400
                       placeholder:text-gray-300 transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={!searchInput.trim() || isLoading}
          className="p-1.5 rounded-lg bg-navy-500 text-white hover:bg-navy-600 transition-colors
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
