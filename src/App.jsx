import React, { useState, useEffect, useMemo } from 'react';
import Hero from './components/Hero';
import Fixtures from './components/Fixtures';
import Leaderboard from './components/Leaderboard';
import FinalMatch from './components/FinalMatch';
import { INITIAL_PLAYERS, INITIAL_MATCHES, calculateLeaderboard } from './utils/tournamentData';

function App() {
  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [finalMatch, setFinalMatch] = useState(null);

  // Auto-calculate leaderboard whenever matches change
  useEffect(() => {
    const updatedPlayers = calculateLeaderboard(matches, INITIAL_PLAYERS);
    setPlayers(updatedPlayers);
  }, [matches]);

  const handleUpdateScore = (matchId, score1, score2) => {
    setMatches(prevMatches => 
      prevMatches.map(m => {
        if (m.id === matchId) {
          return { ...m, score1, score2, status: 'Completed' };
        }
        return m;
      })
    );
  };

  const handleUpdateFinalScore = (score1, score2) => {
    setFinalMatch(prev => ({
      ...prev,
      score1,
      score2,
      status: 'Completed'
    }));
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset the entire tournament?")) {
      setMatches(INITIAL_MATCHES);
      setFinalMatch(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Check if league is finished
  const allLeagueMatchesCompleted = matches.every(m => m.status === 'Completed');

  useEffect(() => {
    if (allLeagueMatchesCompleted && !finalMatch) {
      // Create final match with top 2
      setFinalMatch({
        id: 'f1',
        player1: players[0].name,
        player2: players[1].name,
        score1: null,
        score2: null,
        status: 'Upcoming'
      });
      setTimeout(() => {
        document.getElementById('final-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }, [allLeagueMatchesCompleted, players, finalMatch]);

  const stats = useMemo(() => {
    return {
      totalPlayers: players.length,
      matchesPlayed: matches.filter(m => m.status === 'Completed').length,
      remainingMatches: matches.filter(m => m.status !== 'Completed').length,
      currentLeader: players[0]?.points > 0 ? players[0].name : null,
    };
  }, [matches, players]);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-dark-900/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
            <span className="font-black text-white text-sm">EF</span>
          </div>
          <span className="font-bold text-xl tracking-wider hidden md:block text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">
            CHAMPIONSHIP
          </span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => document.getElementById('leaderboard').scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Leaderboard</button>
          <button onClick={() => document.getElementById('fixtures').scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Fixtures</button>
          {allLeagueMatchesCompleted && (
            <button onClick={() => document.getElementById('final-section').scrollIntoView({ behavior: 'smooth' })} className="text-yellow-400 font-bold hover:text-yellow-300 transition-colors text-sm uppercase tracking-widest animate-pulse">Finals</button>
          )}
        </div>
      </nav>

      <main className="pt-10 pb-20">
        <Hero {...stats} />
        
        <div id="leaderboard">
          <Leaderboard players={players} />
        </div>

        <div id="fixtures">
          <Fixtures matches={matches} onUpdateScore={handleUpdateScore} />
        </div>

        {allLeagueMatchesCompleted && finalMatch && (
          <div id="final-section" className="mt-20">
            <FinalMatch 
              finalists={[players[0], players[1]]} 
              finalMatchData={finalMatch} 
              onUpdateFinalScore={handleUpdateFinalScore} 
              onResetTournament={handleReset}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 bg-dark-900/50 py-8 text-center text-gray-500">
        <p className="mb-4 text-sm font-bold tracking-widest uppercase">E-Football Tournament Dashboard</p>
        <button 
          onClick={handleReset}
          className="text-red-500/70 hover:text-red-500 text-xs uppercase tracking-widest border border-red-500/20 hover:border-red-500 px-4 py-2 rounded transition-all"
        >
          Reset Tournament
        </button>
      </footer>
    </div>
  );
}

export default App;
