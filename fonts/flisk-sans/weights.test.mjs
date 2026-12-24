// node --test fonts/flisk-sans/weights.test.mjs
// WebKit draws every weight of a variable font as the thinnest one when the font has no STAT table (docs/adr/0006).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';

const FVAR = 47, GLYF = 10, LOCA = 11, OTHER = 63; // numbers of known tables in the WOFF2 format

function tables(file) {
  const b = readFileSync(new URL(file, import.meta.url));
  assert.equal(b.toString('latin1', 0, 4), 'wOF2', file);
  const found = new Set();
  let at = 48;
  const skipNumber = () => { while (b[at++] & 0x80); };
  for (let n = b.readUInt16BE(12); n > 0; n--) {
    const flags = b[at++], known = flags & 63, version = flags >> 6;
    if (known === OTHER) { found.add(b.toString('latin1', at, at + 4)); at += 4; } else found.add(known);
    skipNumber();
    if (known === GLYF || known === LOCA ? version !== 3 : version !== 0) skipNumber();
  }
  return found;
}

test('every variable font has a STAT table', () => {
  const files = readdirSync(new URL('.', import.meta.url)).filter((f) => f.endsWith('.woff2'));
  const variable = files.filter((f) => tables(f).has(FVAR));
  assert.ok(variable.filter((f) => f.startsWith('flisk-sans-')).length === 6);
  assert.deepEqual(variable.filter((f) => !tables(f).has('STAT')), []);
});
