import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ampsFor } from '../js/visuals/flow-loop.js';
import { merge } from '../js/progress-merge.js';

test("Ohm's law: amps = volts / ohms", () => {
  assert.equal(ampsFor(12, 3), 4);
  assert.equal(ampsFor(6, 2), 3);
  assert.equal(ampsFor(0, 5), 0);
  assert.equal(ampsFor(8, 2), 2 * ampsFor(4, 2)); // double the push, double the flow
});

test('progress merge keeps the furthest along copy', () => {
  const local = { a: { screen: 3, done: false, updatedAt: '2026-12-01' }, b: { screen: 1, done: false } };
  const cloud = { a: { screen: 5, done: false, updatedAt: '2026-11-01' }, c: { screen: 2, done: true } };
  const m = merge(local, cloud);
  assert.deepEqual(m.a, { screen: 5, done: false, updatedAt: '2026-12-01' });
  assert.equal(m.b.screen, 1);
  assert.equal(m.c.done, true);
});

test('progress merge: done on either device stays done', () => {
  const m = merge({ a: { screen: 2, done: true } }, { a: { screen: 9, done: false } });
  assert.equal(m.a.done, true);
  assert.equal(m.a.screen, 9);
});

test('progress merge copes with no cloud data', () => {
  assert.deepEqual(merge({ a: { screen: 1 } }, undefined), { a: { screen: 1 } });
});
