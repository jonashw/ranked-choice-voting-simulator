import { useEffect, useMemo, useRef, useState } from 'react';
import Avatar from './Avatar.jsx';
import { fmt, pct, nameList } from '../format.js';

const COUNT_MS = 2600;
const ROUND_MS = 2200;

const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shows the count round by round. When playing, round 1 fills in as if ballots were
// arriving on election night, then each runoff moves the eliminated candidates' ballots.
export default function CountView({ candidates, result, autoplay = false, scrollOnPlay = false }) {
  const box = useRef();
  const last = result.rounds.length - 1;
  const [round, setRound] = useState(autoplay && !reducedMotion() ? 0 : last);
  const [progress, setProgress] = useState(autoplay && !reducedMotion() ? 0 : 1);
  const [playing, setPlaying] = useState(autoplay && !reducedMotion());
  const raf = useRef();
  const timer = useRef();

  const byId = useMemo(() => Object.fromEntries(candidates.map((c) => [c.id, c])), [candidates]);
  // Each candidate's lean while the first count streams in, so early leads can change hands.
  const lean = useMemo(
    () => Object.fromEntries(candidates.map((c, i) => [c.id, Math.sin(i * 2.4 + result.totalBallots) * 0.35])),
    [candidates, result.totalBallots]
  );
  const outIn = useMemo(() => {
    const m = {};
    result.rounds.forEach((r, i) => r.eliminated.forEach((id) => (m[id] = i)));
    return m;
  }, [result]);

  useEffect(() => {
    if (scrollOnPlay && autoplay) box.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }, [scrollOnPlay, autoplay]);

  useEffect(() => {
    if (!playing) return;
    if (round === 0 && progress < 1) {
      const start = performance.now() - progress * COUNT_MS;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / COUNT_MS);
        setProgress(p);
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf.current);
    }
    if (round < last) {
      timer.current = setTimeout(() => setRound((r) => r + 1), ROUND_MS);
      return () => clearTimeout(timer.current);
    }
    setPlaying(false);
  }, [playing, round, progress, last]);

  const play = () => {
    if (round === last && progress === 1) {
      setRound(0);
      setProgress(reducedMotion() ? 1 : 0);
    }
    setPlaying(true);
  };
  const pick = (i) => {
    setPlaying(false);
    setRound(i);
    setProgress(1);
  };

  const r = result.rounds[round];
  const counting = round === 0 && progress < 1;
  const shown = Object.fromEntries(
    Object.entries(r.tallies).map(([id, n]) => [id, Math.round(n * progress * (1 + lean[id] * (1 - progress)))])
  );
  const continuing = counting ? Object.values(shown).reduce((a, n) => a + n, 0) : r.continuing;
  const scale = Math.max(...Object.values(result.rounds[0].tallies), 1);
  const scaleMax = Math.max(scale, result.rounds[0].continuing / 2) * 1.05;
  const prev = round > 0 ? result.rounds[round - 1] : null;
  const gained = prev?.transfers?.to ?? {};
  const done = round === last && !counting;
  const winner = result.winner ? byId[result.winner] : null;

  // Everyone still in this round, plus anyone already out, in first-round order so bars don't jump around.
  const order = Object.keys(result.rounds[0].tallies).sort(
    (a, b) => result.rounds[0].tallies[b] - result.rounds[0].tallies[a]
  );

  return (
    <section className={counting ? 'count counting' : 'count'} aria-label="The count" ref={box}>
      <div className="count-status" aria-live="polite">
        {counting ? (
          <p>
            Counting first choices: <strong>{fmt(continuing)}</strong> of {fmt(r.continuing + r.exhausted)} ballots
          </p>
        ) : done && winner ? (
          <p>
            <strong>{winner.name} wins</strong>
            {last === 0 ? ' on the first count' : ` in round ${round + 1}`} with {fmt(r.tallies[winner.id])} of{' '}
            {fmt(r.continuing)} ballots still in play ({pct(r.tallies[winner.id], r.continuing)}).
            {r.tie && ' The final round was an exact tie; real elections settle that by lot.'}
          </p>
        ) : (
          <p>
            Round {round + 1}: nobody has more than half of the {fmt(r.continuing)} ballots in play, so{' '}
            {nameList(r.eliminated.map((id) => byId[id].name))} {r.eliminated.length > 1 ? 'are' : 'is'} eliminated
            {r.eliminated.length > 1 ? ' together' : ''}.
            {r.tiedForLast && ' (Tied for last; broken by earlier rounds, then list order.)'}
          </p>
        )}
        {prev && (
          <p className="transfer">
            From round {round}, ballots for {nameList(prev.eliminated.map((id) => byId[id].name))} moved{' '}
            {nameList(
              Object.entries(prev.transfers.to)
                .sort((a, b) => b[1] - a[1])
                .map(([id, n]) => `${fmt(n)} to ${byId[id].name}`)
            )}
            {prev.transfers.exhausted ? `; ${fmt(prev.transfers.exhausted)} had no more choices` : ''}.
          </p>
        )}
        {done && result.pluralityWinner && (
          <p className="plurality">
            {result.pluralityWinner !== result.winner
              ? `Plurality, counting first choices only, would have picked ${byId[result.pluralityWinner].name}.`
              : 'Plurality, counting first choices only, picks the same winner here.'}
          </p>
        )}
      </div>

      <ol className="bars">
        {order.map((id) => {
          const c = byId[id];
          const out = outIn[id] !== undefined && outIn[id] < round;
          const n = out ? 0 : shown[id] ?? 0;
          const add = !counting && gained[id] ? gained[id] : 0;
          const isWinner = done && result.winner === id;
          return (
            <li key={id} className={out ? 'out' : isWinner ? 'winner' : ''}>
              <Avatar candidate={c} size={36} />
              <div className="bar-body">
                <div className="bar-label">
                  <span className="bar-name">{c.name}</span>
                  <span className="bar-num">
                    {out ? (
                      `Out after round ${outIn[id] + 1}`
                    ) : (
                      <>
                        {fmt(n)}
                        {!counting && <span className="bar-pct"> {pct(n, continuing)}</span>}
                        {add > 0 && <span className="bar-add"> +{fmt(add)}</span>}
                        {isWinner && <span className="bar-flag"> Winner</span>}
                      </>
                    )}
                  </span>
                </div>
                <div className="track">
                  <div className="fill" style={{ width: `${(n / scaleMax) * 100}%` }}>
                    {add > 0 && <div className="fill-add" style={{ width: `${(add / n) * 100}%` }} />}
                  </div>
                  {continuing > 0 && (
                    <div className="majority" style={{ left: `${(continuing / 2 / scaleMax) * 100}%` }} />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="legend">
        The line marks half of the ballots still in play. A lighter end on a bar, with a plus number, is what that
        candidate picked up this round.
      </p>

      <div className="count-controls">
        <button type="button" className="primary" onClick={playing ? () => setPlaying(false) : play}>
          {playing ? 'Pause' : done ? 'Replay the count' : 'Play the count'}
        </button>
        {last > 0 && (
          <div className="seg" role="radiogroup" aria-label="Show round">
            {result.rounds.map((_, i) => (
              <label key={i}>
                <input type="radio" name="round" checked={round === i} onChange={() => pick(i)} />
                Round {i + 1}
              </label>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
