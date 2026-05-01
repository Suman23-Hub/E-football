import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getPlayerGlobalStats } from '../utils/storage';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Trophy, Target, TrendingUp, ShieldAlert, Swords } from 'lucide-react';

const COLORS = ['#00f3ff', '#b500ff', '#facc15', '#ef4444', '#00ffcc', '#ff00ff'];

const PlayerStats = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    setStats(getPlayerGlobalStats());
  }, []);

  if (stats.length === 0) {
    return (
      <div className="flex items-center justify-center h-[80vh] text-center p-8">
        <div>
          <BarChart3Icon className="w-24 h-24 mx-auto text-gray-600 mb-6 opacity-50" />
          <h2 className="text-3xl font-black mb-4 text-white">No Data Available</h2>
          <p className="text-gray-400">Complete tournaments to generate global statistics.</p>
        </div>
      </div>
    );
  }

  // Data for Charts
  const goalData = stats.slice(0, 8).map(p => ({
    name: p.name,
    Scored: p.goalsFor,
    Conceded: p.goalsAgainst
  }));

  const winData = stats.slice(0, 5).map(p => ({
    name: p.name,
    value: p.wins
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-900/95 border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="font-bold text-white mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm font-bold flex justify-between gap-4">
              {entry.name}: <span>{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan mb-2">
          Global Analytics
        </h1>
        <p className="text-gray-400">Lifetime player statistics and performance metrics.</p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="glass-card p-6 border border-yellow-400/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Trophy className="w-16 h-16 text-yellow-400" /></div>
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1">Most Titles</p>
          <h3 className="text-3xl font-black text-white truncate">{stats.sort((a,b)=>b.tournamentWins - a.tournamentWins)[0]?.name || 'N/A'}</h3>
          <p className="text-gray-400 font-mono mt-2">{stats[0]?.tournamentWins || 0} Championships</p>
        </div>
        
        <div className="glass-card p-6 border border-neon-blue/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Target className="w-16 h-16 text-neon-blue" /></div>
          <p className="text-neon-blue text-xs font-bold uppercase tracking-widest mb-1">Top Goalscorer</p>
          <h3 className="text-3xl font-black text-white truncate">{stats.sort((a,b)=>b.goalsFor - a.goalsFor)[0]?.name || 'N/A'}</h3>
          <p className="text-gray-400 font-mono mt-2">{stats.sort((a,b)=>b.goalsFor - a.goalsFor)[0]?.goalsFor || 0} Total Goals</p>
        </div>

        <div className="glass-card p-6 border border-neon-purple/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><TrendingUp className="w-16 h-16 text-neon-purple" /></div>
          <p className="text-neon-purple text-xs font-bold uppercase tracking-widest mb-1">Highest Win %</p>
          <h3 className="text-3xl font-black text-white truncate">{stats.sort((a,b)=>b.winPercentage - a.winPercentage)[0]?.name || 'N/A'}</h3>
          <p className="text-gray-400 font-mono mt-2">{stats.sort((a,b)=>b.winPercentage - a.winPercentage)[0]?.winPercentage || 0}% Win Rate</p>
        </div>

        <div className="glass-card p-6 border border-red-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Swords className="w-16 h-16 text-red-500" /></div>
          <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-1">Most Matches</p>
          <h3 className="text-3xl font-black text-white truncate">{stats.sort((a,b)=>b.matches - a.matches)[0]?.name || 'N/A'}</h3>
          <p className="text-gray-400 font-mono mt-2">{stats.sort((a,b)=>b.matches - a.matches)[0]?.matches || 0} Played</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 glass-card p-6 border border-white/5">
          <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2"><Target className="text-neon-blue w-5 h-5"/> Goals Analysis</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={goalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{fill: '#999'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#666" tick={{fill: '#999'}} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}}/>
                <Bar dataKey="Scored" fill="#00f3ff" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Conceded" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 border border-white/5 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-widest flex items-center gap-2"><Trophy className="text-yellow-400 w-5 h-5"/> Win Distribution</h3>
          <div className="flex-1 min-h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={winData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {winData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Custom Legend */}
            <div className="absolute bottom-0 w-full flex flex-wrap justify-center gap-4 mt-4">
              {winData.map((entry, index) => (
                <div key={`legend-${index}`} className="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="glass-card border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-bold text-white uppercase tracking-widest">Lifetime Player Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-800/50 text-gray-400 text-xs uppercase tracking-widest">
                <th className="p-4 pl-6 font-bold">Player</th>
                <th className="p-4 font-bold text-center">MP</th>
                <th className="p-4 font-bold text-center">W</th>
                <th className="p-4 font-bold text-center">D</th>
                <th className="p-4 font-bold text-center">L</th>
                <th className="p-4 font-bold text-center text-neon-blue">GF</th>
                <th className="p-4 font-bold text-center text-red-500">GA</th>
                <th className="p-4 font-bold text-center">Win %</th>
                <th className="p-4 font-bold text-center text-yellow-400">Titles</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((player, idx) => (
                <tr key={player.name} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center font-bold text-xs" style={{ border: `1px solid ${COLORS[idx % COLORS.length]}`}}>
                        {player.name.substring(0,2).toUpperCase()}
                      </div>
                      <span className="font-bold text-white">{player.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center font-mono text-gray-300">{player.matches}</td>
                  <td className="p-4 text-center font-mono text-gray-300">{player.wins}</td>
                  <td className="p-4 text-center font-mono text-gray-300">{player.draws}</td>
                  <td className="p-4 text-center font-mono text-gray-300">{player.losses}</td>
                  <td className="p-4 text-center font-mono text-neon-blue font-bold">{player.goalsFor}</td>
                  <td className="p-4 text-center font-mono text-red-500 font-bold">{player.goalsAgainst}</td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-mono text-white font-bold">{player.winPercentage}%</span>
                      <div className="w-16 h-1.5 bg-dark-800 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-purple rounded-full" style={{ width: `${player.winPercentage}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center font-mono text-yellow-400 font-bold text-lg">{player.tournamentWins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Helper icon
const BarChart3Icon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
  </svg>
);

export default PlayerStats;
