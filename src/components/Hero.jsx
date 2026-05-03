import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Gamepad2, CalendarDays } from 'lucide-react';

const Hero = ({ totalPlayers, matchesPlayed, remainingMatches, currentLeader }) => {
  useEffect(() => {
    // Generate particles
    const container = document.getElementById('particles');
    if (container) {
      container.innerHTML = '';
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${Math.random() * 3 + 2}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        container.appendChild(particle);
      }
    }
  }, []);

  const stats = [
    { label: 'Total Players', value: totalPlayers, icon: <Users className="text-neon-cyan w-6 h-6" />, color: 'shadow-neon-cyan border-neon-cyan/50' },
    { label: 'Matches Played', value: matchesPlayed, icon: <Gamepad2 className="text-neon-blue w-6 h-6" />, color: 'shadow-neon-blue border-neon-blue/50' },
    { label: 'Remaining', value: remainingMatches, icon: <CalendarDays className="text-neon-pink w-6 h-6" />, color: 'shadow-neon-pink border-neon-pink/50' },
    { label: 'Current Leader', value: currentLeader || 'TBD', icon: <Trophy className="text-neon-purple w-6 h-6" />, color: 'shadow-neon-purple border-neon-purple/50' },
  ];

  return (
    <section className="relative pt-20 pb-16 px-4 max-w-7xl mx-auto z-10">
      <div id="particles" className="particles-container"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="text-center mb-16"
      >
        <div className="inline-block relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 -left-10 opacity-20 pointer-events-none"
          >
            <Trophy className="w-32 h-32 text-neon-blue" />
          </motion.div>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase break-words">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan animate-pulse-glow">
              E-Football
            </span>
            <br />
            <span className="text-white neon-text-blue">Championship</span>
          </h1>
        </div>
        <p className="text-dark-600 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto text-gray-400">
          The ultimate battle for glory. 5 Players. 1 Champion.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 + 0.5 }}
            className={`glass-card p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-2 hover:${stat.color}`}
          >
            <div className="bg-dark-800 p-3 rounded-full mb-3 shadow-glass">
              {stat.icon}
            </div>
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
