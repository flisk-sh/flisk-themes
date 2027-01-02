// Builds flisk.css and flisk.js, then points the icons at Neutral's: every portal has Neutral already and not Butter.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

execFileSync('bunx', ['astryx', 'theme', 'build', 'flisk.ts'], { stdio: 'inherit' });
const built = readFileSync('flisk.js', 'utf8');
const out = built
  .replace("import { butterTheme } from '@astryxdesign/theme-butter';", "import { neutralTheme } from '@astryxdesign/theme-neutral/built';")
  .replace(/^const themeIcons = .*$/m, 'const themeIcons = neutralTheme.icons;');
if (out.includes('butterTheme')) throw new Error('flisk.js still asks for Butter: the CLI writes it differently now.');
// Butter's parts name its own colours past the tokens: its blue, its yellow as the dark side of it, and the ink and soft
// text of its cards. Each becomes Flisk's. The info colour keeps its blue, so that it does not read as success.
const OWN = { '#225bff': '#137a52', '#194ce8': '#137a52', '#8fb0ff': '#97b2d8', '#1d1c11': '#10251f', '#605f52': '#4b6058', '#f3f2e2': '#ecedee', '#adac9e': '#a4a6ab' };
const ours = (text) => text
  .split('\n')
  .map((line) => (/--color-(text-)?info"?:/.test(line) ? line : line
    .replace(/(light-dark\([^()]*?, )#fdee8c/gi, '$1#97b2d8')
    .replace(new RegExp(Object.keys(OWN).join('|'), 'gi'), (hex) => OWN[hex.toLowerCase()])))
  .join('\n');
const plain = (text) => text.replace(/Sarina, "Brush Script MT", "Snell Roundhand", cursive/g, 'var(--font-family-heading)').replace(/Sarina, \\"Brush Script MT\\", \\"Snell Roundhand\\", cursive/g, 'var(--font-family-heading)');
writeFileSync('flisk.js', plain(ours(out)));
writeFileSync('flisk.css', plain(ours(readFileSync('flisk.css', 'utf8'))));
// The portals' lint refuses a triple slash reference, and no portal uses the extra card variants it declares.
writeFileSync('flisk.d.ts', readFileSync('flisk.d.ts', 'utf8').replace(/^\/\/\/ <reference .*\n/m, ''));
