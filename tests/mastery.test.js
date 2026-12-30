import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../js/mastery.js';
import { SETTINGS } from '../js/settings.js';
import { nextStep, unlockedChapters, testReady, reviewsForDay } from '../js/planner.js';
import { prepare } from '../js/cards.js';

const D = '2026-12-17';

test('practice: passes after 3 in a row, a miss resets the streak', () => {
  let s = M.learning();
  let r = M.practice(s, true, D); r = M.practice(r.state, true, D); r = M.practice(r.state, false, D);
  assert.equal(r.state.streak, 0);
  for (let i = 0; i < SETTINGS.passStreak - 1; i++) { r = M.practice(r.state, true, D); assert.equal(r.event, null); }
  r = M.practice(r.state, true, D);
  assert.equal(r.event, 'passed');
  assert.equal(r.state.status, 'passed');
  assert.equal(r.state.nextDue, M.addDays(D, SETTINGS.reviewGapsDays[0]));
});

test('practice: hole after holeFillAfter tries without passing', () => {
  let r = { state: M.learning() };
  const events = [];
  for (let i = 0; i < SETTINGS.holeFillAfter; i++) { r = M.practice(r.state, i % 2 === 0, D); events.push(r.event); }
  assert.equal(events.at(-1), 'hole');
  assert.equal(events.filter(Boolean).length, 1);
});

test('reviews: growing gaps, mastered after 3 good reviews on different days', () => {
  let s = M.practice({ ...M.learning(), streak: SETTINGS.passStreak - 1 }, true, D).state;
  let day = s.nextDue;
  const gaps = [];
  for (let i = 0; i < SETTINGS.reviewsToMaster; i++) {
    assert.ok(M.isDue(s, day));
    s = M.review(s, 'right', day);
    assert.ok(!M.isDue(s, day), 'only once a day');
    gaps.push(s.nextDue);
    day = s.nextDue;
  }
  assert.equal(s.status, 'mastered');
  assert.equal(s.nextDue, M.addDays(gaps[1], SETTINGS.reviewGapsDays[3]));
});

test('reviews: second chance earns nothing, fail goes back to practice', () => {
  const s = { ...M.learning(), status: 'passed', gap: 1, reviews: 1, nextDue: D };
  const second = M.review(s, 'second', D);
  assert.equal(second.reviews, 1);
  assert.equal(second.gap, 1);
  assert.equal(second.nextDue, M.addDays(D, SETTINGS.reviewGapsDays[1]));
  assert.equal(M.review(s, 'fail', D).status, 'learning');
  assert.equal(M.isDue({ ...s, nextDue: '2026-12-18' }, D), false);
});

test('mergeSkills: the newest change wins', () => {
  const a = { x: { status: 'passed', updatedAt: '2026-12-02' }, y: { status: 'learning', updatedAt: '2026-12-05' } };
  const b = { x: { status: 'mastered', updatedAt: '2026-12-03' }, y: { status: 'passed', updatedAt: '2026-12-01' } };
  const m = M.mergeSkills(a, b);
  assert.equal(m.x.status, 'mastered');
  assert.equal(m.y.status, 'learning');
});

const L = () => {};
const chapters = [
  { id: 'c1', sections: [{ id: 'a', load: L }, { id: 'b', load: L }] },
  { id: 'c2', sections: [{ id: 'c', load: L }] },
  { id: 'c3', sections: [] },
];
const passed = (nextDue = '2027-01-01') => ({ status: 'passed', nextDue });

test('planner: lesson → practice → next lesson → test → locked chapter', () => {
  const base = { chapters, progress: {}, skills: {}, tests: {}, day: D };
  assert.deepEqual(nextStep(base), { kind: 'lesson', section: 'a' });
  assert.deepEqual(nextStep({ ...base, progress: { a: { done: true } } }), { kind: 'practice', skill: 'a' });
  const both = { a: { done: true }, b: { done: true } };
  assert.deepEqual(nextStep({ ...base, progress: { a: { done: true } }, skills: { a: passed() } }), { kind: 'lesson', section: 'b' });
  assert.deepEqual(nextStep({ ...base, progress: both, skills: { a: passed(), b: passed() } }), { kind: 'test', chapter: 'c1' });
  // Chapter 2 stays locked until the c1 test is passed.
  assert.ok(!unlockedChapters(chapters, {}).has('c2'));
  assert.ok(unlockedChapters(chapters, { c1: { passed: true } }).has('c2'));
  assert.deepEqual(nextStep({ ...base, progress: both, skills: { a: passed(), b: passed() }, tests: { c1: { passed: true } } }), { kind: 'lesson', section: 'c' });
  assert.ok(!testReady(chapters[0], { a: passed(), b: passed() }, { c1: { passed: true } }));
});

test('planner: due reviews first, capped per visit', () => {
  const s = { chapters, progress: { a: { done: true }, b: { done: true } }, skills: { a: passed(D), b: passed(D) }, tests: {}, day: D };
  assert.deepEqual(nextStep(s), { kind: 'review', skills: ['a', 'b'] });
  assert.deepEqual(nextStep({ ...s, reviewsThisVisit: SETTINGS.reviewCapPerSession - 1 }), { kind: 'review', skills: ['a'] });
  assert.equal(nextStep({ ...s, reviewsThisVisit: SETTINGS.reviewCapPerSession }).kind, 'test');
});

test('planner: a tab capped at five reviews gets a fresh allowance at local midnight', () => {
  const last = M.today(new Date(2026, 11, 31, 23, 59));
  const next = M.today(new Date(2027, 0, 1, 0, 0));
  const saved = `${last}:5`;
  const sections = Array.from({ length: 6 }, (_, i) => ({ id: String(i), load: L }));
  const skills = Object.fromEntries(sections.map(({ id }) => [id, passed(last)]));
  const step = (day, count) => nextStep({ chapters: [{ id: 'c', sections }], progress: {}, skills, tests: {},
    day, reviewsThisVisit: reviewsForDay(count, day) });
  assert.equal(step(last, saved).kind, 'test');
  assert.equal(step(next, saved).skills.length, 5);
  assert.equal(step(next, `${next}:1`).skills.length, 4);
  assert.equal(step(next, '5').skills.length, 5);
  assert.equal(step(next, null).skills.length, 5);
});

test('cards: pick and exact-spelling type checks', () => {
  const p = prepare({ id: 'x.p', type: 'pick', prompt: '?', options: ['A', 'B', 'C', 'D'], correct: 2 }, 'x');
  assert.equal(p.options.length, 4);
  assert.ok(p.check(2).ok);
  assert.ok(!p.check(0).ok);
  assert.equal(p.answerText, 'C');
  const t = prepare({ id: 'x.t', type: 'type', prompt: '?', answer: 'nucleus' }, 'x');
  assert.ok(t.check('  Nucleus ').ok);
  assert.ok(!t.check('nucleos').ok, 'misspelling is wrong');
  assert.equal(t.check('   ').reason, 'empty');
  const w = prepare({ id: 'x.w', type: 'type', prompt: '?', answer: 'watts', accept: ['watt'] }, 'x');
  assert.ok(w.check('Watt').ok);
});

test('cards: number cards check the generated answer', () => {
  for (let i = 0; i < 200; i++) {
    const n = prepare({ id: 'x.n', type: 'number', gen: 'ohm-amps' }, 'x');
    const num = Number(n.answerText.split(' ')[0].replace(/,/g, ''));
    assert.ok(n.check(String(num)).ok, n.prompt);
    assert.ok(!n.check(String(num + 1)).ok);
  }
});

test('alongside chapter: never blocks, and its lessons come in small doses', () => {
  const chapters = [
    { id: 'c1', sections: [{ id: 'a', load: 1 }] },
    { id: 'prep', alongside: true, sections: [{ id: 'p1', load: 1 }, { id: 'p2', load: 1 }] },
    { id: 'c3', sections: [{ id: 'x', load: 1 }, { id: 'y', load: 1 }, { id: 'z', load: 1 }] },
  ];
  const tests = { c1: { passed: true } };
  assert.ok(unlockedChapters(chapters, tests).has('c3'), 'prep does not lock c3');
  const base = { chapters, skills: {}, tests, day: 100 };
  const done = (...ids) => Object.fromEntries(['a', ...ids].map((id) => [id, { done: true }]));
  const skills = (...ids) => Object.fromEntries(['a', ...ids].map((id) => [id, { status: 'passed', next: 999 }]));
  const step = (...ids) => nextStep({ ...base, progress: done(...ids), skills: skills(...ids) });
  assert.deepEqual(step(), { kind: 'lesson', section: 'p1' });
  assert.deepEqual(step('p1'), { kind: 'lesson', section: 'x' });
  assert.deepEqual(step('p1', 'x'), { kind: 'lesson', section: 'y' });
  assert.deepEqual(step('p1', 'x', 'y'), { kind: 'lesson', section: 'p2' });
  assert.deepEqual(step('p1', 'p2', 'x', 'y'), { kind: 'test', chapter: 'prep' }, 'prep test when its lessons are passed');
  assert.deepEqual(nextStep({ ...base, tests: { ...tests, prep: { passed: true } }, progress: done('p1', 'p2', 'x', 'y'), skills: skills('p1', 'p2', 'x', 'y') }), { kind: 'lesson', section: 'z' });
});

test('optional chapter: never blocks the next one, and Start suggests it last', () => {
  const chapters = [
    { id: 'c1', sections: [{ id: 'a', load: 1 }] },
    { id: 'opt', optional: true, sections: [{ id: 'o1', load: 1 }] },
    { id: 'c3', sections: [{ id: 'x', load: 1 }] },
  ];
  const tests = { c1: { passed: true } };
  const open = unlockedChapters(chapters, tests);
  assert.ok(open.has('opt') && open.has('c3'), 'optional opens and does not lock c3');
  const base = { chapters, skills: { a: { status: 'passed', next: 999 } }, tests, day: 100 };
  assert.deepEqual(nextStep({ ...base, progress: { a: { done: true } } }), { kind: 'lesson', section: 'x' });
  assert.deepEqual(nextStep({ ...base, progress: { a: { done: true }, x: { done: true } }, skills: { ...base.skills, x: { status: 'passed', next: 999 } }, tests: { ...tests, c3: { passed: true } } }), { kind: 'lesson', section: 'o1' });
});
