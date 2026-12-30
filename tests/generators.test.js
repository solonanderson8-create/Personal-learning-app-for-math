// Every number generator: answers are positive with at most two decimals, and match the rule; steps end with the answer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generators, checkNumber, UNITS } from '../js/generators/electric.js';

// Small seeded random, so failures can be repeated.
function seeded(seed) {
  return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
}
const numbersIn = (text) => (text.replace(/,/g, '').match(/\d+/g) || []).map(Number);

const RULES = {
  'ohm-amps': ([volts, ohms], a) => a === volts / ohms,
  'ohm-volts': ([amps, ohms], a) => a === amps * ohms,
  'ohm-ohms': ([volts, amps], a) => a === volts / amps,
  'watts-from-amps': ([volts, amps], a) => volts === 120 && a === volts * amps,
  'amps-from-watts': ([watts, volts], a) => volts === 120 && a === watts / volts,
  'shock-ma': ([volts, ohms], a) => Math.abs(a - (volts / ohms) * 1000) < 1e-9,
  'series-ohms': (n, a) => a === n.reduce((x, y) => x + y, 0),
  'series-amps': ([v, r1, r2], a) => a === v / (r1 + r2),
  'parallel-equal': ([count, each], a) => a === each / count,
  'parallel-two': ([x, y], a) => a === (x * y) / (x + y),
  'branch-amps': ([v, ...w], a) => v === 120 && a === Math.round((w.reduce((x, y) => x + y, 0) / 120) * 10) / 10,
  'breaker-80': ([, br, pct], a) => pct === 80 && a === br * 0.8,
  'fraction-of': ([whole, top, bottom], a) => a === (whole * top) / bottom,
  'percent-of': ([base, pct], a) => a === (base * pct) / 100,
  'solve-x': ([x, b, c], a) => x * a + b === c,
  'inches-feet': ([inches], a) => a === inches / 12,
  'lighting-va': ([edition, sq, per], a) => edition === 2023 && per === 3 && a === sq * 3,
  'xfmr-volts': ([ratio, one, vin], a) => one === 1 && a === vin / ratio,
  'xfmr-amps': ([vin, ain, vout], a) => a === (vin * ain) / vout,
  'three-phase-watts': ([, v, amps], a) => a === Math.round(v * amps * 1.732),
  'func-value': ([a, b, x], ans) => ans === a * x + b,
  'next-in-pattern': ([s1, s2, , s4], ans) => ans === s4 + (s2 - s1),
  'box-fill': (n, a, prompt) => {
    const [cables, awg, wires] = prompt.match(/(\d) cables? of (\d+)\/(\d)/).slice(1).map(Number);
    const vol = { 14: 2, 12: 2.25 }[awg];
    const count = cables * wires + (/switch/.test(prompt) ? 2 : 0) + 1 + (/clamps/.test(prompt) ? 1 : 0);
    return Math.abs(a - count * vol) < 1e-9;
  },
  'bend-stub': (n, a, prompt) => { const stub = +prompt.match(/\*\*(\d+)-inch\*\* stub/)[1]; const take = +prompt.match(/take-up is \*\*(\d+) inches/)[1]; return a === stub - take; },
  'bend-offset': (n, a, prompt) => { const depth = +prompt.match(/\*\*(\d+) inches\*\* deep/)[1]; const mult = parseFloat(prompt.match(/is \*\*([\d.]+)\*\*/)[1]); return Math.abs(a - Math.round(depth * mult * 10) / 10) < 1e-9; },
  'hp-watts': (n, a, prompt) => a === parseFloat(prompt.match(/A ([\d.]+) horse/)[1]) * 746,
};

for (const [name, gen] of Object.entries(generators)) {
  test(`generator ${name}: 500 problems are all correct`, () => {
    const rand = seeded(42);
    for (let i = 0; i < 500; i++) {
      const p = gen(rand);
      assert.ok(Math.abs(p.answer * 100 - Math.round(p.answer * 100)) < 1e-9 && p.answer > 0, `positive answer, at most 2 decimals (box fill uses 2.25): ${p.prompt}`);
      assert.ok(UNITS[p.unit], 'known unit');
      assert.ok(RULES[name](numbersIn(p.prompt), p.answer, p.prompt), `rule holds: ${p.prompt} → ${p.answer}`);
      assert.ok(p.steps.at(-1).replace(/,/g, '').endsWith(String(p.answer)), 'last step shows the answer');
      assert.ok(checkNumber(String(p.answer), p.answer, p.unit).ok, 'own answer is accepted');
    }
  });
}

test('checkNumber: plain numbers, units, commas', () => {
  assert.ok(checkNumber('6', 6, 'A').ok);
  assert.ok(checkNumber(' 6 A ', 6, 'A').ok);
  assert.ok(checkNumber('6amps', 6, 'A').ok);
  assert.ok(checkNumber('6 amp', 6, 'A').ok);
  assert.ok(checkNumber('1,200 W', 1200, 'W').ok);
  assert.ok(checkNumber('1200 watts', 1200, 'W').ok);
  assert.ok(checkNumber('6 ohms', 6, 'Ω').ok);
  assert.ok(checkNumber('6Ω', 6, 'Ω').ok);
  assert.ok(checkNumber('6.0', 6, 'A').ok);
});

test('checkNumber: wrong number, wrong unit, misspelled unit, junk', () => {
  assert.equal(checkNumber('5', 6, 'A').reason, 'number');
  assert.equal(checkNumber('60', 6, 'A').reason, 'number'); // digit slip is still wrong
  assert.equal(checkNumber('6 V', 6, 'A').reason, 'unit');
  assert.equal(checkNumber('6 amsp', 6, 'A').reason, 'unit'); // exact spelling
  assert.equal(checkNumber('six', 6, 'A').reason, 'unreadable');
  assert.equal(checkNumber('', 6, 'A').reason, 'unreadable');
});

test('generators: never "1 amps" (grammar)', () => {
  for (const [name, gen] of Object.entries(generators)) {
    for (let i = 0; i < 400; i++) {
      const p = gen().prompt;
      assert.ok(!/\b1 amps\b/.test(p), `${name}: ${p}`);
      assert.ok(!/\b1 amp flow\b/.test(p), `${name}: ${p}`);
    }
  }
});

test('cards.json: never "1 amps" / "1 volts" in a question or option', async () => {
  const { readFileSync } = await import('node:fs');
  const deck = JSON.parse(readFileSync(new URL('../cards.json', import.meta.url)));
  for (const c of deck.cards) for (const s of [c.q, ...c.o]) assert.ok(!/(^|[^\d.,])1 (amps|volts|ohms|watts|milliamps)\b/.test(s), `${c.id}: ${s}`);
});
