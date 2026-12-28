// The circuit sandbox's rules: series vs parallel, breaks, shorts, breakers, GFCI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solve } from '../js/visuals/circuit.js';

test('switch off: nothing flows', () => {
  const r = solve({ layout: 'series', n: 2, closed: false });
  assert.equal(r.amps, 0); assert.equal(r.lit, 0);
});
test('series: one broken bulb puts them all out; bulbs are dim', () => {
  assert.deepEqual([solve({ layout: 'series', n: 2, closed: true }).lit, solve({ layout: 'series', n: 2, closed: true }).dim], [2, true]);
  assert.equal(solve({ layout: 'series', n: 3, closed: true, broken: 2 }).lit, 0);
  assert.equal(solve({ layout: 'series', n: 2, closed: true }).amps, 0.25); // 9 V ÷ 36 Ω
});
test('parallel: a broken bulb only takes out its own branch; amps add up', () => {
  const r = solve({ layout: 'parallel', n: 3, closed: true, broken: 2 });
  assert.equal(r.lit, 2); assert.equal(r.amps, 1); assert.equal(r.dim, false);
  assert.equal(solve({ layout: 'parallel', n: 4, closed: true }).amps, 2);
});
test('short: huge current, bulbs out; a breaker trips', () => {
  const r = solve({ layout: 'parallel', n: 2, closed: true, short: true });
  assert.ok(r.amps >= 40); assert.equal(r.lit, 0);
  const b = solve({ layout: 'parallel', n: 2, closed: true, short: true, breaker: 1.5 });
  assert.equal(b.tripped, true); assert.equal(b.amps, 0);
});
test('overload: too many parallel bulbs trips a 1.5 A breaker', () => {
  assert.equal(solve({ layout: 'parallel', n: 3, closed: true, breaker: 1.5 }).tripped, false);
  assert.equal(solve({ layout: 'parallel', n: 4, closed: true, breaker: 1.5 }).tripped, true);
});
test('GFCI trips on a leak; a plain circuit does not', () => {
  assert.equal(solve({ layout: 'parallel', n: 2, closed: true, leak: true, gfci: true }).gfciTripped, true);
  assert.equal(solve({ layout: 'parallel', n: 2, closed: true, leak: true }).lit, 2);
});
