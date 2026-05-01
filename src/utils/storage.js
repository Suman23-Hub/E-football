const STORAGE_KEY = 'efootball_history_tournaments';

export const getAllTournaments = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load tournaments from localStorage", error);
    return [];
  }
};

export const saveTournament = (tournamentData) => {
  const tournaments = getAllTournaments();
  
  const newTournament = {
    ...tournamentData,
    id: `t_${Date.now()}`,
    date: new Date().toISOString(),
    isFavorite: false
  };

  tournaments.unshift(newTournament); // Add to beginning
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tournaments));
    return newTournament;
  } catch (error) {
    console.error("Failed to save tournament to localStorage", error);
    return null;
  }
};

export const deleteTournament = (id) => {
  const tournaments = getAllTournaments().filter(t => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tournaments));
  return tournaments;
};

export const toggleFavorite = (id) => {
  const tournaments = getAllTournaments().map(t => {
    if (t.id === id) return { ...t, isFavorite: !t.isFavorite };
    return t;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tournaments));
  return tournaments;
};

export const clearAllHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getPlayerGlobalStats = () => {
  const tournaments = getAllTournaments();
  const playerStats = {}; // map of playerName -> stats

  tournaments.forEach(t => {
    // Process matches
    t.matches.forEach(match => {
      if (match.status !== 'Completed') return;

      const p1 = match.player1;
      const p2 = match.player2;
      
      if (!p1 || !p2 || p1 === 'BYE' || p2 === 'BYE') return;

      if (!playerStats[p1]) playerStats[p1] = { name: p1, matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, tournamentWins: 0, tournamentsPlayed: 0 };
      if (!playerStats[p2]) playerStats[p2] = { name: p2, matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, tournamentWins: 0, tournamentsPlayed: 0 };

      const s1 = parseInt(match.score1);
      const s2 = parseInt(match.score2);

      playerStats[p1].matches += 1;
      playerStats[p2].matches += 1;

      playerStats[p1].goalsFor += s1;
      playerStats[p1].goalsAgainst += s2;
      playerStats[p2].goalsFor += s2;
      playerStats[p2].goalsAgainst += s1;

      if (s1 > s2) {
        playerStats[p1].wins += 1;
        playerStats[p2].losses += 1;
      } else if (s2 > s1) {
        playerStats[p2].wins += 1;
        playerStats[p1].losses += 1;
      } else {
        playerStats[p1].draws += 1;
        playerStats[p2].draws += 1;
      }
    });

    // Process tournament wins and participation
    const participants = new Set();
    t.standings.forEach(p => participants.add(p.name));
    
    participants.forEach(p => {
      if (!playerStats[p]) playerStats[p] = { name: p, matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, tournamentWins: 0, tournamentsPlayed: 0 };
      playerStats[p].tournamentsPlayed += 1;
    });

    if (t.champion) {
      if (!playerStats[t.champion]) playerStats[t.champion] = { name: t.champion, matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, tournamentWins: 0, tournamentsPlayed: 0 };
      playerStats[t.champion].tournamentWins += 1;
    }
  });

  // Convert to array and calculate win percentage
  return Object.values(playerStats).map(p => ({
    ...p,
    winPercentage: p.matches > 0 ? Math.round((p.wins / p.matches) * 100) : 0,
    goalDifference: p.goalsFor - p.goalsAgainst
  })).sort((a, b) => {
    // Sort by tournament wins, then win percentage, then goal difference
    if (b.tournamentWins !== a.tournamentWins) return b.tournamentWins - a.tournamentWins;
    if (b.winPercentage !== a.winPercentage) return b.winPercentage - a.winPercentage;
    return b.goalDifference - a.goalDifference;
  });
};
