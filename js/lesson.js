// Plays one section, one screen at a time.
// Each screen asks for something first (pick, drag), then explains.
// A wrong pick explains why, then you try again. Lessons teach; flashcards test.

import { visuals } from './visuals/index.js';
import { canSpeak, speak, stopSpeaking } from './speech.js';
import * as progress from './progress.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Lesson text may use **bold**. Everything else is plain text.
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const plain = (s) => String(s).replace(/\*\*/g, '');

function shuffledOrder(n) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function playSection(host, meta, section, { onExit }) {
  const saved = progress.get(meta.id);
  let index = saved.done ? 0 : Math.min(saved.screen, section.screens.length - 1);
  let picture = null; // the live visual on this screen, if any
  let speakText = () => '';

  host.innerHTML = '';
  const page = document.createElement('div');
  page.className = 'lesson';
  host.appendChild(page);

  function onKey(e) {
    if (e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
    const next = page.querySelector('.continue');
    if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
      const button = next || page.querySelector('.check:not(:disabled)');
      if (button) { e.preventDefault(); button.click(); return; }
    }
    const n = Number(e.key);
    if (n >= 1 && n <= 9) page.querySelector(`.option[data-key="${n}"]:not(:disabled)`)?.click();
  }
  document.addEventListener('keydown', onKey);

  function exit(done) {
    document.removeEventListener('keydown', onKey);
    picture?.destroy();
    stopSpeaking();
    onExit({ done });
  }

  function render() {
    picture?.destroy();
    picture = null;
    stopSpeaking();
    const screen = section.screens[index];
    const total = section.screens.length;

    page.innerHTML = `
      <div class="lesson-bar">
        <button type="button" class="icon-btn exit" aria-label="Stop and go home">✕</button>
        <div class="steps" aria-label="Screen ${index + 1} of ${total}">
          ${section.screens.map((_, i) => `<span class="${i < index ? 'past' : i === index ? 'now' : ''}"></span>`).join('')}
        </div>
        <button type="button" class="icon-btn speak" aria-label="Read aloud" ${canSpeak() ? '' : 'hidden'}>🔊</button>
      </div>
      <h2 class="prompt">${rich(screen.prompt)}</h2>
      <div class="visual-host"></div>
      <div class="answer-area"></div>
      <div class="feedback" role="status" aria-live="polite"></div>
    `;
    page.querySelector('.exit').addEventListener('click', () => exit(false));
    page.querySelector('.speak').addEventListener('click', () => speak(speakText()));
    speakText = () => plain(screen.prompt);

    if (screen.visual) {
      const v = visuals[screen.visual.kind];
      // Moving a slider clears an old "not yet" message, so it can't be mistaken for the new answer.
      picture = v.mount(page.querySelector('.visual-host'), screen.visual, () => {
        const fb = page.querySelector('.feedback');
        if (fb.classList.contains('bad')) { fb.className = 'feedback'; fb.innerHTML = ''; }
      });
    }

    if (screen.type === 'choice') renderChoice(screen);
    else if (screen.type === 'goal') renderGoal(screen);
    else if (screen.type === 'recap') renderRecap(screen);
    window.scrollTo({ top: 0 });
  }

  function showExplain(screen, extra = '') {
    const fb = page.querySelector('.feedback');
    fb.className = 'feedback good';
    fb.innerHTML = `
      <p class="verdict"><span aria-hidden="true">✓</span> ${extra || 'Right!'}</p>
      <p>${rich(screen.explain)}</p>
      <button type="button" class="big continue">Continue</button>`;
    speakText = () => `${plain(extra || 'Right!')} ${plain(screen.explain)}`;
    const next = fb.querySelector('.continue');
    next.addEventListener('click', advance);
    next.focus({ preventScroll: true });
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderChoice(screen) {
    const area = page.querySelector('.answer-area');
    const order = shuffledOrder(screen.options.length);
    area.innerHTML = `<div class="options">${order.map((opt, pos) => `
      <button type="button" class="option" data-opt="${opt}" data-key="${pos + 1}">
        <span class="key">${pos + 1}</span><span>${esc(screen.options[opt])}</span>
      </button>`).join('')}</div>`;
    speakText = () => `${plain(screen.prompt)} ${order.map((opt, pos) => `Option ${pos + 1}: ${screen.options[opt]}.`).join(' ')}`;

    area.querySelectorAll('.option').forEach((btn) => btn.addEventListener('click', () => {
      const opt = Number(btn.dataset.opt);
      const fb = page.querySelector('.feedback');
      if (opt === screen.correct) {
        area.querySelectorAll('.option').forEach((b) => { b.disabled = true; });
        btn.classList.add('right');
        btn.insertAdjacentHTML('beforeend', '<span class="mark">✓ Right</span>');
        if (screen.after && picture) picture.set(screen.after);
        showExplain(screen);
      } else {
        btn.disabled = true;
        btn.classList.add('wrong');
        btn.insertAdjacentHTML('beforeend', '<span class="mark">✗ Not this one</span>');
        const why = screen.why?.[opt] || 'Not quite. Have another look.';
        fb.className = 'feedback bad';
        fb.innerHTML = `<p class="verdict"><span aria-hidden="true">✗</span> Not quite.</p><p>${rich(why)}</p><p class="small">Try again.</p>`;
        speakText = () => `Not quite. ${plain(why)} Try again.`;
        area.querySelector('.option:not(:disabled)')?.focus({ preventScroll: true });
      }
    }));
    area.querySelector('.option')?.focus({ preventScroll: true });
  }

  // Slider screens: you set the slider, then press Check. Nothing finishes by itself.
  function renderGoal(screen) {
    const area = page.querySelector('.answer-area');
    area.innerHTML = '<button type="button" class="big check">Check my answer</button>';
    area.querySelector('.check').addEventListener('click', () => checkGoal(screen));
    picture?.focus();
  }

  function checkGoal(screen) {
    const state = picture.get();
    picture.reveal?.(); // a hidden number is shown once you commit to an answer
    const hit = Object.entries(screen.target).every(([k, v]) => Math.abs(state[k] - v) < 1e-9);
    const fb = page.querySelector('.feedback');
    if (hit) {
      page.querySelectorAll('.visual input[type=range]').forEach((s) => { s.disabled = true; });
      page.querySelector('.check').disabled = true;
      showExplain(screen, 'You did it!');
      return;
    }
    // Say which way to go, without giving the answer away.
    const [key, want] = Object.entries(screen.target)[0];
    const have = Math.round(state[key] * 10) / 10;
    const unit = { amps: 'amps', volts: 'volts', ohms: 'ohms' }[key] || '';
    const word = { amps: 'flow', volts: 'push', ohms: 'narrowing' }[key] || key;
    const msg = `You have ${have} ${unit}. The goal is ${want} ${unit}: you need ${have < want ? 'more' : 'less'} ${word}.`;
    fb.className = 'feedback bad';
    fb.innerHTML = `<p class="verdict"><span aria-hidden="true">✗</span> Not yet.</p><p>${esc(msg)}</p><p class="small">Move the slider and check again.</p>`;
    speakText = () => `Not yet. ${msg} Move the slider and check again.`;
    picture?.focus();
  }

  function renderRecap(screen) {
    const area = page.querySelector('.answer-area');
    area.innerHTML = `
      <table class="recap">
        <thead><tr><th>Word</th><th>Water picture</th><th>Unit</th></tr></thead>
        <tbody>${screen.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      ${screen.note ? `<p class="note">${rich(screen.note)}</p>` : ''}
      <button type="button" class="big continue finish">Finish section</button>`;
    speakText = () => `${plain(screen.prompt)} ${screen.rows.map((r) => `${r[0]}: ${r[1]}, measured in ${r[2].replace(/\s*\(.*\)/, '')}.`).join(' ')} ${plain(screen.note || '')}`;
    const finish = area.querySelector('.finish');
    finish.addEventListener('click', () => {
      progress.save(meta.id, { screen: section.screens.length, done: true });
      exit(true);
    });
    finish.focus({ preventScroll: true });
  }

  function advance() {
    index += 1;
    const saved = progress.get(meta.id);
    if (!saved.done && index > saved.screen) progress.save(meta.id, { screen: index });
    render();
  }

  render();
  return { exit: () => exit(false) };
}
