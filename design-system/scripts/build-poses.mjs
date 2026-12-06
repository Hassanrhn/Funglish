// Writes every character pose to assets/characters/poses/<character>-<pose>.svg (shown on the
// design system's "character sheets" page). Run: node design-system/scripts/build-poses.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHARACTERS, cast, draw, EXPRESSIONS, VIEWS } from './character-poses.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const chars = cast(root);
const dir = join(root, 'assets', 'characters', 'poses');
mkdirSync(dir, { recursive: true });
let n = 0;
for (const id of CHARACTERS) for (const p of [...VIEWS, ...EXPRESSIONS]) { writeFileSync(join(dir, `${id}-${p.key}.svg`), draw(chars[id], p.key) + '\n'); n++; }
console.log(`Wrote ${n} poses → assets/characters/poses/`);
