import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Fixtures from './components/Fixtures';
import Leaderboard from './components/Leaderboard';
import FinalMatch from './components/FinalMatch';
import SetupScreen from './components/SetupScreen';
import HistoryArchive from './components/HistoryArchive';
import PlayerStats from './components/PlayerStats';
import { calculateLeaderboard } from './utils/tournamentData';
import { saveTournament } from './utils/storage';

function App() {
  const [currentView, setCurrentView] = useState('setup'); // 'setup' | 'active' | 'history' | 'stats'
  const [tournamentType, setTournamentType] = useState('League + Final');
  
  const [players, setPlayers] = useState([]);
  const [matches, setMatches] = useState([]);
  const [finalMatch, setFinalMatch] = useState(null);

  const handleStartTournament = (initialPlayers, initialMatches, type) => {
    setPlayers(initialPlayers);
    setMatches(initialMatches);
    setTournamentType(type);
    setCurrentView('active');
  };

  // Auto-calculate leaderboard whenever matches change
  useEffect(() => {
    if (currentView === 'active' && players.length > 0) {
      const updatedPlayers = calculateLeaderboard(matches, players);
      setPlayers(updatedPlayers);
    }
  }, [matches, currentView]);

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
    if (window.confirm("Are you sure you want to completely reset and go back to the setup screen?")) {
      setCurrentView('setup');
      setPlayers([]);
      setMatches([]);
      setFinalMatch(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Check if league is finished
  const allLeagueMatchesCompleted = matches.length > 0 && matches.every(m => m.status === 'Completed');

  useEffect(() => {
    if (currentView === 'active' && allLeagueMatchesCompleted && !finalMatch && tournamentType === 'League + Final') {
      setFinalMatch({
        id: 'f1',
        player1: players[0].name,
        player2: players[1].name,
        score1: null,
        score2: null,
        status: 'Upcoming'
      });
    }
  }, [allLeagueMatchesCompleted, players, finalMatch, currentView, tournamentType]);

  const stats = useMemo(() => {
    return {
      totalPlayers: players.length,
      matchesPlayed: matches.filter(m => m.status === 'Completed').length,
      remainingMatches: matches.filter(m => m.status !== 'Completed').length,
      currentLeader: players[0]?.points > 0 ? players[0].name : null,
    };
  }, [matches, players]);

  // View Router
  const renderView = () => {
    switch (currentView) {
      case 'setup':
        return <SetupScreen onStartTournament={handleStartTournament} />;
      
      case 'history':
        return <HistoryArchive onReplaySetup={() => setCurrentView('setup')} />;
        
      case 'stats':
        return <PlayerStats />;

      case 'active':
        if (players.length === 0) {
          return (
            <div className="flex items-center justify-center h-full min-h-[80vh] text-center p-8">
              <div>
                <h2 className="text-3xl font-black mb-4 text-white">No Active Tournament</h2>
                <p className="text-gray-400 mb-8">Please start a new tournament from the Setup screen.</p>
                <button 
                  onClick={() => setCurrentView('setup')}
                  className="px-8 py-3 bg-neon-blue text-dark-900 font-bold uppercase tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all"
                >
                  Go to Setup
                </button>
              </div>
            </div>
          );
        }
        return (
          <div className="pb-20">
            {/* Top secondary nav for active dashboard */}
            <div className="sticky top-0 z-40 bg-dark-900/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex gap-4 md:hidden">
              <button onClick={() => document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white text-xs uppercase font-bold">Standings</button>
              <button onClick={() => document.getElementById('fixtures')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white text-xs uppercase font-bold">Fixtures</button>
            </div>

            <Hero {...stats} />
            
            <div id="leaderboard">
              <Leaderboard players={players} />
            </div>

            <div id="fixtures">
              <Fixtures matches={matches} onUpdateScore={handleUpdateScore} />
            </div>

            {allLeagueMatchesCompleted && finalMatch && tournamentType === 'League + Final' && (
              <div id="final-section" className="mt-20">
                <FinalMatch 
                  finalists={[players[0], players[1]]} 
                  finalMatchData={finalMatch} 
                  onUpdateFinalScore={handleUpdateFinalScore} 
                  onResetTournament={handleReset}
                  tournamentContext={{
                    playersCount: players.length,
                    type: tournamentType,
                    standings: players,
                    matches: matches
                  }}
                />
              </div>
            )}
            
            {/* If Round Robin, show button to finish and save */}
            {allLeagueMatchesCompleted && tournamentType === 'Round Robin' && (
              <div className="mt-20 text-center px-4">
                <h2 className="text-4xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple uppercase tracking-widest">League Concluded</h2>
                <div className="p-8 glass-card border border-neon-cyan inline-block">
                  <div className="text-6xl mb-4">🏆</div>
                  <h3 className="text-2xl font-bold mb-2">Champion: {players[0]?.name}</h3>
                  <button 
                    onClick={() => {
                      saveTournament({
                        name: `League Round Robin`,
                        type: tournamentType,
                        playersCount: players.length,
                        champion: players[0]?.name,
                        runnerUp: players[1]?.name,
                        topScorer: [...players].sort((a,b)=>b.goalsFor - a.goalsFor)[0],
                        totalMatches: matches.length,
                        standings: players,
                        matches: matches
                      });
                      setCurrentView('history');
                      setPlayers([]);
                      setMatches([]);
                    }}
                    className="mt-6 px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-black uppercase tracking-widest rounded-xl hover:shadow-[0_0_30px_rgba(181,0,255,0.6)] transition-all"
                  >
                    Save & View History
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-dark-900 text-white font-sans overflow-x-hidden">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        allLeagueMatchesCompleted={allLeagueMatchesCompleted}
        tournamentType={tournamentType}
      />
      <div className="flex-1 ml-20 md:ml-64 relative min-h-screen flex flex-col">
        {renderView()}
      </div>
    </div>
  );
}

export default App;
