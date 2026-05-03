import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Minus, Plus, Trophy, Play, Settings } from 'lucide-react';
import { createPlayersData, generateFixtures } from '../utils/tournamentData';

const SetupScreen = ({ onStartTournament }) => {
  const [playerCount, setPlayerCount] = useState(5);
  const [playerNames, setPlayerNames] = useState(Array(5).fill(''));
  const [tournamentType, setTournamentType] = useState('League + Final');

  const handlePlayerCountChange = (newCount) => {
    if (newCount < 3 || newCount > 16) return;
    setPlayerCount(newCount);
    
    // Adjust names array
    setPlayerNames(prev => {
      const newNames = [...prev];
      if (newCount > prev.length) {
        newNames.push(...Array(newCount - prev.length).fill(''));
      } else {
        newNames.length = newCount;
      }
      return newNames;
    });
  };

  const handleNameChange = (index, value) => {
    const newNames = [...playerNames];
    newNames[index] = value;
    setPlayerNames(newNames);
  };

  const handleStart = () => {
    // Validate names
    const finalNames = playerNames.map((name, i) => name.trim() || `Player ${i + 1}`);
    const playersData = createPlayersData(finalNames);
    const fixturesData = generateFixtures(playersData);
    
    onStartTournament(playersData, fixturesData, tournamentType);
  };

  // Generate random neon color for avatars
  const neonColors = ['#00f3ff', '#b500ff', '#00ffcc', '#ff00ff', '#facc15', '#ef4444'];
  const getColor = (index) => neonColors[index % neonColors.length];

  return (
  return (
    <div className="min-h-screen bg-dark-900 text-white relative overflow-hidden flex items-center justify-center p-2 sm:p-4">
      {/* Background Particles (reused logic or CSS) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue rounded-full mix-blend-screen filter blur-[100px] animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple rounded-full mix-blend-screen filter blur-[100px] animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="glass-card w-full max-w-4xl p-4 sm:p-8 md:p-12 relative z-10 border-t-4 border-t-neon-blue shadow-[0_0_50px_rgba(0,243,255,0.15)]"
      >
        <div className="text-center mb-8 md:mb-12">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-2 md:mb-4 text-neon-blue"
          >
            <Settings className="w-12 h-12 md:w-16 md:h-16" />
          </motion.div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-2 uppercase tracking-wide md:tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple break-words">
            Tournament Setup
          </h1>
          <p className="text-sm md:text-base text-gray-400">Configure your esports league before kickoff</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column: Settings */}
          <div className="space-y-8 md:space-y-10">
            {/* Player Count */}
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2 text-neon-cyan">
                <Users className="w-5 h-5" /> Number of Players
              </h3>
              <div className="flex items-center gap-3 sm:gap-6 bg-dark-800 p-3 sm:p-4 rounded-xl border border-white/10">
                <button 
                  onClick={() => handlePlayerCountChange(playerCount - 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-700 flex items-center justify-center hover:bg-neon-blue hover:text-dark-900 transition-colors shrink-0"
                >
                  <Minus className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <div className="flex-1 text-center min-w-0">
                  <span className="text-3xl sm:text-5xl font-black text-white">{playerCount}</span>
                </div>
                <button 
                  onClick={() => handlePlayerCountChange(playerCount + 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-700 flex items-center justify-center hover:bg-neon-blue hover:text-dark-900 transition-colors shrink-0"
                >
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Supports 3 to 16 players. Odd numbers will generate "BYE" rounds.</p>
            </div>

            {/* Tournament Type */}
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2 text-neon-purple">
                <Trophy className="w-5 h-5" /> Tournament Format
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button 
                  onClick={() => setTournamentType('Round Robin')}
                  className={`p-3 sm:p-4 rounded-xl border-2 transition-all ${tournamentType === 'Round Robin' ? 'border-neon-purple bg-neon-purple/10 text-white' : 'border-white/10 text-gray-400 hover:border-white/30'}`}
                >
                  <div className="font-bold text-sm sm:text-lg mb-1">League Only</div>
                  <div className="text-xs opacity-70">Pure Round Robin</div>
                </button>
                <button 
                  onClick={() => setTournamentType('League + Final')}
                  className={`p-3 sm:p-4 rounded-xl border-2 transition-all ${tournamentType === 'League + Final' ? 'border-neon-purple bg-neon-purple/10 text-white' : 'border-white/10 text-gray-400 hover:border-white/30'}`}
                >
                  <div className="font-bold text-sm sm:text-lg mb-1">League + Final</div>
                  <div className="text-xs opacity-70">Top 2 play Grand Final</div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Player Names */}
          <div className="bg-dark-800/50 p-4 sm:p-6 rounded-2xl border border-white/5 max-h-[400px] md:max-h-[500px] overflow-y-auto">
            <h3 className="text-lg md:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2 text-white">
              Player Roster
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <AnimatePresence>
                {playerNames.map((name, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-3 sm:gap-4"
                  >
                    <div 
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-dark-900 shadow-lg shrink-0 transition-all text-sm sm:text-base"
                      style={{ backgroundColor: getColor(index), boxShadow: `0 0 10px ${getColor(index)}` }}
                    >
                      {name ? name.substring(0, 2).toUpperCase() : `P${index + 1}`}
                    </div>
                    <input 
                      type="text" 
                      placeholder={`Player ${index + 1} Name`}
                      value={name}
                      onChange={(e) => handleNameChange(index, e.target.value)}
                      className="flex-1 min-w-0 bg-dark-900 border border-white/10 rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,255,204,0.3)] transition-all"
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-12 text-center border-t border-white/10 pt-6 md:pt-8">
          <button 
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-12 py-3 sm:py-4 font-black text-white transition-all duration-300 bg-transparent border-2 border-neon-blue rounded-xl hover:bg-neon-blue hover:text-dark-900 hover:shadow-[0_0_40px_rgba(0,243,255,0.6)] uppercase tracking-wider md:tracking-widest text-lg md:text-xl overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 fill-current group-hover:scale-110 transition-transform shrink-0" />
            <span className="truncate">Create Tournament</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SetupScreen;
