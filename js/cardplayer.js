// Runs flashcards in three modes:
//   practice — one section until 3 in a row are right (→ passed)
//   review   — one card per due section; a miss gets a second card; two misses → back to practice
//   test     — the chapter test: mixed cards, no hints; a miss gets one second-chance card
// Every answer is logged (store.record) and the mastery state is saved (store.saveSkill).

import { prepare, pickCard, shuffled } from './cards.js';
import * as M from './mastery.js';
import * as store from './store.js';
import { SETTINGS } from './settings.js';
import { canSpeak, speak, stopSpeaking } from './speech.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const plain = (s) => String(s).replace(/\*\*/g, '');

class Stopped extends Error {}

function makeScreen(host, onExit) {
  host.innerHTML = '';
  const page = document.createElement('div');
  page.className = 'lesson cards';
  host.appendChild(page);
  let stopped = false;
  let speakText = () => '';
  let wake = null; // resolves the card that is waiting, when ✕ is pressed

  function onKey(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const next = page.querySelector('.continue');
    if (e.key === 'Enter' && next && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); next.click(); return; }
    const n = Number(e.key);
    if (n >= 1 && n <= 9) page.querySelector(`.option[data-key="${n}"]:not(:disabled)`)?.click();
  }
  document.addEventListener('keydown', onKey);

  // close(): finished normally. stop(): the owner pressed ✕ (also tells the app to go home).
  function close() {
    if (stopped) return false;
    stopped = true;
    document.removeEventListener('keydown', onKey);
    stopSpeaking();
    return true;
  }
  function stop() {
    if (!close()) return;
    wake?.();
    onExit();
  }

  // Grade on submit. Continue only releases the already-saved result to the next screen.
  function ask(q, { mode, label, step, total }, grade) {
    return new Promise((resolve, reject) => {
      if (stopped) { reject(new Stopped()); return; }
      wake = () => reject(new Stopped());
      stopSpeaking();
      const started = performance.now();
      page.innerHTML = `
        <div class="lesson-bar">
          <button type="button" class="icon-btn exit" aria-label="Stop and go home">✕</button>
          <div class="card-label">${esc(label)}${total ? ` <span class="small">· ${step} of ${total}</span>` : ''}</div>
          <button type="button" class="icon-btn speak" aria-label="Read aloud" ${canSpeak() ? '' : 'hidden'}>🔊</button>
        </div>
        <h2 class="prompt">${rich(q.prompt)}</h2>
        <div class="answer-area"></div>
        <div class="feedback" role="status" aria-live="polite"></div>
        <div class="card-foot"><button type="button" class="link-btn report">⚑ This looks wrong</button></div>`;
      page.querySelector('.exit').addEventListener('click', stop);
      page.querySelector('.speak').addEventListener('click', () => speak(speakText()));
      page.querySelector('.report').addEventListener('click', () => openReport(q));
      speakText = () => plain(q.prompt) + (q.options ? ` ${q.options.map((o, i) => `Option ${i + 1}: ${o.text}.`).join(' ')}` : '');

      const area = page.querySelector('.answer-area');
      let answered = false;
      const finish = (input, result) => {
        if (answered || stopped) return;
        answered = true;
        const right = !!result.ok;
        const ms = Math.round(performance.now() - started);
        const attempt = store.record({ skill: q.skill, card: q.id, mode, prompt: plain(q.prompt), answer: String(input), right, ms });
        const outcome = grade(attempt);
        showResult(q, mode, right, result, () => resolve(outcome));
      };

      if (q.kind === 'pick') {
        area.innerHTML = `<div class="options">${q.options.map((o, i) => `
          <button type="button" class="option" data-index="${o.index}" data-key="${i + 1}">
            <span class="key">${i + 1}</span><span>${esc(o.text)}</span>
          </button>`).join('')}</div>`;
        area.querySelectorAll('.option').forEach((btn) => btn.addEventListener('click', () => {
          const result = q.check(btn.dataset.index);
          area.querySelectorAll('.option').forEach((b) => { b.disabled = true; });
          btn.classList.add(result.ok ? 'right' : 'wrong');
          btn.insertAdjacentHTML('beforeend', `<span class="mark">${result.ok ? '✓ Right' : '✗ Wrong'}</span>`);
          if (!result.ok) {
            const good = [...area.querySelectorAll('.option')].find((b) => q.check(b.dataset.index).ok);
            good?.classList.add('right');
            good?.insertAdjacentHTML('beforeend', '<span class="mark">✓ Answer</span>');
          }
          finish(q.options.find((o) => String(o.index) === btn.dataset.index).text, result);
        }));
        area.querySelector('.option')?.focus({ preventScroll: true });
      } else {
        const hint = q.kind === 'number' ? `Answer in ${q.unitWord}` : 'Type the word';
        area.innerHTML = `
          <form class="number-row">
            <input type="text" ${q.kind === 'number' ? 'inputmode="decimal"' : ''} autocomplete="off" autocapitalize="off"
              autocorrect="off" spellcheck="false" aria-label="${esc(hint)}" placeholder="${esc(hint)}">
            <button type="submit" class="big check">Check</button>
          </form>`;
        const form = area.querySelector('form');
        const input = form.querySelector('input');
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const result = q.check(input.value);
          if (result.reason === 'empty' || result.reason === 'unreadable') {
            const fb = page.querySelector('.feedback');
            fb.className = 'feedback';
            fb.innerHTML = `<p class="small">${q.kind === 'number' ? 'Type just a number, like 12.' : 'Type your answer first.'}</p>`;
            input.focus();
            return;
          }
          input.disabled = true;
          form.querySelector('button').disabled = true;
          finish(input.value, result);
        });
        input.focus({ preventScroll: true });
      }
    });
  }

  function showResult(q, mode, right, result, done) {
    const fb = page.querySelector('.feedback');
    const showWhy = mode !== 'test';
    let body = '';
    if (right) {
      body = `<p class="verdict"><span aria-hidden="true">✓</span> Right!</p>${showWhy && q.explain ? `<p>${rich(q.explain)}</p>` : ''}`;
    } else {
      const unitNote = result.reason === 'unit' ? '<p>The number is right, but the unit is wrong.</p>' : '';
      body = `<p class="verdict"><span aria-hidden="true">✗</span> Not quite.</p>${unitNote}
        <p>The answer: <strong>${esc(q.answerText)}</strong></p>
        ${q.steps ? `<ol class="steps-list">${q.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
        ${showWhy && q.explain ? `<p>${rich(q.explain)}</p>` : ''}`;
    }
    fb.className = `feedback ${right ? 'good' : 'bad'}`;
    fb.innerHTML = `${body}<button type="button" class="big continue">Continue</button>`;
    speakText = () => plain(fb.innerText.replace(/Continue$/, ''));
    const next = fb.querySelector('.continue');
    next.addEventListener('click', () => { wake = null; done(); });
    next.focus({ preventScroll: true });
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function openReport(q) {
    const foot = page.querySelector('.card-foot');
    foot.innerHTML = `
      <form class="report-form">
        <label>What looks wrong? (optional)<textarea rows="2"></textarea></label>
        <button type="submit">Save for Claude</button>
      </form>`;
    const form = foot.querySelector('form');
    form.querySelector('textarea').focus();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      store.report({ skill: q.skill, card: q.id, prompt: plain(q.prompt), options: q.options?.map((o) => o.text) || null,
        answer: q.answerText, note: form.querySelector('textarea').value.trim() });
      foot.innerHTML = '<p class="small">✓ Saved. Tell Claude next session, or send the backup file.</p>';
    });
  }

  // A plain message screen with buttons. Resolves the chosen button's value.
  function message({ title, lines = [], buttons }) {
    return new Promise((resolve, reject) => {
      if (stopped) { reject(new Stopped()); return; }
      wake = () => reject(new Stopped());
      page.innerHTML = `
        <div class="message">
          <h2>${rich(title)}</h2>
          ${lines.map((l) => `<p>${rich(l)}</p>`).join('')}
          <div class="message-buttons">${buttons.map((b, i) => `<button type="button" class="${i === 0 ? 'big continue' : ''}" data-v="${esc(b.value)}">${esc(b.label)}</button>`).join('')}</div>
        </div>`;
      page.querySelectorAll('.message-buttons button').forEach((b) => b.addEventListener('click', () => { wake = null; resolve(b.dataset.v); }));
      page.querySelector('.message-buttons button')?.focus({ preventScroll: true });
    });
  }

  return { ask, message, stop, close };
}

// Starts a card run. Returns stop(), which the app calls if the owner navigates away.
function launch(host, onExit, body) {
  const ui = makeScreen(host, onExit);
  body(ui).catch((e) => { if (!(e instanceof Stopped)) throw e; });
  return ui.stop;
}

// --- Practice: one section until passed ---------------------------------------
export function runPractice(host, { skill, title, cards, prereq }, { onExit, onDone }) {
  return launch(host, onExit, async (ui) => {
    const recent = [];
    // For a passed section, keep the drill streak in this run, not in mastery.
    let extra = null;
    function practiceState() {
      const saved = store.skills()[skill] || M.learning();
      if (saved.status !== 'learning') extra ??= M.learning();
      return extra || saved;
    }
    for (;;) {
      const state = practiceState();
      const card = pickCard(cards, recent);
      recent.unshift(card.id); recent.length = Math.min(recent.length, 2);
      const label = `${extra ? 'Extra practice' : 'Practice'}: ${title} — ${state.streak} of ${SETTINGS.passStreak} in a row`;
      const event = await ui.ask(prepare(card, skill), { mode: 'practice', label }, ({ right, day }) => {
        const result = M.practice(practiceState(), right, day);
        if (extra) extra = result.state;
        else store.saveSkill(skill, result.state);
        return result.event;
      });
      if (event === 'passed') {
        await ui.message({
          title: extra ? `✓ Extra practice complete: ${title}` : `✓ Passed: ${title}`,
          lines: extra ? ['Your progress and review date are unchanged.']
            : [`${SETTINGS.passStreak} right in a row. Its first review is due in ${SETTINGS.reviewGapsDays[0]} day.`],
          buttons: [{ label: 'Continue', value: 'next' }],
        });
        ui.close(); onDone?.(extra ? 'practised' : 'passed'); return;
      }
      if (event === 'hole') {
        if (prereq) {
          const v = await ui.message({
            title: 'This one is tough right now.',
            lines: [`It builds on **${prereq.title}**. Let’s strengthen that first, then come back.`],
            buttons: [{ label: `${prereq.done ? 'Practise' : 'Learn'} ${prereq.title}`, value: 'prereq' }, { label: 'Keep going here', value: 'stay' }],
          });
          if (v === 'prereq') { ui.close(); onDone?.(prereq.done ? 'prereq' : 'lesson', prereq.id); return; }
        } else {
          const v = await ui.message({
            title: 'This one is tough right now.',
            lines: ['Re-reading the lesson often helps.'],
            buttons: [{ label: 'Re-read the lesson', value: 'lesson' }, { label: 'Keep practising', value: 'stay' }],
          });
          if (v === 'lesson') { ui.close(); onDone?.('lesson', skill); return; }
        }
      }
    }
  });
}

// A missing first card means we already logged a review miss before leaving.
async function askRound(ui, first, { skill, cards }, options, avoid, grade, onMiss) {
  const retry = options.mode === 'review' || SETTINGS.testSecondChance;
  const right = first && await ui.ask(prepare(first, skill), options, (attempt) => {
    if (attempt.right || !retry) grade(attempt.right ? 'right' : 'fail', attempt.day);
    else onMiss?.(first.id);
    return attempt.right;
  });
  if (!right && retry) {
    const second = pickCard(cards, avoid);
    await ui.ask(prepare(second, skill), { ...options, label: `${options.label} — second chance` },
      (attempt) => grade(attempt.right ? 'second' : 'fail', attempt.day));
  }
}

// --- Review: one card per due section, second chance on a miss -------------------
export function runReview(host, items, { onExit, onDone, onReviewed }) {
  return launch(host, onExit, async (ui) => {
    const results = [];
    for (let i = 0; i < items.length; i++) {
      const { skill, title, cards } = items[i];
      const pending = store.skills()[skill].pendingReviewCard;
      const first = pending ? null : pickCard(cards);
      const label = `Review: ${title}`;
      const options = { mode: 'review', label, step: i + 1, total: items.length };
      await askRound(ui, first, items[i], options, [pending || first.id], (outcome, day) => {
        store.saveSkill(skill, M.review(store.skills()[skill], outcome, day));
        onReviewed?.(day);
        results.push({ title, outcome });
      }, (id) => store.saveSkill(skill, { ...store.skills()[skill], pendingReviewCard: id }));
    }
    const back = results.filter((r) => r.outcome === 'fail').map((r) => r.title);
    await ui.message({
      title: '✓ Reviews done',
      lines: [
        `${results.filter((r) => r.outcome !== 'fail').length} of ${results.length} held up.`,
        ...(back.length ? [`Back to practice: **${back.join(', ')}**. That comes next.`] : []),
      ],
      buttons: [{ label: 'Continue', value: 'next' }],
    });
    ui.close(); onDone?.('done');
  });
}

// --- Chapter test --------------------------------------------------------------
export function runTest(host, { chapterId, chapterTitle, nextTitle, sections }, { onExit, onDone }) {
  return launch(host, onExit, async (ui) => {
    // Pick distinct cards from each section, then mix them all up.
    const plan = shuffled(sections.flatMap((s) => shuffled(s.cards).slice(0, SETTINGS.testCardsPerSection).map((card) => ({ card, s }))));
    const allowedFails = Math.floor(plan.length * (1 - SETTINGS.testPassShare));
    let fails = 0;
    await ui.message({
      title: `Chapter test: ${chapterTitle}`,
      lines: [`${plan.length} questions from every section. No hints.`, 'Miss one, and you get one more on the same idea. Miss that too, and the test stops.'],
      buttons: [{ label: 'Begin', value: 'go' }],
    });
    for (let i = 0; i < plan.length; i++) {
      const { card, s } = plan[i];
      const options = { mode: 'test', label: 'Chapter test', step: i + 1, total: plan.length };
      const used = plan.filter((p) => p.s.skill === s.skill).map((p) => p.card.id);
      await askRound(ui, card, s, options, used, (outcome, day) => {
        if (outcome === 'fail') {
          fails += 1;
          store.saveSkill(s.skill, M.failedTest());
        }
        if (fails > allowedFails) store.saveTest(chapterId, { passed: false, day, weak: s.skill });
        else if (i === plan.length - 1) store.saveTest(chapterId, { passed: true, day });
      });
      if (fails > allowedFails) {
        await ui.message({
          title: 'Test stopped.',
          lines: [`**${s.title}** needs more practice. Pass it again, then retake the test.`, 'Nothing is lost: everything else you passed stays passed.'],
          buttons: [{ label: 'Practise it now', value: 'practice' }],
        });
        ui.close(); onDone?.('failed', s.skill); return;
      }
    }
    await ui.message({
      title: `✓ Chapter test passed: ${chapterTitle}`,
      lines: [nextTitle ? `**${nextTitle}** is now unlocked.` : 'Every chapter so far is unlocked.', 'Your sections keep coming back for reviews, so it all stays fresh.'],
      buttons: [{ label: 'Continue', value: 'next' }],
    });
    ui.close(); onDone?.('passed');
  });
}
