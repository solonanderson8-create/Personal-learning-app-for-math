// Every number generator: answers are positive with at most one decimal, and match the rule; steps end with the answer.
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
};

for (const [name, gen] of Object.entries(generators)) {
  test(`generator ${name}: 500 problems are all correct`, () => {
    const rand = seeded(42);
    for (let i = 0; i < 500; i++) {
      const p = gen(rand);
      assert.ok(Number.isInteger(Math.round(p.answer * 10) / 1) && Math.abs(p.answer * 10 - Math.round(p.answer * 10)) < 1e-9 && p.answer > 0, `positive answer, at most 1 decimal: ${p.prompt}`);
      assert.ok(UNITS[p.unit], 'known unit');
      assert.ok(RULES[name](numbersIn(p.prompt), p.answer), `rule holds: ${p.prompt} → ${p.answer}`);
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
