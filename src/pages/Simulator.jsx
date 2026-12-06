import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { simulateElection } from '../engine/simulate.js';
import { runInstantRunoff } from '../engine/irv.js';
import CountView from '../components/CountView.jsx';
import BallotGroups from '../components/BallotGroups.jsx';
import Avatar from '../components/Avatar.jsx';
import { fmt } from '../format.js';
import { PEOPLE } from '../data/people.js';

const VOTER_STEPS = [25, 100, 500, 2000, 10000];
const newSeed = () => Math.floor(Math.random() * 1e9);

export default function Simulator() {
  const [params, setParams] = useSearchParams();
  const seed = Number(params.get('seed')) || null;
  const voters = VOTER_STEPS.includes(Number(params.get('voters'))) ? Number(params.get('voters')) : 500;
  const chosen = (params.get('c') ?? 'ada,bo,chen,dara').split(',').filter((id) => PEOPLE.some((p) => p.id === id));
  const [run, setRun] = useState(0); // bumps when the visitor presses Simulate, so the count plays

  const candidates = PEOPLE.filter((p) => chosen.includes(p.id));
  const update = (next) => {
    const merged = { seed: seed ?? newSeed(), voters, c: chosen.join(','), ...next };
    setParams(Object.fromEntries(Object.entries(merged).map(([k, v]) => [k, String(v)])), { replace: true });
  };
  const toggle = (id) => {
    const next = chosen.includes(id) ? chosen.filter((c) => c !== id) : [...chosen, id];
    if (next.length >= 2) update({ c: PEOPLE.filter((p) => next.includes(p.id)).map((p) => p.id).join(',') });
  };

  const effectiveSeed = seed ?? 20221;
  const election = useMemo(() => {
    const { ballots } = simulateElection({ candidateIds: candidates.map((c) => c.id), voters, seed: effectiveSeed });
    return { candidates, ballots };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosen.join(','), voters, effectiveSeed]);
  const result = useMemo(() => runInstantRunoff(election), [election]);

  return (
    <>
      <h1>Simulate an election</h1>
      <p className="lead">
        Pick the candidates and how many people vote. Each simulated voter ranks the candidates closest to their own
        views, and some rank only one or two.
      </p>

      <form className="settings" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Candidates</legend>
          <div className="people">
            {PEOPLE.map((p) => (
              <label key={p.id} className="person">
                <input type="checkbox" checked={chosen.includes(p.id)} onChange={() => toggle(p.id)} />
                <Avatar candidate={p} size={44} />
                <span>{p.name}</span>
              </label>
            ))}
          </div>
          <p className="hint">At least two. Three or more makes runoffs likely.</p>
        </fieldset>
        <fieldset>
          <legend>Voters</legend>
          <div className="seg" role="radiogroup" aria-label="Voters">
            {VOTER_STEPS.map((n) => (
              <label key={n}>
                <input type="radio" name="voters" checked={voters === n} onChange={() => update({ voters: n })} />
                {fmt(n)}
              </label>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          className="primary"
          onClick={() => {
            update({ seed: newSeed() });
            setRun((n) => n + 1);
          }}
        >
          Simulate an election
        </button>
      </form>

      <CountView
        key={`${effectiveSeed}-${chosen.join()}-${voters}-${run}`}
        candidates={candidates}
        result={result}
        autoplay={run > 0}
        scrollOnPlay
      />
      {seed && (
        <p className="muted small">The address bar holds this exact election, so you can share it or come back to it.</p>
      )}
      <BallotGroups ballots={election.ballots} candidates={candidates} />
    </>
  );
}
