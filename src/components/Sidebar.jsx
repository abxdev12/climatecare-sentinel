import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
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
  const [collapsed, setCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState(
    Object.fromEntries(navSections.map((_, i) => [i, true]))
  );

  const toggleSection = (idx) => {
    setExpandedSections((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      className="h-screen bg-navy-500 flex flex-col fixed left-0 top-0 z-50 overflow-hidden"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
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
                {section.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `nav-link group ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
                    }
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="shrink-0 h-12 border-t border-white/10 flex items-center justify-center text-gray-500 hover:text-white transition-colors"
      >
        <ChevronDown
          className={`w-4 h-4 transition-transform ${collapsed ? '-rotate-90' : 'rotate-90'}`}
        />
      </button>
    </motion.aside>
  );
}
