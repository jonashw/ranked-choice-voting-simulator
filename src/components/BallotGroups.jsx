import { useState } from 'react';
import { fmt } from '../format.js';

const SHOW = 8;

// Ballots grouped by identical ranking, largest group first.
export default function BallotGroups({ ballots, candidates }) {
  const [all, setAll] = useState(false);
  const byId = Object.fromEntries(candidates.map((c) => [c.id, c]));
  const rows = all ? ballots : ballots.slice(0, SHOW);
  const total = ballots.reduce((a, b) => a + b.count, 0);
  return (
    <section className="ballots">
      <h2>The ballots</h2>
      <p className="muted">
        {fmt(total)} ballots in {fmt(ballots.length)} {ballots.length === 1 ? 'pattern' : 'patterns'}. Each row is one
        way of ranking the candidates, and how many voters ranked them that way.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col" className="num">
              Voters
            </th>
            <th scope="col">Ranking</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b, i) => (
            <tr key={i}>
              <td className="num">{fmt(b.count)}</td>
              <td>
                {b.ranking.length === 0 ? (
                  <span className="muted">No valid choice</span>
                ) : (
                  <ol className="ranking">
                    {b.ranking.map((id) => (
                      <li key={id}>{byId[id].name}</li>
                    ))}
                  </ol>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {ballots.length > SHOW && (
        <button type="button" className="quiet" onClick={() => setAll(!all)}>
          {all ? `Show the top ${SHOW} only` : `Show all ${fmt(ballots.length)} patterns`}
        </button>
      )}
    </section>
  );
}
