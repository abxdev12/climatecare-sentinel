import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import Analytics from './pages/Analytics';
import useStore from './utils/store';

export default function App() {
  const collapsed = useStore((s) => s.sidebarCollapsed);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-[#070b19]">
        <Sidebar />
        <div 
          className={`flex-1 min-h-screen transition-all duration-[#250ms] ease-out ${
            collapsed ? 'ml-[72px]' : 'ml-[260px]'
          }`}
        >
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </div>
      </div>
    </BrowserRouter>
  );
}
