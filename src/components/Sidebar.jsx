import React from 'react';
import { LayoutDashboard, History, BarChart3, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ currentView, onViewChange, allLeagueMatchesCompleted, tournamentType }) => {
  const menuItems = [
    { id: 'setup', label: 'New Tournament', icon: Settings },
    { id: 'active', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'history', label: 'History Archive', icon: History },
    { id: 'stats', label: 'Player Stats', icon: BarChart3 }
  ];

  return (
    <div className="w-20 md:w-64 h-screen fixed left-0 top-0 bg-dark-900 border-r border-white/10 flex flex-col z-50">
      {/* Logo Area */}
      <div className="h-20 flex items-center justify-center md:justify-start md:px-6 border-b border-white/10">
        <div className="w-10 h-10 rounded bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,243,255,0.4)]">
          <span className="font-black text-white">EF</span>
        </div>
        <span className="font-black text-xl tracking-wider ml-3 hidden md:block text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan truncate">
          ESPORTS
        </span>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-8 px-3 flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          // Disable "Dashboard" if we are in setup phase and haven't started yet
          // But actually, if they click Dashboard when they don't have an active tournament, maybe show an empty state. 
          // For simplicity, we just allow switching.
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`relative flex items-center justify-center md:justify-start px-3 py-4 md:px-4 md:py-3 rounded-xl transition-all duration-300 group
                ${isActive ? 'text-white' : 'text-gray-500 hover:text-white hover:bg-white/5'}
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-transparent border-l-4 border-neon-blue rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={`w-6 h-6 relative z-10 transition-transform duration-300 ${isActive ? 'text-neon-cyan scale-110' : 'group-hover:scale-110 group-hover:text-neon-blue'}`} />
              <span className={`ml-3 font-bold tracking-widest uppercase text-xs hidden md:block relative z-10 transition-colors ${isActive ? 'text-white' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Contextual Action (e.g. Finals pulse button if ready) */}
      {currentView === 'active' && allLeagueMatchesCompleted && tournamentType === 'League + Final' && (
        <div className="p-4 border-t border-white/10 hidden md:block">
          <button 
            onClick={() => document.getElementById('final-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full py-3 bg-neon-purple/20 text-neon-purple border border-neon-purple/50 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-neon-purple hover:text-white transition-all shadow-[0_0_15px_rgba(181,0,255,0.3)] animate-pulse"
          >
            Go to Finals
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
