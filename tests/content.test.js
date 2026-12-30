// Checks every lesson section is well-formed, so a typo in content can't break a lesson.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { course, allSections } from '../content/electrician/course.js';
import { RANGES, ampsFor, wattsFor } from '../js/visuals/flow-loop.js';
import { MATERIALS } from '../js/visuals/tester.js';
import { generators } from '../js/generators/electric.js';
import { DIAL, JACKS, TARGETS, read as readMeter, defaultMode } from '../js/visuals/meter.js';
import { SOURCES, SKINS, milliamps, bandFor } from '../js/visuals/shock.js';
import { checkLab } from '../js/lab.js';
import { solve as solveCircuit, MAX_BULBS } from '../js/visuals/circuit.js';

const TYPES = ['choice', 'goal', 'recap', 'sort', 'number', 'order', 'lab'];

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
// The meter's starting state, as js/visuals/meter.js builds it.
const meterStart = (v) => ({
  dial: v.dial ?? 'off', mode: v.mode ?? defaultMode(v.dial ?? 'off'),
  red: v.red === undefined ? 'v' : v.red, black: v.black === undefined ? 'com' : v.black,
  target: v.target ?? 'none', flipped: !!v.flipped,
});
const meterFull = (s) => { const r = readMeter(s); return { ...s, value: r.value, beep: r.beep, warn: r.warn }; };
function meterStates(v) {
  const u = new Set(v.unlock || []);
  const start = meterStart(v);
  const jacks = [null, ...Object.keys(JACKS)];
  const out = [];
  for (const dial of u.has('dial') ? DIAL.map((d) => d.id) : [start.dial]) {
    const modes = u.has('func') ? (DIAL.find((d) => d.id === dial).modes || [null])
      : [dial === start.dial ? start.mode : defaultMode(dial)];
    for (const mode of modes) {
      for (const red of u.has('leads') ? jacks : [start.red]) {
        for (const black of u.has('leads') ? jacks : [start.black]) {
          if (red && red === black) continue;
          for (const target of u.has('target') ? (v.choices || ['none', 'probes', '9v', 'aa', 'wire', 'broken', 'res']) : [start.target]) {
            for (const flipped of u.has('flip') ? [false, true] : [start.flipped]) {
              out.push(meterFull({ dial, mode, red, black, target, flipped }));
            }
          }
        }
      }
    }
  }
  return out;
}
const shockState = (source, skin) => { const volts = SOURCES[source].volts; const ohms = SKINS[skin].ohms; const mA = milliamps(volts, ohms); return { source, skin, volts, ohms, mA, band: bandFor(mA).id }; };

const circuitStart = (v) => ({ layout: v.layout || 'series', n: v.n ?? 2, closed: !!v.closed, broken: v.broken || 0, short: !!v.short, leak: !!v.leak, breaker: v.breaker || 0, gfci: !!v.gfci });
const circuitOut = (s) => { const r = solveCircuit(s); delete r.litList; return r; };
function circuitStates(v) {
  const u = new Set(v.unlock || []); const st = circuitStart(v); const out = [];
  for (const closed of u.has('switch') ? [false, true] : [st.closed])
    for (const layout of u.has('layout') ? ['series', 'parallel'] : [st.layout])
      for (let n = u.has('add') ? 1 : st.n; n <= (u.has('add') ? MAX_BULBS : st.n); n++)
        for (const broken of u.has('break') ? [0, ...Array.from({ length: n }, (_, i) => i + 1)] : [st.broken])
          for (const short of u.has('short') ? [false, true] : [st.short])
            for (const leak of u.has('leak') ? [false, true] : [st.leak]) out.push(circuitOut({ ...st, closed, layout, n, broken, short, leak }));
  return out;
}

const reachable = {
  circuit: circuitStates,
  meter: meterStates,
  shock: (v) => {
    const u = new Set(v.unlock || []);
    const out = [];
    for (const src of u.has('source') ? Object.keys(SOURCES) : [String(v.source ?? '120')]) {
      for (const skin of u.has('skin') ? Object.keys(SKINS) : [v.skin ?? 'dry']) out.push(shockState(src, skin));
    }
    return out;
  },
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
  circuit: (v) => circuitOut(circuitStart(v)),
  meter: (v) => meterFull(meterStart(v)),
  shock: (v) => shockState(String(v.source ?? '120'), v.skin ?? 'dry'),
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
  if (v.kind === 'meter') {
    if (v.dial) assert.ok(DIAL.some((d) => d.id === v.dial), `${where}: dial`);
    for (const t of [v.target, ...(v.choices || [])].filter(Boolean)) assert.ok(TARGETS[t], `${where}: target ${t}`);
  }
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
      if (sc.type === 'order') {
        assert.ok(sc.items.length >= 3, `${where}: order needs 3+ steps`);
        for (const it of sc.items) assert.ok(it.label && it.why, `${where}: each step needs a label and a why`);
      }
      if (sc.type === 'lab') {
        assert.ok(sc.steps.length >= 2, `${where}: lab steps`);
        for (const it of sc.items) {
          assert.ok(it.label && it.unit && it.min < it.max, `${where}: lab item ${it.label}`);
          assert.ok(it.notes.at(-1).below >= it.max, `${where}: lab notes cover up to max`);
          for (let x = it.min; x <= it.max; x += (it.max - it.min) / 50) assert.ok(checkLab(it, x).ok, `${where}: ${it.label} ${x}`);
          assert.ok(!checkLab(it, it.max + 1).ok && !checkLab(it, -1).ok && !checkLab(it, it.min / 2).ok, `${where}: lab rejects bad readings`);
        }
      }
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

// --- Resource page entries ---------------------------------------------------
test('every ready section has resource entries', async () => {
  for (const meta of allSections().filter((s) => s.load)) {
    const { section } = await meta.load();
    const r = section.reference;
    assert.ok(r, `${meta.id}: needs a reference block`);
    const n = (r.terms || []).length + (r.formulas || []).length + (r.steps || []).length;
    assert.ok(n >= 3, `${meta.id}: at least 3 entries`);
    for (const t of r.terms || []) assert.ok(t.term && t.meaning, `${meta.id}: term`);
    for (const f of r.formulas || []) assert.ok(f.name && f.formula && f.example, `${meta.id}: formula`);
    for (const st of r.steps || []) assert.ok(st.title && st.steps.length >= 2, `${meta.id}: steps`);
  }
});

// --- cards.json for the Home Screen widget ------------------------------------
import { readFileSync } from 'node:fs';
import { buildCards } from '../tools/build-cards.js';

test('NEC adoption dates agree across the lesson, recap and Montana quiz', async () => {
  const { section } = await import('../content/electrician/ch14/which-edition.js');
  const sort = section.screens.find((s) => s.type === 'sort');
  const rows = Object.fromEntries(section.screens.at(-1).rows);
  for (const [state, edition, date] of [['Maine', '2026 NEC', 'July 1, 2026'], ['Montana', '2023 NEC', 'September 26, 2026']]) {
    const item = sort.items.find((i) => i.label === state);
    assert.equal(sort.bins[item.bin], edition);
    assert.ok(item.why.includes(date) && rows[state].includes(date) && rows[state].includes(edition));
  }
  const card = section.cards.find((c) => c.id === 'which-edition.montana');
  assert.equal(card.options[card.correct], '2023');
});

test('load calculations distinguish the 2026 NEC from older editions', async () => {
  const { section } = await import('../content/electrician/ch8/load-calc.js');
  const { section: layout } = await import('../content/electrician/ch14/nec-layout.js');
  const { section: service } = await import('../content/electrician/ch8/service.js');
  for (const text of [section.screens.at(-1).note, layout.screens.at(-1).rows.flat().join(' '), service.screens[2].explain]) {
    assert.match(text, /2026 NEC Article 120|Article 120 in the 2026 NEC/);
    assert.match(text, /2020 and 2023 NEC Article 220|Article 220 in the 2020 and 2023 NEC/);
  }
  const article = section.cards.find((c) => c.id === 'load-calc.article');
  assert.match(article.prompt, /2026/);
  assert.equal(article.options[article.correct], '120');
  const rate = section.cards.find((c) => c.id === 'load-calc.3');
  assert.match(rate.prompt, /2023/);
  assert.equal(rate.options[rate.correct], '3 VA');
  assert.match(rate.explain, /2026 NEC.*2 VA.*service and feeder.*120\.41/);
  assert.match(layout.cards.find((c) => c.id === 'nec-layout.comm').prompt, /2020 and 2023/);
});

test('cards.json is up to date and every widget card is valid (run: npm run cards)', async () => {
  const want = await buildCards();
  const have = JSON.parse(readFileSync(new URL('../cards.json', import.meta.url), 'utf8'));
  assert.deepEqual(have, want, 'cards.json is out of date: run npm run cards');
  for (const c of want.cards) {
    assert.equal(c.o.length, 4, `${c.id}: 4 options`);
    assert.equal(new Set(c.o).size, 4, `${c.id}: options repeat`);
    assert.ok(c.a >= 0 && c.a < 4, `${c.id}: answer index`);
  }
});
