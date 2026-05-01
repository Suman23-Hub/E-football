import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Trash2, Download, Search, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { getAllTournaments, deleteTournament, toggleFavorite } from '../utils/storage';
import { format } from 'date-fns';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const HistoryArchive = ({ onReplaySetup }) => {
  const [tournaments, setTournaments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedTournamentId, setExpandedTournamentId] = useState(null);

  useEffect(() => {
    loadTournaments();
  }, []);

  const loadTournaments = () => {
    setTournaments(getAllTournaments());
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this tournament record?')) {
      const updated = deleteTournament(id);
      setTournaments(updated);
    }
  };

  const handleToggleFavorite = (id) => {
    const updated = toggleFavorite(id);
    setTournaments(updated);
  };

  const filteredTournaments = tournaments.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.champion?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadPDF = async (tournamentId, tournamentName) => {
    const element = document.getElementById(`tournament-details-${tournamentId}`);
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, {
        backgroundColor: '#0a0a0a',
        scale: 2
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 10, imgWidth, imgHeight);
      pdf.save(`${tournamentName.replace(/\s+/g, '_')}_Archive.pdf`);
    } catch (err) {
      console.error("PDF generation failed", err);
    }
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-2">
            History Archive
          </h1>
          <p className="text-gray-400">Past tournaments, champions, and match records.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search champion or name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-dark-800 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-neon-blue focus:outline-none focus:shadow-[0_0_15px_rgba(0,243,255,0.2)] transition-all"
          />
        </div>
      </div>

      {tournaments.length === 0 ? (
        <div className="glass-card p-12 text-center border border-white/10">
          <Trophy className="w-20 h-20 mx-auto text-gray-600 mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">No History Found</h2>
          <p className="text-gray-400 mb-8">Play and finish a tournament to see it here.</p>
          <button 
            onClick={onReplaySetup}
            className="px-8 py-3 bg-neon-blue text-dark-900 font-bold uppercase tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all"
          >
            Start New Tournament
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <AnimatePresence>
            {filteredTournaments.map(t => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`glass-card overflow-hidden border transition-all duration-300 ${t.isFavorite ? 'border-yellow-400/50 shadow-[0_0_20px_rgba(255,215,0,0.1)]' : 'border-white/5 hover:border-white/20'}`}
              >
                {/* Header Row */}
                <div 
                  className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer"
                  onClick={() => setExpandedTournamentId(expandedTournamentId === t.id ? null : t.id)}
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 border-2 ${t.isFavorite ? 'bg-yellow-400/20 border-yellow-400' : 'bg-dark-800 border-neon-blue'}`}>
                      <Trophy className={`w-8 h-8 ${t.isFavorite ? 'text-yellow-400' : 'text-neon-blue'}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-2xl font-black text-white uppercase tracking-wider">{t.name}</h3>
                        <span className="text-xs font-bold uppercase bg-dark-800 px-2 py-1 rounded text-gray-400 border border-white/10">{t.type}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {format(new Date(t.date), 'MMM do, yyyy')}</span>
                        <span>•</span>
                        <span>{t.playersCount} Players</span>
                        <span>•</span>
                        <span className="text-yellow-400 font-bold">Champion: {t.champion}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleToggleFavorite(t.id); }}
                      className={`p-3 rounded-xl transition-all ${t.isFavorite ? 'bg-yellow-400/20 text-yellow-400' : 'bg-dark-800 text-gray-400 hover:text-yellow-400'}`}
                    >
                      <Star className={`w-5 h-5 ${t.isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDelete(t.id); }}
                      className="p-3 bg-dark-800 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <div className="p-3 text-gray-400 ml-2">
                      {expandedTournamentId === t.id ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedTournamentId === t.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/10 bg-dark-900/50"
                      id={`tournament-details-${t.id}`}
                    >
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Standings */}
                        <div>
                          <h4 className="text-neon-cyan font-bold uppercase tracking-widest mb-4 flex items-center gap-2">Final Standings</h4>
                          <div className="space-y-2">
                            {t.standings.map((player, index) => (
                              <div key={player.id} className="flex justify-between items-center bg-dark-800 p-3 rounded-lg border border-white/5">
                                <div className="flex items-center gap-3">
                                  <span className={`w-6 text-center font-black ${index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {index + 1}
                                  </span>
                                  <span className="font-bold text-white">{player.name}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm font-mono">
                                  <span className="text-gray-400">P: <span className="text-white">{player.matchesPlayed}</span></span>
                                  <span className="text-gray-400">GD: <span className="text-white">{player.goalDifference > 0 ? `+${player.goalDifference}` : player.goalDifference}</span></span>
                                  <span className="text-neon-blue font-bold">PTS: {player.points}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tournament Stats & Summary */}
                        <div>
                          <h4 className="text-neon-purple font-bold uppercase tracking-widest mb-4">Tournament Summary</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-dark-800 p-4 rounded-xl border border-white/5">
                              <p className="text-gray-500 text-xs font-bold uppercase mb-1">Runner Up</p>
                              <p className="text-white font-bold text-lg">{t.runnerUp || 'N/A'}</p>
                            </div>
                            <div className="bg-dark-800 p-4 rounded-xl border border-white/5">
                              <p className="text-gray-500 text-xs font-bold uppercase mb-1">Top Scorer</p>
                              <p className="text-white font-bold text-lg">{t.topScorer?.name || 'N/A'} <span className="text-neon-cyan text-sm ml-1">({t.topScorer?.goalsFor} goals)</span></p>
                            </div>
                            <div className="bg-dark-800 p-4 rounded-xl border border-white/5">
                              <p className="text-gray-500 text-xs font-bold uppercase mb-1">Total Matches</p>
                              <p className="text-white font-bold text-lg">{t.totalMatches}</p>
                            </div>
                            <div className="bg-dark-800 p-4 rounded-xl border border-white/5">
                              <p className="text-gray-500 text-xs font-bold uppercase mb-1">Format</p>
                              <p className="text-white font-bold text-lg">{t.type}</p>
                            </div>
                          </div>
                          
                          <button 
                            onClick={() => handleDownloadPDF(t.id, t.name)}
                            className="mt-6 w-full py-3 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 border border-white/10"
                          >
                            <Download className="w-5 h-5" /> Export PDF Report
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default HistoryArchive;
