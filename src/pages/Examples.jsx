import { Link } from 'react-router-dom';
import { examples } from '../data/examples.js';

const Group = ({ title, intro, items }) => (
  <section className="catalog">
    <h2>{title}</h2>
    <p className="muted">{intro}</p>
    <ul>
      {items.map((e) => (
        <li key={e.id}>
          <Link to={`/examples/${e.id}`}>{e.title}</Link>
          <p>{e.lesson}</p>
          <p className="tags">{e.tags.join(' · ')}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default function Examples() {
  return (
    <>
      <h1>Examples</h1>
      <p className="lead">
        Close calls where the counting rule decided the winner, and small made-up elections that each show one idea.
      </p>
      <Group
        title="Real elections"
        intro="Official round-by-round totals, with sources. One what-if replays a plurality election with ranked ballots."
        items={examples.filter((e) => e.kind !== 'scenario')}
      />
      <Group
        title="Made-up scenarios"
        intro="A handful of voters each, so every ballot is visible."
        items={examples.filter((e) => e.kind === 'scenario')}
      />
    </>
  );
}
