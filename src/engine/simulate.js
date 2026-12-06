// Random electorates that behave like real ones.
//
// Voters and candidates sit on a left-to-right line of opinion. Each voter ranks
// candidates from nearest to farthest, with a little personal noise, and some voters
// stop ranking after their first few choices. Clustered voters and clumped candidates
// produce spoilers, come-from-behind wins, and center squeezes the way real races do.

import { groupBallots } from './irv.js';

// Small seeded generator so a shared seed rebuilds the same election.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gaussian = (rand) => {
  const u = 1 - rand();
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

export function simulateElection({ candidateIds, voters, seed, shortBallotShare = 0.3 }) {
  const rand = mulberry32(seed);
  const positions = Object.fromEntries(candidateIds.map((id) => [id, rand()]));
  // Two or three camps of voters, each a bell curve around its own center.
  const camps = Array.from({ length: 2 + Math.floor(rand() * 2) }, () => ({
    center: 0.1 + rand() * 0.8,
    spread: 0.08 + rand() * 0.15,
    weight: 0.5 + rand(),
  }));
  const totalWeight = camps.reduce((a, c) => a + c.weight, 0);

  const rankings = [];
  for (let i = 0; i < voters; i++) {
    let pick = rand() * totalWeight;
    const camp = camps.find((c) => (pick -= c.weight) <= 0) ?? camps[0];
    const me = camp.center + gaussian(rand) * camp.spread;
    const ranking = [...candidateIds]
      .map((id) => ({ id, d: Math.abs(positions[id] - me) + rand() * 0.08 }))
      .sort((a, b) => a.d - b.d)
      .map((x) => x.id);
    const length = rand() < shortBallotShare ? 1 + Math.floor(rand() * Math.min(2, ranking.length)) : ranking.length;
    rankings.push(ranking.slice(0, length));
  }
  return { positions, ballots: groupBallots(rankings) };
}
