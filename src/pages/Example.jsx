import { Link, useParams } from 'react-router-dom';
import { useMemo } from 'react';
import { exampleById } from '../data/examples.js';
import { runInstantRunoff } from '../engine/irv.js';
import CountView from '../components/CountView.jsx';
import BallotGroups from '../components/BallotGroups.jsx';

export default function Example() {
  const { id } = useParams();
  const example = exampleById(id);
  const candidates = useMemo(
    () => example?.candidates.map((c) => ({ ...c, real: example.kind !== 'scenario' })) ?? [],
    [example]
  );
  const result = useMemo(() => (example ? runInstantRunoff(example) : null), [example]);

  if (!example) {
    return (
      <section>
        <h1>Example not found</h1>
        <p>
          There's no example at this address. <Link to="/examples">See all examples</Link>.
        </p>
      </section>
    );
  }

  return (
    <article className="example">
      <p className="crumb">
        <Link to="/examples">Examples</Link>
      </p>
      <h1>{example.title}</h1>
      <p className="lead">{example.lesson}</p>
      <p className="tags">{example.tags.join(' · ')}</p>
      {example.story.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <CountView key={example.id} candidates={candidates} result={result} autoplay />
      <dl className="cands">
        {candidates
          .filter((c) => c.note)
          .map((c) => (
            <div key={c.id}>
              <dt>{c.name}</dt>
              <dd>{c.note}</dd>
            </div>
          ))}
      </dl>
      <BallotGroups ballots={example.ballots} candidates={candidates} />
      {example.method && (
        <section className="method">
          <h2>How these ballots were built</h2>
          <p>{example.method}</p>
        </section>
      )}
      {example.sources && (
        <section className="method">
          <h2>Sources</h2>
          <ul>
            {example.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url}>{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
