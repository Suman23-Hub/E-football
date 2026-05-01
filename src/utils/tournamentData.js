export const createPlayersData = (namesArray) => {
  return namesArray.map((name, index) => ({
    id: `p${index + 1}`,
    name,
    matchesPlayed: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0
  }));
};

export const generateFixtures = (playersArray) => {
  let players = [...playersArray];
  const isOdd = players.length % 2 !== 0;
  
  if (isOdd) {
    players.push({ id: 'bye', name: 'BYE' });
  }

  const numPlayers = players.length;
  const numRounds = numPlayers - 1;
  const matchesPerRound = numPlayers / 2;

  const matches = [];
  let matchIdCounter = 1;

  const fixedPlayer = players[0];
  let rotatingPlayers = players.slice(1);

  for (let round = 1; round <= numRounds; round++) {
    for (let match = 0; match < matchesPerRound; match++) {
      let p1, p2;
      
      if (match === 0) {
        p1 = fixedPlayer;
        p2 = rotatingPlayers[rotatingPlayers.length - 1];
      } else {
        p1 = rotatingPlayers[match - 1];
        p2 = rotatingPlayers[rotatingPlayers.length - 1 - match];
      }

      if (p1.name !== 'BYE' && p2.name !== 'BYE') {
        matches.push({
          id: `m${matchIdCounter++}`,
          round: round,
          player1: p1.name,
          player2: p2.name,
          score1: null,
          score2: null,
          status: 'Upcoming'
        });
      }
    }
    // Rotate players: last element moves to the front
    const lastPlayer = rotatingPlayers.pop();
    rotatingPlayers.unshift(lastPlayer);
  }

  return matches;
};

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
