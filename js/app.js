// The app shell: home screen (Start + chapter list), sign-in, and switching to lessons.
// Addresses: #/ home · #/learn/<section> lesson · #/practice/<section> cards until passed ·
// #/review due reviews · #/test/<chapter> chapter test.

import { VERSION, BUILT } from './version.js';
import { course, allSections, findSection } from '../content/electrician/course.js';
import { configured, onUser, signIn, signOutNow, explain, currentUser } from './cloud.js';
import { onChange as onOutbox, flush } from './outbox.js';
import { canSpeak } from './speech.js';
import * as progress from './progress.js';
import { playSection } from './lesson.js';
import * as store from './store.js';
import * as M from './mastery.js';
import { nextStep, unlockedChapters, testReady, reviewsForDay } from './planner.js';
import { runPractice, runReview, runTest } from './cardplayer.js';
import { renderReference } from './reference.js';

const $ = (sel) => document.querySelector(sel);
const view = $('#view');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// --- Corner: version and saved marker ------------------------------------
const built = new Date(`${BUILT}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
$('#version').textContent = `v${VERSION} · ${built}`;

onOutbox((n) => {
  const m = $('#save-marker');
  m.textContent = n === 0 ? '✓ Saved' : `⏳ Not saved yet (${n})`;
  m.classList.toggle('pending', n > 0);
});

// Tell once if this browser has no voice (the read-aloud buttons are hidden then).
if (!canSpeak() && !localStorage.getItem('ll.noVoiceTold')) {
  localStorage.setItem('ll.noVoiceTold', '1');
  setTimeout(() => alert('This browser has no voice, so read-aloud buttons are hidden here.'), 300);
}

// --- Saved state helpers ---------------------------------------------------
const day = () => M.today();
const visitKey = 'll.reviewsThisVisit';
const reviewsToday = (date) => reviewsForDay(sessionStorage.getItem(visitKey), date);
const plan = (date = day()) => nextStep({
  chapters: course.chapters, progress: progress.getAll(), skills: store.skills(), tests: store.tests(),
  day: date, reviewsThisVisit: reviewsToday(date),
});
const shortDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

// A section's deck: { skill, title, cards }.
async function deck(id) {
  const meta = findSection(id);
  const { section } = await meta.load();
  return { skill: id, title: meta.title, cards: section.cards || [] };
}

// The section just before this one in its chapter (for hole filling).
function prereqOf(id) {
  const meta = findSection(id);
  const list = meta.chapter.sections.filter((s) => s.load);
  const i = list.findIndex((s) => s.id === id);
  if (i <= 0) return null;
  const previous = list[i - 1];
  return { id: previous.id, title: previous.title, done: progress.get(previous.id).done };
}

const needsPractice = (id) => progress.get(id).done && (!store.skills()[id] || store.skills()[id].status === 'learning');

// --- Home ------------------------------------------------------------------
function statusOf(section) {
  if (!section.load) return { text: 'Coming soon', cls: 'soon' };
  const sk = store.skills()[section.id];
  if (sk?.status === 'mastered') return { text: '★ Mastered', cls: 'done' };
  if (sk?.status === 'passed') {
    return M.isDue(sk, day())
      ? { text: '✓ Passed · review due', cls: 'going' }
      : { text: `✓ Passed · review ${shortDate(sk.nextDue)}`, cls: 'done' };
  }
  const p = progress.get(section.id);
  if (p.done) return { text: '✎ Needs practice', cls: 'going' };
  if (p.screen > 0) return { text: 'In progress', cls: 'going' };
  return { text: 'Not started', cls: 'new' };
}

function startLabel(step) {
  if (step.kind === 'review') return `Review ${step.skills.length} section${step.skills.length > 1 ? 's' : ''}`;
  if (step.kind === 'practice') return `Practice: ${findSection(step.skill).title}`;
  if (step.kind === 'test') return `Chapter ${course.chapters.findIndex((c) => c.id === step.chapter) + 1} test`;
  if (step.kind === 'lesson') return `Learn: ${findSection(step.section).title}`;
  return 'All caught up. More chapters are coming.';
}

function startHash(step) {
  if (step.kind === 'review') return '#/review';
  if (step.kind === 'practice') return `#/practice/${step.skill}`;
  if (step.kind === 'test') return `#/test/${step.chapter}`;
  if (step.kind === 'lesson') return `#/learn/${step.section}`;
  return null;
}

function testRow(ch) {
  const ready = ch.sections.filter((s) => s.load);
  if (!ready.length) return '';
  const skills = store.skills();
  const t = store.tests()[ch.id];
  if (t?.passed) return `<li><div class="section-link test-row"><span>Chapter test</span><span class="status done">✓ Passed</span></div></li>`;
  if (testReady(ch, skills, store.tests())) {
    return `<li><a href="#/test/${ch.id}" class="section-link test-row"><span>Chapter test</span><span class="status going">▶ Ready</span></a></li>`;
  }
  const passed = ready.filter((s) => ['passed', 'mastered'].includes(skills[s.id]?.status)).length;
  return `<li><div class="section-link test-row disabled"><span>Chapter test</span><span class="status soon">🔒 ${passed} of ${ready.length} sections passed</span></div></li>`;
}

function backup() {
  const data = {
    app: 'Learn Ladder', version: VERSION, saved: new Date().toISOString(),
    progress: progress.getAll(), skills: store.skills(), tests: store.tests(), log: store.log(), reports: store.reports(),
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `learn-ladder-backup-${day()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

let homeDay;
let midnightTimer;
function refreshHomeDay() {
  if (!document.hidden && homeDay !== day() && !busyHash() && !location.hash.startsWith('#/reference')) renderHome();
}
document.addEventListener('visibilitychange', refreshHomeDay);
window.addEventListener('pageshow', refreshHomeDay);
window.addEventListener('focus', refreshHomeDay);

function renderHome() {
  homeDay = day();
  clearTimeout(midnightTimer);
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  midnightTimer = setTimeout(refreshHomeDay, midnight - Date.now());
  const user = currentUser();
  const step = plan(homeDay);
  const open = unlockedChapters(course.chapters, store.tests());
  const blocker = course.chapters.findIndex((ch) => !open.has(ch.id)) - 1; // index of the chapter whose test unlocks the rest
  const c = store.counts();
  view.innerHTML = `
    <section class="card signin" ${user || !configured ? 'hidden' : ''}>
      <h2>Sign in to save your progress</h2>
      <form id="signin-form">
        <label>Email <input id="email" type="email" autocomplete="username" autocapitalize="off" spellcheck="false" required></label>
        <label>Password <input id="password" type="password" autocomplete="current-password" required></label>
        <button type="submit" class="big">Sign in</button>
        <p id="signin-msg" class="msg" role="status"></p>
      </form>
    </section>

    <button type="button" id="start" class="start" ${step.kind === 'done' ? 'disabled' : ''}>
      <span class="start-word">${step.kind === 'done' ? '✓' : 'Start'}</span>
      <span class="start-what">${esc(startLabel(step))}</span>
    </button>
    <p class="counts">Today: <strong>${c.today}</strong> cards · This week: <strong>${c.week}</strong></p>
    <a href="#/reference" class="ref-link">📖 Resources: terms, formulas, steps</a>

    <h2 class="course-title">${esc(course.title)}</h2>
    ${course.chapters.map((ch, i) => {
      const locked = !open.has(ch.id);
      const hasLessons = ch.sections.some((s) => s.load);
      return `
      <section class="chapter ${hasLessons && !locked ? '' : 'later'}">
        <h3><span class="ch-num">Chapter ${i + 1}</span> ${esc(ch.title)}</h3>
        ${locked && hasLessons ? `<p class="small lock">🔒 Pass the Chapter ${blocker + 1} test to unlock.</p>` : ''}
        ${ch.alongside ? '<p class="small">Runs alongside the next chapters in small doses. It doesn’t lock them.</p>' : ''}
        ${ch.optional ? '<p class="small">Optional. It doesn’t lock the next chapter. Tap a section to start it.</p>' : ''}
        ${ch.sections.length ? `<ul class="sections">${ch.sections.map((s) => {
          const st = statusOf(s);
          return `<li>${s.load && !locked
            ? `<a href="#/learn/${s.id}" class="section-link"><span>${esc(s.title)}</span><span class="status ${st.cls}">${st.text}</span></a>`
            : `<div class="section-link disabled"><span>${esc(s.title)}</span><span class="status soon">${locked ? '🔒' : st.text}</span></div>`}</li>`;
        }).join('')}${locked ? '' : testRow(ch)}</ul>` : '<p class="small">Coming later.</p>'}
      </section>`;
    }).join('')}

    <footer class="home-foot">
      ${user ? '<button type="button" id="signout">Sign out</button>' : ''}
      <button type="button" id="backup">Download backup</button>
      <a href="plumbing.html">Plumbing test page</a>
    </footer>`;

  $('#start').addEventListener('click', () => { const h = startHash(plan()); if (h) location.hash = h; });
  $('#signout')?.addEventListener('click', () => signOutNow());
  $('#backup').addEventListener('click', backup);
  $('#signin-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#signin-msg').textContent = 'Signing in…';
    try {
      await signIn($('#email').value, $('#password').value);
    } catch (err) {
      $('#signin-msg').textContent = explain(err);
    }
  });
  (user || !configured ? $('#start') : $('#email'))?.focus({ preventScroll: true });
}

// --- Lessons and cards -------------------------------------------------------
let current = null; // the running screen: { exit() }

function goHome() {
  current = null;
  if (location.hash === '#/' || location.hash === '') renderHome();
  else location.hash = '#/';
}
const go = (hash) => { current = null; location.hash = hash; };

async function renderLearn(id) {
  const meta = findSection(id);
  if (!meta?.load || !unlockedChapters(course.chapters, store.tests()).has(meta.chapter.id)) { location.hash = '#/'; return; }
  view.innerHTML = '<p class="loading">Loading…</p>';
  const { section } = await meta.load();
  current = playSection(view, meta, section, {
    // A finished lesson goes straight to its practice cards (unless already passed).
    onExit: ({ done } = {}) => (done && needsPractice(id) ? go(`#/practice/${id}`) : goHome()),
  });
}

// What to do when a card run finishes.
function after(result, id) {
  if (result === 'prereq' || result === 'failed') return go(`#/practice/${id}`);
  if (result === 'lesson') return go(`#/learn/${id}`);
  return goHome();
}

async function renderPractice(id) {
  if (!findSection(id)?.load || !progress.get(id).done) { location.hash = '#/'; return; }
  view.innerHTML = '<p class="loading">Loading…</p>';
  const d = await deck(id);
  const handle = { exit: null };
  current = handle;
  handle.exit = runPractice(view, { ...d, prereq: prereqOf(id) }, { onExit: goHome, onDone: after });
}

async function renderReview() {
  const step = plan();
  if (step.kind !== 'review') { location.hash = '#/'; return; }
  view.innerHTML = '<p class="loading">Loading…</p>';
  const items = await Promise.all(step.skills.map(deck));
  current = {};
  current.exit = runReview(view, items, {
    onExit: goHome,
    onDone: () => goHome(),
    onReviewed: (date = day()) => sessionStorage.setItem(visitKey, `${date}:${reviewsToday(date) + 1}`),
  });
}

async function renderTest(chapterId) {
  const i = course.chapters.findIndex((c) => c.id === chapterId);
  const ch = course.chapters[i];
  if (!ch || !testReady(ch, store.skills(), store.tests())) { location.hash = '#/'; return; }
  view.innerHTML = '<p class="loading">Loading…</p>';
  const sections = await Promise.all(ch.sections.filter((s) => s.load).map((s) => deck(s.id)));
  current = {};
  current.exit = runTest(view, {
    chapterId, chapterTitle: ch.title, nextTitle: course.chapters[i + 1] ? `Chapter ${i + 2}: ${course.chapters[i + 1].title}` : null, sections,
  }, { onExit: goHome, onDone: after });
}

// --- Router ----------------------------------------------------------------
const ROUTES = [
  [/^#\/learn\/([\w-]+)/, (m) => renderLearn(m[1])],
  [/^#\/practice\/([\w-]+)/, (m) => renderPractice(m[1])],
  [/^#\/review/, () => renderReview()],
  [/^#\/test\/([\w-]+)/, (m) => renderTest(m[1])],
];
const busyHash = () => ROUTES.some(([re]) => re.test(location.hash));

function route() {
  const hit = ROUTES.find(([re]) => re.test(location.hash));
  // Leaving a running lesson or card screen (browser back, or a link) closes it and goes home.
  if (current) { const c = current; current = null; c.exit?.(); return; }
  if (hit) hit[1](location.hash.match(hit[0]));
  else if (location.hash.startsWith('#/reference')) renderReference(view);
  else renderHome();
}
window.addEventListener('hashchange', route);

onUser(async (user) => {
  if (user) {
    flush();
    try { await Promise.all([progress.pullFromCloud(), store.pullFromCloud()]); } catch { /* offline: local copy is fine */ }
  }
  if (!busyHash() && !location.hash.startsWith('#/reference')) renderHome();
});
route();
