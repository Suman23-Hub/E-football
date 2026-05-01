export const INITIAL_PLAYERS = [
  { id: 'p1', name: 'Ronak', matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { id: 'p2', name: 'Arya Brata', matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { id: 'p3', name: 'Toofan', matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { id: 'p4', name: 'Suman', matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { id: 'p5', name: 'Abhilash', matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
];

export const INITIAL_MATCHES = [
  // Round 1
  { id: 'm1', round: 1, player1: 'Ronak', player2: 'Arya Brata', score1: null, score2: null, status: 'Upcoming' },
  { id: 'm2', round: 1, player1: 'Toofan', player2: 'Suman', score1: null, score2: null, status: 'Upcoming' },
  // Round 2
  { id: 'm3', round: 2, player1: 'Ronak', player2: 'Toofan', score1: null, score2: null, status: 'Upcoming' },
  { id: 'm4', round: 2, player1: 'Arya Brata', player2: 'Abhilash', score1: null, score2: null, status: 'Upcoming' },
  // Round 3
  { id: 'm5', round: 3, player1: 'Ronak', player2: 'Suman', score1: null, score2: null, status: 'Upcoming' },
  { id: 'm6', round: 3, player1: 'Toofan', player2: 'Abhilash', score1: null, score2: null, status: 'Upcoming' },
  // Round 4
  { id: 'm7', round: 4, player1: 'Ronak', player2: 'Abhilash', score1: null, score2: null, status: 'Upcoming' },
  { id: 'm8', round: 4, player1: 'Suman', player2: 'Arya Brata', score1: null, score2: null, status: 'Upcoming' },
  // Round 5
  { id: 'm9', round: 5, player1: 'Arya Brata', player2: 'Toofan', score1: null, score2: null, status: 'Upcoming' },
  { id: 'm10', round: 5, player1: 'Suman', player2: 'Abhilash', score1: null, score2: null, status: 'Upcoming' },
];

export const calculateLeaderboard = (matches, playersData) => {
  // Reset stats
  const players = playersData.map(p => ({
    ...p, matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0
  }));

  matches.forEach(match => {
    if (match.status === 'Completed' && match.score1 !== null && match.score2 !== null) {
      const p1 = players.find(p => p.name === match.player1);
      const p2 = players.find(p => p.name === match.player2);
      
      if (!p1 || !p2) return;

      const s1 = parseInt(match.score1);
      const s2 = parseInt(match.score2);

      p1.matchesPlayed += 1;
      p2.matchesPlayed += 1;
      
      p1.goalsFor += s1;
      p1.goalsAgainst += s2;
      p2.goalsFor += s2;
      p2.goalsAgainst += s1;

      if (s1 > s2) {
        p1.wins += 1;
        p1.points += 3;
        p2.losses += 1;
      } else if (s2 > s1) {
        p2.wins += 1;
        p2.points += 3;
        p1.losses += 1;
      } else {
        p1.draws += 1;
        p1.points += 1;
        p2.draws += 1;
        p2.points += 1;
      }
    }
  });

  // Calculate Goal Difference and Sort
  players.forEach(p => {
    p.goalDifference = p.goalsFor - p.goalsAgainst;
  });

  // Sort by Points > Goal Difference > Goals For > Head-to-Head
  players.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    
    // Head-to-Head tiebreaker
    const h2hMatch = matches.find(m => 
      m.status === 'Completed' && 
      ((m.player1 === a.name && m.player2 === b.name) || 
       (m.player1 === b.name && m.player2 === a.name))
    );

    if (h2hMatch) {
      const s1 = parseInt(h2hMatch.score1);
      const s2 = parseInt(h2hMatch.score2);
      if (h2hMatch.player1 === a.name) {
        if (s1 > s2) return -1; // a won
        if (s2 > s1) return 1;  // b won
      } else {
        if (s2 > s1) return -1; // a won
        if (s1 > s2) return 1;  // b won
      }
    }
    return 0;
  });

  return players;
};
