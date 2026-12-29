// Builds flisk.css and flisk.js, then points the icons at Neutral's: every portal has Neutral already and not Butter.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

execFileSync('bunx', ['astryx', 'theme', 'build', 'flisk.ts'], { stdio: 'inherit' });
const built = readFileSync('flisk.js', 'utf8');
const out = built
  .replace("import { butterTheme } from '@astryxdesign/theme-butter';", "import { neutralTheme } from '@astryxdesign/theme-neutral/built';")
  .replace(/^const themeIcons = .*$/m, 'const themeIcons = neutralTheme.icons;');
if (out.includes('butterTheme')) throw new Error('flisk.js still asks for Butter: the CLI writes it differently now.');
writeFileSync('flisk.js', out);
// The portals' lint refuses a triple slash reference, and no portal uses the extra card variants it declares.
writeFileSync('flisk.d.ts', readFileSync('flisk.d.ts', 'utf8').replace(/^\/\/\/ <reference .*\n/m, ''));
