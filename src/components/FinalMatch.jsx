import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, Crown, Play, CheckCircle, RefreshCcw } from 'lucide-react';
import { saveTournament } from '../utils/storage';

const FinalMatch = ({ finalists, finalMatchData, onUpdateFinalScore, onResetTournament, tournamentContext }) => {
  const [s1, setS1] = useState(finalMatchData?.score1 !== null ? finalMatchData.score1 : '');
  const [s2, setS2] = useState(finalMatchData?.score2 !== null ? finalMatchData.score2 : '');
  const [winner, setWinner] = useState(null);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (finalMatchData?.status === 'Completed') {
      const p1Score = parseInt(finalMatchData.score1);
      const p2Score = parseInt(finalMatchData.score2);
      let winPlayer = null;
      if (p1Score > p2Score) winPlayer = finalists[0];
      else if (p2Score > p1Score) winPlayer = finalists[1];
      
      if (winPlayer && !winner) {
        setWinner(winPlayer);
        fireConfetti();
        
        // Save to History
        if (tournamentContext) {
          saveTournament({
            name: `Championship Final`,
            type: tournamentContext.type,
            playersCount: tournamentContext.playersCount,
            champion: winPlayer.name,
            runnerUp: winPlayer === finalists[0] ? finalists[1].name : finalists[0].name,
            topScorer: [...tournamentContext.standings].sort((a,b)=>b.goalsFor - a.goalsFor)[0],
            totalMatches: tournamentContext.matches.length + 1,
            standings: tournamentContext.standings,
            matches: [...tournamentContext.matches, finalMatchData]
          });
        }
      }
    }
  }, [finalMatchData, finalists, winner, tournamentContext]);

  const fireConfetti = () => {
    const duration = 15 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#facc15', '#eab308', '#ca8a04', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#facc15', '#eab308', '#ca8a04', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleStartFinal = () => {
    setIsLive(true);
  };

  const handleFinishFinal = () => {
    if (s1 !== '' && s2 !== '') {
      onUpdateFinalScore(parseInt(s1), parseInt(s2));
    } else {
      alert("Please enter the final scores before finishing.");
    }
  };

  if (!finalists || finalists.length < 2) return null;

  const [p1, p2] = finalists;
  const isCompleted = finalMatchData?.status === 'Completed';

  return (
    <>
      <section className="py-16 px-4 max-w-5xl mx-auto z-10 relative">
        <div className="stadium-spotlight"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 relative z-10"
        >
          <h2 className="text-5xl font-black uppercase mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
            GRAND FINAL
          </h2>
          <div className="flex justify-center text-yellow-400 animate-bounce mt-4 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]">
            <Trophy className="w-16 h-16" />
          </div>
        </motion.div>

        {!isCompleted && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`glass-card p-8 border-2 transition-all duration-500 relative overflow-hidden ${isLive ? 'border-yellow-400 shadow-[0_0_40px_rgba(255,215,0,0.4)] fire-glow' : 'border-yellow-400/30 shadow-[0_0_30px_rgba(255,215,0,0.15)]'}`}
          >
            {isLive && (
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-pulse-glow"></div>
            )}
            <div className="flex justify-between items-center mb-8 gap-4 flex-col md:flex-row relative z-10">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-28 h-28 rounded-full bg-dark-800 border-4 flex items-center justify-center mb-4 transition-all duration-300 ${isLive ? 'border-yellow-400 shadow-[0_0_20px_#facc15]' : 'border-neon-blue shadow-neon-blue'}`}>
                  <span className="text-4xl font-black text-white">{p1.name.substring(0, 2).toUpperCase()}</span>
                </div>
                <h3 className="text-3xl font-bold text-center">{p1.name}</h3>
                <p className="text-yellow-400 mt-1 font-bold tracking-widest uppercase text-sm">Seed #1</p>
              </div>

              <div className="flex flex-col items-center justify-center mx-8">
                <span className="text-5xl font-black italic text-yellow-400 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)] mb-6">VS</span>
                {isLive ? (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex gap-4"
                  >
                    <input 
                      type="number" 
                      min="0"
                      className="w-20 h-20 text-center bg-dark-900 border-2 border-yellow-400/80 rounded-xl text-yellow-400 text-4xl font-black focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_20px_rgba(255,215,0,0.8)] transition-all" 
                      value={s1} 
                      onChange={(e) => setS1(e.target.value)}
                    />
                    <span className="flex items-center font-black text-gray-500 text-3xl">-</span>
                    <input 
                      type="number" 
                      min="0"
                      className="w-20 h-20 text-center bg-dark-900 border-2 border-yellow-400/80 rounded-xl text-yellow-400 text-4xl font-black focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_20px_rgba(255,215,0,0.8)] transition-all" 
                      value={s2} 
                      onChange={(e) => setS2(e.target.value)}
                    />
                  </motion.div>
                ) : (
                  <div className="text-gray-500 font-bold tracking-widest uppercase text-xl">Awaiting Start</div>
                )}
              </div>

              <div className="flex flex-col items-center flex-1">
                <div className={`w-28 h-28 rounded-full bg-dark-800 border-4 flex items-center justify-center mb-4 transition-all duration-300 ${isLive ? 'border-yellow-400 shadow-[0_0_20px_#facc15]' : 'border-neon-purple shadow-neon-purple'}`}>
                  <span className="text-4xl font-black text-white">{p2.name.substring(0, 2).toUpperCase()}</span>
                </div>
                <h3 className="text-3xl font-bold text-center">{p2.name}</h3>
                <p className="text-yellow-400 mt-1 font-bold tracking-widest uppercase text-sm">Seed #2</p>
              </div>
            </div>

            <div className="text-center mt-12 relative z-10">
              {!isLive ? (
                <button 
                  onClick={handleStartFinal}
                  className="bg-yellow-400 text-dark-900 font-black py-4 px-12 rounded-xl text-xl uppercase tracking-widest flex items-center justify-center gap-3 mx-auto hover:bg-yellow-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.8)] transition-all transform hover:scale-105"
                >
                  <Play className="fill-current w-6 h-6" /> Start Final
                </button>
              ) : (
                <button 
                  onClick={handleFinishFinal}
                  className="bg-gradient-to-r from-red-600 to-orange-600 text-white font-black py-4 px-12 rounded-xl text-xl uppercase tracking-widest flex items-center justify-center gap-3 mx-auto hover:from-red-500 hover:to-orange-500 hover:shadow-[0_0_40px_rgba(255,69,0,0.8)] border border-red-400 transition-all transform hover:scale-105"
                >
                  <CheckCircle className="w-6 h-6" /> Finish Final & Crown Champion
                </button>
              )}
            </div>
          </motion.div>
        )}
      </section>

      {/* Full Screen Champion Modal */}
      <AnimatePresence>
        {isCompleted && winner && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-900/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="absolute inset-0 stadium-spotlight opacity-50"></div>
            
            <motion.div 
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", damping: 15, stiffness: 100 }}
              className="relative z-10 text-center px-4 w-full"
            >
              <motion.div 
                animate={{ rotateY: 360, y: [0, -20, 0] }}
                transition={{ 
                  rotateY: { duration: 5, repeat: Infinity, ease: "linear" },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                className="inline-block mb-8 text-yellow-400 drop-shadow-[0_0_40px_rgba(255,215,0,0.8)] relative"
              >
                <Crown className="w-16 h-16 absolute -top-12 left-1/2 transform -translate-x-1/2 animate-bounce" />
                <Trophy className="w-48 h-48 md:w-64 md:h-64" />
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 tracking-[0.2em] mb-4 uppercase">
                Tournament Winner
              </h2>
              
              <h1 className="text-7xl md:text-9xl font-black text-white mb-8 uppercase tracking-widest champion-text-glow break-words w-full">
                {winner.name}
              </h1>
              
              <div className="inline-block bg-dark-800/80 backdrop-blur-md px-10 py-4 rounded-2xl border border-yellow-400/50 shadow-[0_0_30px_rgba(255,215,0,0.3)] mb-12">
                <p className="text-2xl md:text-3xl font-bold text-gray-300">
                  Final Score: <span className="text-yellow-400 font-black">{finalMatchData.score1 > finalMatchData.score2 ? finalMatchData.score1 : finalMatchData.score2}</span> - <span className="text-gray-400 font-black">{finalMatchData.score1 < finalMatchData.score2 ? finalMatchData.score1 : finalMatchData.score2}</span>
                </p>
              </div>

              <div>
                <button 
                  onClick={onResetTournament}
                  className="bg-transparent border-2 border-white/20 text-white/70 hover:text-white hover:border-white/60 hover:bg-white/5 font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider flex items-center justify-center gap-2 mx-auto transition-all"
                >
                  <RefreshCcw className="w-5 h-5" /> Replay Tournament
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FinalMatch;
