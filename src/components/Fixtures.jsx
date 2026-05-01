import React from 'react';
import MatchCard from './MatchCard';
import { motion } from 'framer-motion';

const Fixtures = ({ matches, onUpdateScore }) => {
  // Extract unique rounds and sort them
  const rounds = [...new Set(matches.map(m => m.round))].sort((a, b) => a - b);

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto z-10 relative">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-black uppercase mb-2 neon-text-blue text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          Tournament Fixtures
        </h2>
        <div className="h-1 w-24 bg-neon-blue mx-auto shadow-neon-blue rounded-full"></div>
      </motion.div>

      <div className="space-y-16">
        {rounds.map(round => {
          const roundMatches = matches.filter(m => m.round === round);
          return (
            <div key={round} className="relative">
              <div className="flex items-center mb-6">
                <h3 className="text-2xl font-bold text-neon-purple neon-text-purple">Round {round}</h3>
                <div className="ml-4 flex-grow h-px bg-gradient-to-r from-neon-purple/50 to-transparent"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roundMatches.map(match => (
                  <MatchCard 
                    key={match.id} 
                    match={match} 
                    onUpdateScore={onUpdateScore} 
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Fixtures;
