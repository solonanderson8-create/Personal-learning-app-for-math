// Checks every lesson section is well-formed, so a typo in content can't break a lesson.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { course, allSections } from '../content/electrician/course.js';
import { RANGES, ampsFor, wattsFor } from '../js/visuals/flow-loop.js';
import { MATERIALS } from '../js/visuals/tester.js';
import { generators } from '../js/generators/electric.js';

const TYPES = ['choice', 'goal', 'recap', 'sort', 'number'];

test('section ids are unique', () => {
  const ids = allSections().map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('chapter ids are unique', () => {
  const ids = course.chapters.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
});

// Every state a goal screen's controls can reach, per visual kind.
const steps = (key) => { const { min, max, step } = RANGES[key]; const o = []; for (let v = min; v <= max; v += step) o.push(v); return o; };
const reachable = {
  'flow-loop': (v) => {
    const out = [];
    for (const volts of v.unlock?.includes('volts') ? steps('volts') : [v.volts]) {
      for (const ohms of v.unlock?.includes('ohms') ? steps('ohms') : [v.ohms]) {
        out.push({ volts, ohms, amps: ampsFor(volts, ohms), watts: wattsFor(volts, ohms) });
      }
    }
    return out;
  },
  atom: (v) => (v.unlock?.includes('pick') ? [{ picked: 'outer' }, { picked: 'inner' }] : []),
  'electron-wire': (v) => (v.unlock?.includes('switch') ? [{ on: true }, { on: false }] : []),
  tester: (v) => (v.unlock?.includes('material')
    ? (v.choices || Object.keys(MATERIALS)).map((m) => ({ material: m, lit: MATERIALS[m].conducts }))
    : []),
};
const startState = {
  'flow-loop': (v) => ({ volts: v.volts, ohms: v.ohms, amps: ampsFor(v.volts, v.ohms), watts: wattsFor(v.volts, v.ohms) }),
  atom: () => ({ picked: null }),
  'electron-wire': (v) => ({ on: !!v.on }),
  tester: (v) => ({ material: v.material ?? null, lit: !!(v.material && MATERIALS[v.material].conducts) }),
};

function checkVisual(v, where) {
  assert.ok(reachable[v.kind], `${where}: unknown visual kind "${v.kind}"`);
  if (v.kind === 'flow-loop') {
    for (const key of ['volts', 'ohms']) {
      const { min, max } = RANGES[key];
      assert.ok(v[key] >= min && v[key] <= max, `${where}: ${key} in range`);
    }
    for (const h of v.hide || []) assert.ok(['volts', 'ohms', 'amps', 'watts'].includes(h), `${where}: hide`);
  }
  if (v.kind === 'tester' && v.material) assert.ok(MATERIALS[v.material], `${where}: material`);
}

for (const meta of allSections().filter((s) => s.load)) {
  test(`section "${meta.id}" is well-formed`, async () => {
    const { section } = await meta.load();
    assert.equal(section.id, meta.id, 'file id matches course id');
    assert.ok(section.screens.length > 0);
    assert.equal(section.screens.at(-1).type, 'recap', 'last screen is a recap');

    section.screens.forEach((sc, i) => {
      const where = `${meta.id} screen ${i + 1}`;
      assert.ok(TYPES.includes(sc.type), `${where}: type`);
      assert.ok(sc.prompt?.trim(), `${where}: prompt`);
      if (sc.type !== 'recap') assert.ok(sc.explain?.trim(), `${where}: explain`);
      if (sc.visual) checkVisual(sc.visual, where);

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
        assert.ok(sc.visual?.unlock?.length, `${where}: goal needs something to move`);
        const hit = (s) => Object.entries(sc.target).every(([k, v]) => (typeof v === 'number' ? Math.abs(s[k] - v) < 1e-9 : s[k] === v));
        assert.ok(!hit(startState[sc.visual.kind](sc.visual)), `${where}: goal is not already met at the start`);
        assert.ok(reachable[sc.visual.kind](sc.visual).some(hit), `${where}: goal can be reached`);
      }
      if (sc.type === 'sort') {
        assert.ok(sc.bins.length >= 2, `${where}: bins`);
        assert.ok(sc.items.length >= 2, `${where}: items`);
        for (const it of sc.items) assert.ok(sc.bins[it.bin] !== undefined && it.label, `${where}: item ${it.label}`);
        for (let b = 0; b < sc.bins.length; b++) assert.ok(sc.items.some((it) => it.bin === b), `${where}: every bin used`);
      }
      if (sc.type === 'number') assert.ok(generators[sc.gen], `${where}: generator "${sc.gen}" exists`);
      if (sc.type === 'recap') {
        assert.ok(sc.rows.length > 0, `${where}: recap rows`);
        const cols = (sc.columns || [1, 2, 3]).length;
        for (const r of sc.rows) assert.equal(r.length, cols, `${where}: recap row width`);
      }
    });
  });
}

// --- Flashcard decks ---------------------------------------------------------
import { SETTINGS } from '../js/settings.js';

test('every ready section has a valid flashcard deck', async () => {
  const seen = new Set();
  for (const meta of allSections().filter((s) => s.load)) {
    const { section } = await meta.load();
    const cards = section.cards || [];
    assert.ok(cards.length >= SETTINGS.testCardsPerSection + 1, `${meta.id}: needs more cards (test + second chance)`);
    for (const c of cards) {
      assert.ok(c.id.startsWith(`${meta.id}.`), `${c.id}: id must start with "${meta.id}."`);
      assert.ok(!seen.has(c.id), `${c.id}: duplicate id`);
      seen.add(c.id);
      if (c.type === 'pick') {
        assert.equal(c.options.length, 4, `${c.id}: use 4 options`);
        assert.equal(new Set(c.options).size, 4, `${c.id}: options repeat`);
        assert.ok(Number.isInteger(c.correct) && c.options[c.correct], `${c.id}: bad correct index`);
        assert.ok(c.prompt, `${c.id}: no prompt`);
      } else if (c.type === 'type') {
        assert.ok(c.answer && c.prompt, `${c.id}: needs prompt + answer`);
      } else if (c.type === 'number') {
        assert.ok(generators[c.gen], `${c.id}: unknown generator ${c.gen}`);
      } else {
        assert.fail(`${c.id}: unknown card type ${c.type}`);
      }
    }
  }
});
