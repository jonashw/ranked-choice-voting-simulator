# Ranked Choice Voting Simulator

Live at **https://rcv.jonashw.dev**. It shows how ranked choice voting (instant runoff) counts ballots for a single winner, round by round.

- **Simulate** builds a random election from voters who rank the candidates nearest their own views. The address bar keeps the seed, so any election can be shared and rebuilt exactly.
- **Examples** replays real elections (Maine 2018, Alaska 2022, Burlington 2009, and a Florida 2000 what-if) and small made-up scenarios that each show one idea, including where ranked choice voting falls short (the center squeeze).

## Supported use and pitfalls

- **Real elections are rebuilt from published round totals.** Where an official count gives only totals per round, transfers are shared in proportion, and each example's "How these ballots were built" section says so. Every round total matches the official count; individual ballot patterns are a reconstruction, not cast vote records. Don't cite the ballot table as real ballots.
- **The Florida 2000 example is a what-if.** Florida did not use ranked ballots; the second choices come from a national exit poll, stated on the page.
- **Ties** for last place are broken by earlier rounds, then list order; an exact tie in the final round is flagged on screen. Real elections break ties by lot.
- **Batch elimination**: candidates whose combined votes can't reach the next candidate are eliminated together, as Maine and Burlington do. It never changes the winner.
- The canonical address is rcv.jonashw.dev. The netlify.app and long jonashw.dev names forward there (see `netlify.toml`).

## Develop

```
npm install
npm run dev      # local server
npm test         # counting engine and example checks (vitest)
npm run build    # static site in build/
npm run avatars  # redraw candidate avatars after adding a made-up name
```

Built with React and Vite; no server or database. Examples live in `src/data/examples.js`; the counting rules are in `src/engine/irv.js`. Candidate drawings are [Open Peeps](https://www.openpeeps.com/) by Pablo Stanley (CC0), rendered by [DiceBear](https://www.dicebear.com/). Real people are shown by initials, not drawings.

Netlify builds `main` and serves deploy previews for pull requests.
