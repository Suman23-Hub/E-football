import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const Leaderboard = ({ players }) => {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto z-10 relative">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-black uppercase mb-2 neon-text-cyan text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          Global Leaderboard
        </h2>
        <div className="h-1 w-24 bg-neon-cyan mx-auto shadow-neon-cyan rounded-full"></div>
      </motion.div>

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 bg-dark-800/50 text-gray-400 text-sm uppercase tracking-wider">
              <th className="p-4 w-16 text-center">Pos</th>
              <th className="p-4">Player</th>
              <th className="p-4 text-center">Played</th>
              <th className="p-4 text-center">W</th>
              <th className="p-4 text-center">D</th>
              <th className="p-4 text-center">L</th>
              <th className="p-4 text-center">GF</th>
              <th className="p-4 text-center">GA</th>
              <th className="p-4 text-center">GD</th>
              <th className="p-4 text-center text-neon-cyan font-bold">Pts</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, index) => {
              const isTop = index === 0 && player.points > 0;
              return (
                <motion.tr 
                  key={player.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-b border-white/5 transition-colors hover:bg-white/5 ${isTop ? 'bg-neon-cyan/5 border-l-4 border-l-neon-cyan' : ''}`}
                >
                  <td className="p-4 text-center font-bold">
                    {isTop ? (
                      <div className="flex justify-center items-center text-neon-cyan drop-shadow-[0_0_8px_rgba(0,255,204,0.8)]">
                        <Trophy className="w-6 h-6" />
                      </div>
                    ) : (
                      <span className="text-gray-500">#{index + 1}</span>
                    )}
                  </td>
                  <td className="p-4 font-bold text-lg flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${isTop ? 'bg-neon-cyan text-dark-900 shadow-neon-cyan' : 'bg-dark-700 border border-white/20'}`}>
                      {player.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className={isTop ? 'text-neon-cyan text-shadow-sm' : ''}>{player.name}</span>
                  </td>
                  <td className="p-4 text-center text-gray-300">{player.matchesPlayed}</td>
                  <td className="p-4 text-center text-green-400">{player.wins}</td>
                  <td className="p-4 text-center text-gray-400">{player.draws}</td>
                  <td className="p-4 text-center text-red-400">{player.losses}</td>
                  <td className="p-4 text-center text-gray-300">{player.goalsFor}</td>
                  <td className="p-4 text-center text-gray-300">{player.goalsAgainst}</td>
                  <td className="p-4 text-center font-semibold text-gray-200">{player.goalDifference > 0 ? `+${player.goalDifference}` : player.goalDifference}</td>
                  <td className="p-4 text-center font-black text-xl text-neon-cyan">{player.points}</td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Leaderboard;
