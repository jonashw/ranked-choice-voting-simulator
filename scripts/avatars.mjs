// Draws every made-up candidate's avatar once, into public/avatars/<name>.svg.
// Run after adding a name: `npm run avatars`. Open Peeps by Pablo Stanley, CC0 1.0.
import { writeFileSync } from 'node:fs';
import { createAvatar } from '@dicebear/core';
import * as openPeeps from '@dicebear/open-peeps';
import { examples } from '../src/data/examples.js';
import { PEOPLE } from '../src/data/people.js';

const names = new Set(PEOPLE.map((p) => p.name));
for (const e of examples) if (e.kind === 'scenario') e.candidates.forEach((c) => names.add(c.name));
for (const name of names) {
  const svg = createAvatar(openPeeps, { seed: name, size: 96 }).toString();
  writeFileSync(new URL(`../public/avatars/${name.toLowerCase()}.svg`, import.meta.url), svg);
}
console.log(`Drew ${names.size} avatars.`);
