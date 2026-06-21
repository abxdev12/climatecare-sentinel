import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchX, MapPin, Search, ArrowRight } from 'lucide-react';
import useStore from '../utils/store';

export default function CityNotFound({ city }) {
  const [newInput, setNewInput] = useState('');

  const handleRetry = (e) => {
    e.preventDefault();
    const val = newInput.trim();
    if (!val) return;
    useStore.getState().clearData();
    useStore.getState().setLocation(val);
    setTimeout(() => useStore.getState().fetchAllData(), 50);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md text-center"
      >
        {/* Big 404 visual */}
        <motion.div
          initial={{ rotate: -10, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-red-50 border border-red-200 mb-6"
        >
          <SearchX className="w-10 h-10 text-red-400" />
        </motion.div>

        <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">404</h1>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">City Not Found</h2>
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          We couldn't find <span className="font-semibold text-gray-600">&quot;{city}&quot;</span>.
          Check the spelling or try a nearby major city.
        </p>

        {/* Try again */}
        <form onSubmit={handleRetry} className="relative max-w-sm mx-auto">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={newInput}
            onChange={(e) => setNewInput(e.target.value)}
            placeholder="Try another city..."
            className="w-full pl-12 pr-14 py-4 rounded-2xl border border-gray-200 bg-white text-sm shadow-lg shadow-gray-200/50
                       focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-400
                       transition-all placeholder:text-gray-300 text-gray-900"
          />
          <button
            type="submit"
            disabled={!newInput.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-navy-500 text-white
                       hover:bg-navy-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Suggestions */}
        <div className="mt-6">
          <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-2">Try a major city</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Sydney'].map((c) => (
              <button
                key={c}
                onClick={() => {
                  useStore.getState().clearData();
                  useStore.getState().setLocation(c);
                  setTimeout(() => useStore.getState().fetchAllData(), 50);
                }}
                className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-medium text-gray-600
                           hover:border-navy-300 hover:text-navy-600 transition-all cursor-pointer"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
