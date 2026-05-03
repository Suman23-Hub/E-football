import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MatchCard = ({ match, onUpdateScore }) => {
  const [s1, setS1] = useState(match.score1 !== null ? match.score1 : '');
  const [s2, setS2] = useState(match.score2 !== null ? match.score2 : '');

  const handleUpdate = () => {
    if (s1 !== '' && s2 !== '') {
      onUpdateScore(match.id, parseInt(s1), parseInt(s2));
    }
  };

  const getStatusBadge = () => {
    if (match.status === 'Completed') {
      return <span className="bg-neon-cyan/20 text-neon-cyan px-2 py-1 rounded text-xs font-bold border border-neon-cyan/50">Completed</span>;
    }
    if (match.status === 'Live') {
      return <span className="bg-red-500/20 text-red-500 px-2 py-1 rounded text-xs font-bold border border-red-500/50 animate-pulse">Live</span>;
    }
    return <span className="bg-gray-500/20 text-gray-400 px-2 py-1 rounded text-xs font-bold border border-gray-500/50">Upcoming</span>;
  };

  const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`glass-card p-4 transition-all duration-300 relative overflow-hidden group hover:border-neon-blue/50 hover:shadow-neon-blue`}
    >
      {match.status === 'Live' && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-transparent to-red-500 animate-pulse"></div>
      )}
      
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-gray-400 font-bold tracking-wider">Match {match.id.replace('m','')}</span>
        {getStatusBadge()}
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col items-center w-1/3">
          <div className="w-12 h-12 rounded-full bg-dark-700 border-2 border-neon-blue flex items-center justify-center mb-2 shadow-neon-blue">
            <span className="font-bold text-white">{getInitials(match.player1)}</span>
          </div>
          <span className="font-semibold text-center truncate w-full" title={match.player1}>{match.player1}</span>
        </div>

        <div className="flex flex-col items-center w-1/3">
          <span className="text-2xl font-black italic text-neon-purple neon-text-purple mb-2">VS</span>
          {match.status === 'Completed' ? (
            <div className="flex gap-2 text-xl font-bold">
              <span className={match.score1 > match.score2 ? 'text-neon-cyan' : ''}>{match.score1}</span>
              <span>-</span>
              <span className={match.score2 > match.score1 ? 'text-neon-cyan' : ''}>{match.score2}</span>
            </div>
          ) : (
            <div className="flex gap-2">
              <input 
                type="number" 
                min="0"
                className="w-10 sm:w-12 h-10 text-center input-neon text-lg font-bold" 
                value={s1} 
                onChange={(e) => setS1(e.target.value)}
              />
              <span className="flex items-center font-bold text-gray-500">-</span>
              <input 
                type="number" 
                min="0"
                className="w-10 sm:w-12 h-10 text-center input-neon text-lg font-bold" 
                value={s2} 
                onChange={(e) => setS2(e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col items-center w-1/3">
          <div className="w-12 h-12 rounded-full bg-dark-700 border-2 border-neon-cyan flex items-center justify-center mb-2 shadow-neon-cyan">
            <span className="font-bold text-white">{getInitials(match.player2)}</span>
          </div>
          <span className="font-semibold text-center truncate w-full" title={match.player2}>{match.player2}</span>
        </div>
      </div>

      {match.status !== 'Completed' && (
        <button 
          onClick={handleUpdate}
          className="w-full btn-neon mt-2"
        >
          Update Result
        </button>
      )}
    </motion.div>
  );
};

export default MatchCard;
