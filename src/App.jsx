import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Simulator from './pages/Simulator.jsx';
import Examples from './pages/Examples.jsx';
import Example from './pages/Example.jsx';
import ThemeSwitch from './components/ThemeSwitch.jsx';

function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>
        That address isn't part of the simulator. Try the <NavLink to="/">simulator</NavLink> or the{' '}
        <NavLink to="/examples">examples</NavLink>.
      </p>
    </section>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <div className="page">
      <header className="site-header">
        <NavLink to="/" className="site-name" end>
          Ranked Choice Voting Simulator
        </NavLink>
        <nav aria-label="Main">
          <NavLink to="/" end>
            Simulate
          </NavLink>
          <NavLink to="/examples">Examples</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Simulator />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/examples/:id" element={<Example />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>
          Made by <a href="https://jonashw.dev/">Jon Wilson</a>. How ranked choice voting works:{' '}
          <a href="https://fairvote.org/our-reforms/ranked-choice-voting/">FairVote</a>. Ideas or errors?{' '}
          <a href="https://forms.gle/4m8ih2JKVVZCKtq96">Send feedback</a>.
        </p>
        <ThemeSwitch />
      </footer>
    </div>
  );
}
