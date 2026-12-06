// Instant-runoff count for one winner.
//
// A ballot group is many identical ballots: { ranking: [candidateId, ...], count }.
// Each round, every ballot counts for its highest-ranked candidate still in the race.
// A candidate with more than half of the ballots still in play wins. Otherwise the
// last-place candidate is eliminated. When several trailing candidates together hold
// fewer votes than the next candidate up, they are eliminated together ("batch
// elimination", as Maine and Burlington do), because no order of eliminating them
// one by one could change who is left.

const topChoice = (ranking, active) => ranking.find((id) => active.has(id));

export function countRound(ballots, active) {
  const tallies = Object.fromEntries([...active].map((id) => [id, 0]));
  let exhausted = 0;
  for (const b of ballots) {
    const top = topChoice(b.ranking, active);
    if (top === undefined) exhausted += b.count;
    else tallies[top] += b.count;
  }
  return { tallies, exhausted };
}

// Which candidates leave after this round. `order` breaks ties: earlier = keep.
export function pickEliminated(tallies, order) {
  const sorted = Object.keys(tallies).sort(
    (a, b) => tallies[a] - tallies[b] || order.indexOf(b) - order.indexOf(a)
  );
  // Largest batch whose combined votes are below the next candidate's, keeping at least two.
  let batch = 1;
  let sum = 0;
  for (let k = 1; k <= sorted.length - 2; k++) {
    sum += tallies[sorted[k - 1]];
    if (sum < tallies[sorted[k]]) batch = k;
  }
  const eliminated = sorted.slice(0, batch);
  const lowest = tallies[sorted[0]];
  const tiedForLast = batch === 1 && sorted.length > 1 && tallies[sorted[1]] === lowest;
  return { eliminated, tiedForLast };
}

export function runInstantRunoff({ candidates, ballots }) {
  const ids = candidates.map((c) => c.id);
  const active = new Set(ids);
  const rounds = [];
  let winner = null;

  while (active.size > 0) {
    const { tallies, exhausted } = countRound(ballots, active);
    const continuing = Object.values(tallies).reduce((a, n) => a + n, 0);
    const leader = Object.keys(tallies).sort((a, b) => tallies[b] - tallies[a])[0];
    const round = { tallies, exhausted, continuing, eliminated: [], transfers: null, tiedForLast: false };
    rounds.push(round);

    if (continuing === 0) break;
    if (tallies[leader] * 2 > continuing || active.size === 1) {
      winner = leader;
      break;
    }
    if (active.size === 2) {
      // An exact tie between the last two; real elections break it by lot.
      round.tie = true;
      winner = leader;
      break;
    }

    // Break ties for last by earlier rounds' totals, then by list order.
    const order = [...ids].sort((a, b) => {
      for (let i = rounds.length - 2; i >= 0; i--) {
        const d = (rounds[i].tallies[b] ?? 0) - (rounds[i].tallies[a] ?? 0);
        if (d) return d;
      }
      return ids.indexOf(a) - ids.indexOf(b);
    });
    const { eliminated, tiedForLast } = pickEliminated(tallies, order);
    round.eliminated = eliminated;
    round.tiedForLast = tiedForLast;
    eliminated.forEach((id) => active.delete(id));

    // Where the eliminated candidates' ballots go next.
    const transfers = {};
    let toExhausted = 0;
    for (const b of ballots) {
      const top = topChoice(b.ranking, new Set([...active, ...eliminated]));
      if (!eliminated.includes(top)) continue;
      const next = topChoice(b.ranking, active);
      if (next === undefined) toExhausted += b.count;
      else transfers[next] = (transfers[next] ?? 0) + b.count;
    }
    round.transfers = { to: transfers, exhausted: toExhausted };
  }

  const first = rounds[0];
  const firstLeader = first
    ? Object.keys(first.tallies).sort((a, b) => first.tallies[b] - first.tallies[a])[0]
    : null;
  const totalBallots = ballots.reduce((a, b) => a + b.count, 0);
  return {
    rounds,
    winner,
    totalBallots,
    pluralityWinner: firstLeader,
    fromBehind: winner !== null && winner !== firstLeader,
  };
}

// Head-to-head: how many ballots rank a above b, and b above a.
export function headToHead(ballots, a, b) {
  let ab = 0;
  let ba = 0;
  for (const bal of ballots) {
    const ia = bal.ranking.indexOf(a);
    const ib = bal.ranking.indexOf(b);
    if (ia === -1 && ib === -1) continue;
    if (ib === -1 || (ia !== -1 && ia < ib)) ab += bal.count;
    else ba += bal.count;
  }
  return [ab, ba];
}

// Merge identical rankings into groups, largest first.
export function groupBallots(rankings) {
  const map = new Map();
  for (const r of rankings) {
    const key = r.join('|');
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([key, count]) => ({ ranking: key ? key.split('|') : [], count }))
    .sort((a, b) => b.count - a.count);
}
