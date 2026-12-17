// Checks every lesson section is well-formed, so a typo in content can't break a lesson.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { course, allSections } from '../content/electrician/course.js';
import { RANGES, ampsFor } from '../js/visuals/flow-loop.js';

const VISUAL_KINDS = ['flow-loop'];
const TYPES = ['choice', 'goal', 'recap'];

test('section ids are unique', () => {
  const ids = allSections().map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('chapter ids are unique', () => {
  const ids = course.chapters.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
});

// Every value a slider can reach for one key, with the other key held fixed.
function reachable(visual) {
  const states = [];
  const vs = visual.unlock?.includes('volts') ? stepsOf('volts') : [visual.volts];
  const os = visual.unlock?.includes('ohms') ? stepsOf('ohms') : [visual.ohms];
  for (const volts of vs) for (const ohms of os) states.push({ volts, ohms, amps: ampsFor(volts, ohms) });
  return states;
}
function stepsOf(key) {
  const { min, max, step } = RANGES[key];
  const out = [];
  for (let v = min; v <= max; v += step) out.push(v);
  return out;
}

for (const meta of allSections().filter((s) => s.load)) {
  test(`section "${meta.id}" is well-formed`, async () => {
    const { section } = await meta.load();
    assert.equal(section.id, meta.id, 'file id matches course id');
    assert.ok(section.screens.length > 0);
    assert.equal(section.screens.at(-1).type, 'recap', 'last screen is a recap');

    section.screens.forEach((sc, i) => {
      const where = `screen ${i + 1}`;
      assert.ok(TYPES.includes(sc.type), `${where}: type`);
      assert.ok(sc.prompt?.trim(), `${where}: prompt`);
      if (sc.type !== 'recap') assert.ok(sc.explain?.trim(), `${where}: explain`);
      if (sc.visual) {
        assert.ok(VISUAL_KINDS.includes(sc.visual.kind), `${where}: visual kind`);
        for (const h of sc.visual.hide || []) assert.ok(['volts', 'ohms', 'amps'].includes(h), `${where}: hide`);
        for (const key of ['volts', 'ohms']) {
          const { min, max } = RANGES[key];
          assert.ok(sc.visual[key] >= min && sc.visual[key] <= max, `${where}: ${key} in range`);
        }
      }
      if (sc.type === 'choice') {
        assert.ok(sc.options.length >= 2, `${where}: options`);
        assert.ok(Number.isInteger(sc.correct) && sc.options[sc.correct] !== undefined, `${where}: correct index`);
        assert.equal(new Set(sc.options).size, sc.options.length, `${where}: options unique`);
        for (const k of Object.keys(sc.why || {})) {
          assert.ok(Number(k) !== sc.correct && sc.options[k] !== undefined, `${where}: why only for wrong options`);
        }
        if (sc.after) assert.ok(sc.visual, `${where}: 'after' needs a visual`);
      }
      if (sc.type === 'goal') {
        assert.ok(sc.visual?.unlock?.length, `${where}: goal needs an unlocked slider`);
        const start = { volts: sc.visual.volts, ohms: sc.visual.ohms, amps: ampsFor(sc.visual.volts, sc.visual.ohms) };
        const hit = (s) => Object.entries(sc.target).every(([k, v]) => Math.abs(s[k] - v) < 1e-9);
        assert.ok(!hit(start), `${where}: goal is not already met at the start`);
        assert.ok(reachable(sc.visual).some(hit), `${where}: goal can be reached with the sliders`);
      }
      if (sc.type === 'recap') assert.ok(sc.rows.length > 0, `${where}: recap rows`);
    });
  });
}
