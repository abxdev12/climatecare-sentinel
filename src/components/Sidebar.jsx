import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Sun,
  Wind,
  Thermometer,
  Map,
  Activity,
  HeartPulse,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';
import useStore from '../utils/store';

const navSections = [
  {
    label: 'Main',
    items: [
      { path: '/', icon: LayoutDashboard, label: 'Overview' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { path: '/analytics?tab=weather', icon: Sun, label: 'Current Weather' },
      { path: '/analytics?tab=air', icon: Wind, label: 'Air Quality' },
      { path: '/analytics?tab=temp', icon: Thermometer, label: 'Temperature' },
      { path: '/analytics?tab=map', icon: Map, label: 'Risk Map' },
      { path: '/analytics?tab=forecast', icon: Activity, label: 'Hospital Forecast' },
      { path: '/analytics?tab=risks', icon: HeartPulse, label: 'Health Risks' },
      { path: '/analytics?tab=alerts', icon: AlertTriangle, label: 'Alerts' },
    ],
  },
];

export default function Sidebar() {
  const collapsed = useStore((s) => s.sidebarCollapsed);
  const toggleCollapsed = useStore((s) => s.toggleSidebar);
  
  const [expandedSections, setExpandedSections] = useState(
    Object.fromEntries(navSections.map((_, i) => [i, true]))
  );
  const location = useLocation();

  const toggleSection = (idx) => {
    setExpandedSections((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      className="h-screen bg-[#070b19] border-r border-[#1e293b]/40 flex flex-col fixed left-0 top-0 z-50 overflow-hidden"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-[#1e293b]/40 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center">
          <Activity className="w-4 h-4 text-accent-cyan" />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="truncate"
          >
            <h1 className="text-sm font-bold text-white tracking-tight">ClimateCare</h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Sentinel</p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2 scrollbar-thin">
        {navSections.map((section, idx) => (
          <div key={section.label}>
            {!collapsed && (
              <button
                onClick={() => toggleSection(idx)}
                className="flex items-center justify-between w-full px-2 py-1.5 group"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                  {section.label}
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-gray-600 transition-transform duration-200 ${
                    expandedSections[idx] ? 'rotate-0' : '-rotate-90'
                  }`}
                />
              </button>
            )}
            {expandedSections[idx] && (
              <div className="space-y-0.5 mt-1">
                {section.items.map((item) => {
                  const query = item.path.includes('?') ? item.path.substring(item.path.indexOf('?')) : '';
                  const isActive = item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname === '/analytics' && (
                        location.search === query || 
                        (location.search === '' && query === '?tab=weather')
                      );

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={`nav-link group ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`}
                      title={collapsed ? item.label : undefined}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={toggleCollapsed}
        className="shrink-0 h-12 border-t border-[#1e293b]/40 flex items-center justify-center text-slate-500 hover:text-white hover:bg-slate-800/10 transition-colors cursor-pointer"
      >
        <ChevronDown
          className={`w-4 h-4 transition-transform ${collapsed ? '-rotate-90' : 'rotate-90'}`}
        />
      </button>
    </motion.aside>
  );
}
