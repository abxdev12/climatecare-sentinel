import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchX, MapPin, ArrowRight } from 'lucide-react';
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
    <div className="min-h-screen bg-[#070b19] flex items-center justify-center p-6 text-slate-200">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md text-center bg-[#0f172a]/30 border border-[#1e293b]/50 rounded-3xl p-8 backdrop-blur-md shadow-2xl"
      >
        {/* Big 404 visual */}
        <motion.div
          initial={{ rotate: -10, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-rose-950/20 border border-rose-500/30 mb-6"
        >
          <SearchX className="w-10 h-10 text-rose-400" />
        </motion.div>

        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">404</h1>
        <h2 className="text-lg font-bold text-slate-300 mb-2">City Not Found</h2>
        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
          We couldn't find <span className="font-semibold text-cyan-400">&quot;{city}&quot;</span>.
          Check the spelling or try a nearby major city.
        </p>

        {/* Try again */}
        <form onSubmit={handleRetry} className="relative max-w-sm mx-auto">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={newInput}
            onChange={(e) => setNewInput(e.target.value)}
            placeholder="Try another city..."
            className="w-full pl-12 pr-14 py-4 rounded-2xl border border-[#1e293b] bg-[#070b19]/80 text-sm shadow-xl shadow-black/20
                       focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500
                       transition-all placeholder:text-slate-600 text-white"
          />
          <button
            type="submit"
            disabled={!newInput.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white
                       hover:from-cyan-500 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Suggestions */}
        <div className="mt-6">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-3">Try a major city</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Sydney'].map((c) => (
              <button
                key={c}
                onClick={() => {
                  useStore.getState().clearData();
                  useStore.getState().setLocation(c);
                  setTimeout(() => useStore.getState().fetchAllData(), 50);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#0f172a]/60 border border-[#1e293b] text-xs font-semibold text-slate-300
                           hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-pointer"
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
