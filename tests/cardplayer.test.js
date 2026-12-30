import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runPractice, runReview, runTest } from '../js/cardplayer.js';
import * as store from '../js/store.js';
import * as M from '../js/mastery.js';
import { SETTINGS } from '../js/settings.js';

const section = {
  skill: 'a', title: 'A',
  cards: ['one', 'two', 'three', 'four'].map((id) => ({ id, type: 'type', prompt: id, answer: 'yes' })),
};
const passed = { ...M.learning(), status: 'passed', nextDue: M.today() };

// Just the typed-card form and navigation buttons. Exercise the real player and local store.
function screen(t, skills = {}) {
  const data = new Map([['ll.skills', JSON.stringify(skills)]]);
  const writes = {};
  globalThis.localStorage = {
    getItem: (key) => data.get(key) ?? null,
    setItem(key, value) {
      data.set(key, value);
      writes[key] = (writes[key] || 0) + 1;
    },
  };
  const elements = new Map();
  function element(selector) {
    if (!elements.has(selector)) elements.set(selector, {
      querySelector: element, focus() {}, scrollIntoView() {},
      addEventListener(type, fn) { this[type] = fn; },
    });
    return elements.get(selector);
  }
  let buttons;
  const page = {
    set innerHTML(html) {
      elements.clear();
      buttons = Array.from(html.matchAll(/data-v="([^"]+)"/g), ([, v]) => ({ ...element(v), dataset: { v } }));
    },
    querySelector: element,
    querySelectorAll: () => buttons,
  };
  globalThis.document = { createElement: () => page, addEventListener() {}, removeEventListener() {} };
  t.after(() => { delete globalThis.document; delete globalThis.localStorage; });
  const done = [], reviewed = [];
  return {
    host: { appendChild() {} }, writes, done, reviewed,
    handlers: { onDone: (...args) => done.push(args), onReviewed: (day) => reviewed.push(day), onExit() {} },
    submit(value) {
      element('input').value = value;
      element('form').submit({ preventDefault() {} });
    },
    async next(choice) {
      if (choice) buttons.find((b) => b.dataset.v === choice).click();
      else element('.continue').click();
      await new Promise((resolve) => setImmediate(resolve));
    },
  };
}

test('stopping on an unanswered or empty card never grades it', (t) => {
  const ui = screen(t);
  const stop = runPractice(ui.host, section, ui.handlers);
  ui.submit(' ');
  stop();
  assert.deepEqual(store.log(), []);
  assert.deepEqual(store.skills(), {});
});

test('practice saves once per answer, including a pass followed by exit on feedback', async (t) => {
  const ui = screen(t);
  const stop = runPractice(ui.host, section, ui.handlers);
  for (let i = 1; i <= SETTINGS.passStreak; i++) {
    ui.submit('yes');
    ui.submit('yes'); // duplicate submit on the same form
    assert.equal(ui.writes['ll.skills'], i);
    if (i < SETTINGS.passStreak) await ui.next();
  }
  stop();
  assert.equal(store.skills().a.status, 'passed');
  assert.equal(store.log().length, SETTINGS.passStreak);
  assert.deepEqual(ui.done, []);
});

test('exiting after one review miss logs it without consuming a review', (t) => {
  const ui = screen(t, { a: passed });
  const stop = runReview(ui.host, [section], ui.handlers);
  ui.submit('no');
  stop();
  assert.equal(store.log().length, 1);
  assert.equal(store.skills().a.pendingReviewCard, store.log()[0].card);
  assert.deepEqual(ui.reviewed, []);
});

for (const answer of ['yes', 'no']) {
  test(`a resumed review grades "${answer}" as the second chance`, (t) => {
    const ui = screen(t, { a: passed });
    const stop = runReview(ui.host, [section], ui.handlers);
    ui.submit('no');
    stop();
    const stopAgain = runReview(ui.host, [section], ui.handlers);
    ui.submit(answer);
    stopAgain();
    const [first, second] = store.log();
    assert.notEqual(second.card, first.card);
    assert.equal(store.skills().a.pendingReviewCard, null);
    assert.equal(store.skills().a.status, answer === 'yes' ? 'passed' : 'learning');
    assert.equal(store.skills().a.reviews, 0);
    assert.equal(ui.reviewed.length, 1);
  });
}

for (const status of ['mastered', 'passed']) {
  test(`declining or accepting extra practice preserves a ${status} prerequisite`, async (t) => {
    const earned = { ...passed, status, reviews: status === 'mastered' ? 3 : 1, updatedAt: '2026-12-20' };
    const ui = screen(t, { a: { ...M.learning(), tries: SETTINGS.holeFillAfter - 1 }, b: earned });
    const prereq = { id: 'b', title: 'B', done: true };
    runPractice(ui.host, { ...section, prereq }, ui.handlers);
    ui.submit('no');
    await ui.next();
    assert.deepEqual(store.skills().b, earned);
    await ui.next('stay');
    assert.deepEqual(ui.done, []);
    assert.deepEqual(store.skills().b, earned);
    for (let i = 0; i < SETTINGS.holeFillAfter; i++) {
      ui.submit('no');
      await ui.next();
    }
    await ui.next('prereq');
    assert.deepEqual(ui.done, [['prereq', 'b']]);
    assert.deepEqual(store.skills().b, earned);
    const before = ui.writes['ll.skills'];
    runPractice(ui.host, { ...section, skill: 'b' }, ui.handlers);
    for (const answer of ['no', ...Array(SETTINGS.passStreak).fill('yes')]) {
      ui.submit(answer);
      await ui.next();
    }
    await ui.next('next');
    assert.deepEqual(ui.done.at(-1), ['practised']);
    assert.equal(store.log().at(-1).skill, 'b');
    assert.deepEqual(store.skills().b, earned);
    assert.equal(ui.writes['ll.skills'], before);
  });
}

test('an unfinished prerequisite opens its lesson without creating practice progress', async (t) => {
  const ui = screen(t, { a: { ...M.learning(), tries: SETTINGS.holeFillAfter - 1 } });
  const prereq = { id: 'b', title: 'B', done: false };
  runPractice(ui.host, { ...section, prereq }, ui.handlers);
  ui.submit('no');
  await ui.next();
  await ui.next('prereq');
  assert.deepEqual(ui.done, [['lesson', 'b']]);
  assert.equal(store.skills().b, undefined);
});

for (const outcome of ['right', 'second', 'fail']) {
  test(`review: ${outcome} is saved once before Continue`, async (t) => {
    const ui = screen(t, { a: passed });
    const stop = runReview(ui.host, [section], ui.handlers);
    if (outcome !== 'right') {
      ui.submit('no');
      await ui.next();
      assert.equal(ui.reviewed.length, 0);
    }
    ui.submit(outcome === 'fail' ? 'no' : 'yes');
    const { updatedAt, ...state } = store.skills().a;
    const day = store.log().at(-1).day;
    assert.deepEqual(state, M.review(passed, outcome, day));
    assert.deepEqual(ui.reviewed, [day]);
    if (outcome === 'right') {
      await ui.next();
      await ui.next('next');
      assert.deepEqual(ui.done, [['done']]);
    } else stop();
    assert.equal(ui.writes['ll.skills'], outcome === 'right' ? 1 : 2);
    assert.equal(ui.reviewed.length, 1);
  });
}

for (const outcome of ['right', 'second', 'fail']) {
  test(`chapter test: save ${outcome} on the final answer, not on Continue`, async (t) => {
    const ui = screen(t, { a: passed });
    const stop = runTest(ui.host, { chapterId: 'c', chapterTitle: 'C', sections: [section] }, ui.handlers);
    await ui.next('go');
    for (let i = 1; i < SETTINGS.testCardsPerSection; i++) {
      ui.submit('yes');
      await ui.next();
    }
    if (outcome !== 'right') {
      ui.submit('no');
      await ui.next();
    }
    assert.deepEqual(store.tests(), {});
    assert.deepEqual(store.skills().a, passed);
    ui.submit(outcome === 'fail' ? 'no' : 'yes');
    assert.equal(store.tests().c.passed, outcome !== 'fail');
    assert.equal(store.skills().a.status, outcome === 'fail' ? 'learning' : 'passed');
    if (outcome === 'fail') assert.equal(store.tests().c.weak, 'a');
    if (outcome === 'second') {
      await ui.next();
      await ui.next('next');
      assert.deepEqual(ui.done, [['passed']]);
    } else stop();
    assert.equal(ui.writes['ll.tests'], 1);
  });
}
