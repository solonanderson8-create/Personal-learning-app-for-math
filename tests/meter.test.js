import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, hint, probeSides, TARGETS } from '../js/visuals/meter.js';
import { milliamps, bandFor } from '../js/visuals/shock.js';

const base = { dial: 'v', mode: 'dc', red: 'v', black: 'com', target: '9v', flipped: false };

test('meter: volts on a battery, sign, AC and mV', () => {
  assert.equal(read(base).value, 9.38);
  assert.equal(read({ ...base, flipped: true }).value, -9.38);
  assert.equal(read({ ...base, red: 'com', black: 'v' }).value, -9.38, 'swapped jacks act like swapped probes');
  assert.equal(read({ ...base, mode: 'ac' }).value, 0, 'a battery shows ~0 on AC');
  assert.equal(read({ ...base, dial: 'mv' }).value, 'OL');
  assert.equal(read({ ...base, target: 'wire' }).value, 0);
  assert.equal(read({ ...base, red: null }).value, 0, 'unplugged lead reads 0');
  assert.equal(read({ ...base, dial: 'off' }).text, '');
});

test('meter: red lead in an amps jack across a battery is a short', () => {
  assert.equal(read({ ...base, red: 'ma' }).warn, 'short');
  assert.equal(read({ ...base, red: '10a', dial: 'ohm', mode: 'ohm' }).warn, 'short');
  assert.equal(read({ ...base, red: '10a', target: 'wire' }).warn, null, 'no battery, no short');
});

test('meter: ohms, beep and diode', () => {
  const o = { ...base, dial: 'ohm', mode: 'ohm' };
  assert.equal(read({ ...o, target: 'res' }).value, 99.6);
  assert.equal(read({ ...o, target: 'broken' }).value, 'OL');
  assert.equal(read({ ...o, target: '9v' }).warn, 'live');
  assert.equal(read({ ...o, mode: 'beep', target: 'probes' }).beep, true);
  assert.equal(read({ ...o, mode: 'beep', target: 'res' }).beep, false, '100 Ω is too high to beep');
  assert.equal(read({ ...o, mode: 'beep', target: 'wire-b' }).beep, false);
  assert.equal(read({ ...o, mode: 'beep', target: 'probes', black: null }).value, 'OL');
  assert.equal(read({ ...o, mode: 'diode', target: 'res' }).value, 'OL');
});

test('meter: hints point at the first thing to fix', () => {
  const goal = { black: 'com', red: 'v', dial: 'v', mode: 'dc', target: 'aa', value: 1.56 };
  const start = { dial: 'off', mode: null, red: null, black: null, target: 'none', flipped: false };
  assert.match(hint(start, goal), /off/);
  assert.match(hint({ ...start, dial: 'v', mode: 'dc' }, goal), /COM/);
  assert.match(hint({ ...start, dial: 'v', mode: 'dc', black: 'com', red: 'ma', target: 'aa' }, goal), /short/);
  assert.match(hint({ ...base, mode: 'ac', target: 'aa' }, goal), /FUNC/);
  assert.match(hint({ ...base, target: 'none' }, goal), /AA battery/);
  assert.match(hint({ ...base, target: 'aa', flipped: true }, goal), /Swap/);
  assert.equal(hint({ ...base, target: 'aa' }, goal), null);
  assert.ok(Object.values(TARGETS).every((t) => t.name));
});

test('shock: Ohm’s law in milliamps and the bands', () => {
  assert.equal(milliamps(120, 100000), 1.2);
  assert.equal(milliamps(120, 1000), 120);
  assert.equal(bandFor(0.09).id, 'none');
  assert.equal(bandFor(1.2).id, 'tingle');
  assert.equal(bandFor(12).id, 'cant-let-go');
  assert.equal(bandFor(120).id, 'deadly');
});

test('meter: every target has a picture, and swapped probes swap sides', () => {
  for (const [id, t] of Object.entries(TARGETS)) assert.ok(t.look, `${id} needs a look`);
  assert.equal(TARGETS['wire-b'].look, TARGETS['wire-a'].look, 'the hidden break must not show');
  assert.equal(TARGETS['wire-c'].look, TARGETS['wire-a'].look);
  assert.deepEqual(probeSides(base), { left: 'red', right: 'black' });
  assert.deepEqual(probeSides({ ...base, flipped: true }), { left: 'black', right: 'red' });
});
