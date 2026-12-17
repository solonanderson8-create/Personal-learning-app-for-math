// The app shell: home screen (Start + chapter list), sign-in, and switching to lessons.
// Addresses: #/ = home, #/learn/<sectionId> = play that section.

import { VERSION, BUILT } from './version.js';
import { course, allSections, findSection } from '../content/electrician/course.js';
import { configured, onUser, signIn, signOutNow, explain, currentUser } from './cloud.js';
import { onChange as onOutbox, flush } from './outbox.js';
import { canSpeak } from './speech.js';
import * as progress from './progress.js';
import { playSection } from './lesson.js';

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

// --- Home ------------------------------------------------------------------
function statusOf(section) {
  if (!section.load) return { text: 'Coming soon', cls: 'soon' };
  const p = progress.get(section.id);
  if (p.done) return { text: '✓ Done', cls: 'done' };
  if (p.screen > 0) return { text: `In progress`, cls: 'going' };
  return { text: 'Not started', cls: 'new' };
}

// What Start opens: the first ready section you haven't finished (or the first one, to redo).
function nextSection() {
  const ready = allSections().filter((s) => s.load);
  return ready.find((s) => !progress.get(s.id).done) || ready[0];
}

function renderHome() {
  const user = currentUser();
  const next = nextSection();
  const allDone = next && progress.get(next.id).done;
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

    <button type="button" id="start" class="start">
      <span class="start-word">Start</span>
      <span class="start-what">${allDone ? 'Everything ready is done. Redo: ' : ''}${esc(next.title)}</span>
    </button>

    <h2 class="course-title">${esc(course.title)}</h2>
    ${course.chapters.map((ch, i) => `
      <section class="chapter ${ch.sections.some((s) => s.load) ? '' : 'later'}">
        <h3><span class="ch-num">Chapter ${i + 1}</span> ${esc(ch.title)}</h3>
        ${ch.sections.length ? `<ul class="sections">${ch.sections.map((s) => {
          const st = statusOf(s);
          return `<li>${s.load
            ? `<a href="#/learn/${s.id}" class="section-link"><span>${esc(s.title)}</span><span class="status ${st.cls}">${st.text}</span></a>`
            : `<div class="section-link disabled"><span>${esc(s.title)}</span><span class="status soon">${st.text}</span></div>`}</li>`;
        }).join('')}</ul>` : '<p class="small">Coming later.</p>'}
      </section>`).join('')}

    <footer class="home-foot">
      ${user ? '<button type="button" id="signout">Sign out</button>' : ''}
      <a href="plumbing.html">Plumbing test page</a>
    </footer>`;

  $('#start').addEventListener('click', () => { location.hash = `#/learn/${next.id}`; });
  $('#signout')?.addEventListener('click', () => signOutNow());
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

// --- Lessons ---------------------------------------------------------------
let current = null;

async function renderLearn(id) {
  const meta = findSection(id);
  if (!meta?.load) { location.hash = '#/'; return; }
  view.innerHTML = '<p class="loading">Loading…</p>';
  const { section } = await meta.load();
  current = playSection(view, meta, section, {
    onExit: () => {
      current = null;
      if (location.hash === '#/' || location.hash === '') renderHome();
      else location.hash = '#/';
    },
  });
}

// --- Router ----------------------------------------------------------------
function route() {
  const m = location.hash.match(/^#\/learn\/([\w-]+)/);
  if (current && !m) { const c = current; current = null; c.exit(); return; }
  if (m) renderLearn(m[1]);
  else renderHome();
}
window.addEventListener('hashchange', route);

onUser(async (user) => {
  if (user) {
    flush();
    try { await progress.pullFromCloud(); } catch { /* offline: local copy is fine */ }
  }
  if (!location.hash.startsWith('#/learn/')) renderHome();
});
route();
