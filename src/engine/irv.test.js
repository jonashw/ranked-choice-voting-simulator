import { describe, expect, it } from 'vitest';
import { runInstantRunoff, headToHead, groupBallots, pickEliminated } from './irv.js';
import { simulateElection } from './simulate.js';
import { examples, exampleById } from '../data/examples.js';

const run = (id) => runInstantRunoff(exampleById(id));

describe('real elections match their official round totals', () => {
  it('Maine 2nd District 2018', () => {
    const r = run('maine-2nd-district-2018');
    expect(r.rounds[0].tallies).toMatchObject({ poliquin: 134184, golden: 132013, bond: 16552, hoar: 6875 });
    expect(r.rounds[0].eliminated.sort()).toEqual(['bond', 'hoar']);
    expect(r.rounds[1].tallies).toEqual({ poliquin: 138931, golden: 142440 });
    expect(r.rounds[1].exhausted).toBe(8253);
    expect(r.winner).toBe('golden');
    expect(r.fromBehind).toBe(true);
  });

  it('Alaska special 2022', () => {
    const r = run('alaska-special-2022');
    expect(r.rounds[0].tallies).toEqual({ peltola: 75799, palin: 58973, begich: 53810 });
    expect(r.rounds[1].tallies).toEqual({ peltola: 91266, palin: 86026 });
    expect(r.rounds[1].exhausted).toBe(14997);
    expect(r.winner).toBe('peltola');
  });

  it('Burlington 2009', () => {
    const r = run('burlington-mayor-2009');
    expect(r.rounds[0].tallies).toEqual({ kiss: 2585, wright: 2951, montroll: 2063, smith: 1306, others: 71 });
    expect(r.rounds[0].eliminated.sort()).toEqual(['others', 'smith']);
    expect(r.rounds[1].tallies).toEqual({ kiss: 2981, wright: 3294, montroll: 2554 });
    expect(r.rounds[2].tallies).toEqual({ kiss: 4313, wright: 4061 });
    expect(r.winner).toBe('kiss');
    expect(r.totalBallots).toBe(8976);
  });

  it('Florida 2000 what-if', () => {
    const r = run('florida-president-2000-what-if');
    expect(r.pluralityWinner).toBe('bush');
    expect(r.rounds[0].tallies.bush - r.rounds[0].tallies.gore).toBe(537);
    expect(r.winner).toBe('gore');
  });
});

describe('made-up scenarios tell the story they claim', () => {
  it('spoiler: plurality and ranked winners differ', () => {
    const r = run('spoiler');
    expect(r.pluralityWinner).toBe('cy');
    expect(r.winner).toBe('ana');
  });
  it('center squeeze: Mo beats both head-to-head but loses', () => {
    const e = exampleById('center-squeeze');
    expect(headToHead(e.ballots, 'mo', 'lee')).toEqual([14, 9]);
    expect(headToHead(e.ballots, 'mo', 'nia')).toEqual([15, 8]);
    expect(runInstantRunoff(e).winner).toBe('lee');
  });
  it('first-round majority ends after one round', () => {
    expect(run('first-round-majority').rounds).toHaveLength(1);
  });
  it('ballots run out: winner below half of all ballots', () => {
    const r = run('ballots-run-out');
    const last = r.rounds.at(-1);
    expect(r.winner).toBe('pat');
    expect(last.tallies.pat).toBe(8);
    expect(last.exhausted).toBe(4);
  });
  it('every example has a winner, sources where real, and a unique id', () => {
    const ids = new Set();
    for (const e of examples) {
      expect(runInstantRunoff(e).winner).toBeTruthy();
      if (e.kind !== 'scenario') expect(e.sources.length).toBeGreaterThan(0);
      expect(ids.has(e.id)).toBe(false);
      ids.add(e.id);
    }
  });
});

describe('counting rules', () => {
  it('eliminates a candidate with zero first choices', () => {
    const r = runInstantRunoff({
      candidates: [{ id: 'a' }, { id: 'b' }, { id: 'c' }],
      ballots: [{ ranking: ['a', 'c'], count: 2 }, { ranking: ['b'], count: 2 }],
    });
    expect(r.rounds[0].tallies.c).toBe(0);
    expect(r.rounds[0].eliminated).toEqual(['c']);
  });
  it('batch-eliminates only when the trailing group cannot catch up', () => {
    expect(pickEliminated({ a: 10, b: 6, c: 3, d: 2 }, ['a', 'b', 'c', 'd']).eliminated.sort()).toEqual(['c', 'd']);
    expect(pickEliminated({ a: 10, b: 4, c: 3, d: 2 }, ['a', 'b', 'c', 'd']).eliminated).toEqual(['d']);
  });
  it('flags a tie for last place', () => {
    expect(pickEliminated({ a: 5, b: 3, c: 3 }, ['a', 'b', 'c']).tiedForLast).toBe(true);
  });
  it('groups identical rankings', () => {
    expect(groupBallots([['a', 'b'], ['a', 'b'], ['b']])).toEqual([
      { ranking: ['a', 'b'], count: 2 },
      { ranking: ['b'], count: 1 },
    ]);
  });
  it('simulation is repeatable from a seed and counts every voter', () => {
    const ids = ['a', 'b', 'c', 'd'];
    const one = simulateElection({ candidateIds: ids, voters: 300, seed: 42 });
    const two = simulateElection({ candidateIds: ids, voters: 300, seed: 42 });
    expect(one).toEqual(two);
    expect(one.ballots.reduce((s, b) => s + b.count, 0)).toBe(300);
  });
});
