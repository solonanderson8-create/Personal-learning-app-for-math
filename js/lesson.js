// Plays one section, one screen at a time.
// Each screen asks for something first (pick, drag), then explains.
// A wrong pick explains why, then you try again. Lessons teach; flashcards test.

import { visuals } from './visuals/index.js';
import { canSpeak, speak, stopSpeaking } from './speech.js';
import * as progress from './progress.js';
import { generators, checkNumber, UNITS } from './generators/electric.js';
import { checkLab } from './lab.js';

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
      ${screen.passage ? `<blockquote class="passage">${rich(screen.passage)}</blockquote>` : ''}
      <h2 class="prompt">${rich(screen.prompt)}</h2>
      <div class="visual-host"></div>
      <div class="answer-area"></div>
      <div class="feedback" role="status" aria-live="polite"></div>
    `;
    page.querySelector('.exit').addEventListener('click', () => exit(false));
    page.querySelector('.speak').addEventListener('click', () => speak(speakText()));
    speakText = () => `${screen.passage ? `${plain(screen.passage)} ` : ''}${plain(screen.prompt)}`;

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
    else if (screen.type === 'sort') renderSort(screen);
    else if (screen.type === 'number') renderNumber(screen);
    else if (screen.type === 'order') renderOrder(screen);
    else if (screen.type === 'lab') renderLab(screen);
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
    speakText = () => `${screen.passage ? `${plain(screen.passage)} ` : ""}${plain(screen.prompt)} ${order.map((opt, pos) => `Option ${pos + 1}: ${screen.options[opt]}.`).join(' ')}`;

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
    const hit = Object.entries(screen.target).every(([k, v]) => (typeof v === 'number' ? Math.abs(state[k] - v) < 1e-9 : state[k] === v));
    const fb = page.querySelector('.feedback');
    if (hit) {
      page.querySelectorAll('.visual input[type=range]').forEach((s) => { s.disabled = true; });
      picture.lock?.();
      page.querySelector('.check').disabled = true;
      showExplain(screen, 'You did it!');
      return;
    }
    // Say which way to go, without giving the answer away.
    const [key, want] = Object.entries(screen.target)[0];
    const pictureHint = picture.hint?.(screen.target);
    if (pictureHint || typeof want !== 'number') {
      const msg = pictureHint || screen.hint || 'That’s not it. Look again.';
      fb.className = 'feedback bad';
      fb.innerHTML = `<p class="verdict"><span aria-hidden="true">✗</span> Not yet.</p><p>${rich(msg)}</p>`;
      speakText = () => `Not yet. ${plain(msg)}`;
      picture?.focus();
      return;
    }
    const have = Math.round(state[key] * 10) / 10;
    const unit = { amps: 'amps', volts: 'volts', ohms: 'ohms', watts: 'watts' }[key] || '';
    const word = { amps: 'flow', volts: 'push', ohms: 'narrowing', watts: 'power' }[key] || key;
    const msg = `You have ${have} ${unit}. The goal is ${want} ${unit}: you need ${have < want ? 'more' : 'less'} ${word}.`;
    fb.className = 'feedback bad';
    fb.innerHTML = `<p class="verdict"><span aria-hidden="true">✗</span> Not yet.</p><p>${esc(msg)}</p><p class="small">Move the slider and check again.</p>`;
    speakText = () => `Not yet. ${msg} Move the slider and check again.`;
    picture?.focus();
  }

  // Sort: put each item in the right bin. Each pick is checked at once; a wrong pick says why
  // and can be changed. When every item is right, the explanation shows.
  function renderSort(screen) {
    const area = page.querySelector('.answer-area');
    const order = shuffledOrder(screen.items.length);
    area.innerHTML = `<div class="sort-list">${order.map((i) => `
      <div class="sort-item" data-item="${i}">
        <span class="item-name">${esc(screen.items[i].label)}</span>
        <span class="bins">${screen.bins.map((b, bi) => `<button type="button" data-bin="${bi}">${esc(b)}</button>`).join('')}</span>
        <span class="mark"></span>
      </div>`).join('')}</div>`;
    speakText = () => `${plain(screen.prompt)} ${order.map((i) => screen.items[i].label).join(', ')}.`;
    const done = new Set();
    area.querySelectorAll('.sort-item').forEach((row) => {
      const item = screen.items[Number(row.dataset.item)];
      row.querySelectorAll('button').forEach((btn) => btn.addEventListener('click', () => {
        row.querySelector('.why')?.remove();
        if (Number(btn.dataset.bin) === item.bin) {
          row.className = 'sort-item right';
          row.querySelector('.mark').textContent = `✓ ${screen.bins[item.bin]}`;
          row.querySelectorAll('button').forEach((b) => b.remove());
          done.add(row.dataset.item);
          if (done.size === screen.items.length) showExplain(screen, 'All sorted!');
          else area.querySelector('.sort-item:not(.right) button')?.focus({ preventScroll: true });
        } else {
          row.className = 'sort-item wrong';
          row.querySelector('.mark').textContent = '✗ Not this one';
          btn.disabled = true;
          row.insertAdjacentHTML('beforeend', `<p class="why">${rich(item.why || 'Think again.')}</p>`);
          speakText = () => `Not quite. ${plain(item.why || 'Think again.')}`;
        }
      }));
    });
    area.querySelector('.sort-item button')?.focus({ preventScroll: true });
  }

  // Number: a fresh problem from a generator. Type the answer (the unit is optional).
  // Wrong → show the answer and the worked steps, then a brand-new problem to try.
  function renderNumber(screen) {
    const area = page.querySelector('.answer-area');
    const problem = generators[screen.gen]();
    const word = UNITS[problem.unit].word;
    page.querySelector('.prompt').innerHTML = rich(problem.prompt);
    area.innerHTML = `
      <form class="number-row">
        <input type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          aria-label="Your answer in ${word}" placeholder="Answer in ${word}">
        <button type="submit" class="big check">Check</button>
      </form>`;
    speakText = () => plain(problem.prompt);
    const form = area.querySelector('form');
    const input = form.querySelector('input');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input.value.trim()) return;
      const result = checkNumber(input.value, problem.answer, problem.unit);
      if (result.ok) {
        input.disabled = true;
        form.querySelector('button').disabled = true;
        showExplain(screen);
        return;
      }
      if (result.reason === 'unreadable') {
        const fb = page.querySelector('.feedback');
        fb.className = 'feedback bad';
        fb.innerHTML = `<p class="verdict">I couldn’t read that.</p><p>Type just a number, like <strong>12</strong>.</p>`;
        input.focus();
        return;
      }
      input.disabled = true;
      form.querySelector('button').disabled = true;
      const fb = page.querySelector('.feedback');
      const unitNote = result.reason === 'unit' ? `The number is right, but the unit is ${word}. ` : '';
      fb.className = 'feedback bad';
      fb.innerHTML = `
        <p class="verdict"><span aria-hidden="true">✗</span> Not quite.</p>
        <p>${esc(unitNote)}The answer is <strong>${problem.answer.toLocaleString('en-US')} ${esc(word)}</strong>.</p>
        <ol class="steps-list">${problem.steps.map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
        <button type="button" class="big continue">Try a new one</button>`;
      speakText = () => `Not quite. ${unitNote}The answer is ${problem.answer} ${word}. ${problem.steps.join('. ')}.`;
      const again = fb.querySelector('.continue');
      again.addEventListener('click', () => render());
      again.focus({ preventScroll: true });
    });
    input.focus({ preventScroll: true });
  }

  // Order: tap the steps in the right order. A step tapped too early says why (its `why`).
  function renderOrder(screen) {
    const area = page.querySelector('.answer-area');
    const order = shuffledOrder(screen.items.length);
    area.innerHTML = `
      <ol class="order-done"></ol>
      <div class="options">${order.map((i, pos) => `
        <button type="button" class="option" data-item="${i}" data-key="${pos + 1}">
          <span class="key">${pos + 1}</span><span>${esc(screen.items[i].label)}</span>
        </button>`).join('')}</div>`;
    speakText = () => `${plain(screen.prompt)} ${order.map((i, pos) => `Option ${pos + 1}: ${screen.items[i].label}.`).join(' ')}`;
    const doneList = area.querySelector('.order-done');
    let next = 0;
    area.querySelectorAll('.option').forEach((btn) => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.item);
      const fb = page.querySelector('.feedback');
      if (i === next) {
        next += 1;
        btn.remove();
        doneList.insertAdjacentHTML('beforeend', `<li><span aria-hidden="true">✓</span> ${esc(screen.items[i].label)}</li>`);
        fb.className = 'feedback'; fb.innerHTML = '';
        area.querySelectorAll('.option').forEach((b) => b.classList.remove('wrong'));
        if (next === screen.items.length) showExplain(screen, 'All in order!');
        else area.querySelector('.option')?.focus({ preventScroll: true });
      } else {
        btn.classList.add('wrong');
        const why = screen.items[i].why || 'Not yet. What has to happen first?';
        fb.className = 'feedback bad';
        fb.innerHTML = `<p class="verdict"><span aria-hidden="true">✗</span> Not step ${next + 1}.</p><p>${rich(why)}</p>`;
        speakText = () => `Not step ${next + 1}. ${plain(why)}`;
      }
    }));
    area.querySelector('.option')?.focus({ preventScroll: true });
  }

  // Lab: do it with your real meter and type what it shows. The app checks the number
  // against what that thing can really read. You can skip if you don't have the parts yet.
  function renderLab(screen) {
    const area = page.querySelector('.answer-area');
    let item = screen.items.length === 1 ? screen.items[0] : null;
    area.innerHTML = `
      <div class="lab-tag">🔧 Real lab</div>
      <ol class="lab-steps">${screen.steps.map((st) => `<li>${rich(st)}</li>`).join('')}</ol>
      ${screen.items.length > 1 ? `<p class="lab-ask">What did you measure?</p>
        <div class="chips lab-items">${screen.items.map((it, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${esc(it.label)}</button>`).join('')}</div>` : ''}
      <form class="number-row">
        <input type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          aria-label="What your meter says" placeholder="Your meter says…">
        <button type="submit" class="big check">Check</button>
      </form>
      <button type="button" class="link-btn lab-skip">${esc(screen.skip || 'I don’t have the parts yet. Skip for now.')}</button>`;
    speakText = () => `${plain(screen.prompt)} ${screen.steps.map((st, i) => `Step ${i + 1}: ${plain(st)}.`).join(' ')}`;
    const fb = page.querySelector('.feedback');
    const say = (msg) => { fb.className = 'feedback bad'; fb.innerHTML = `<p class="verdict"><span aria-hidden="true">✗</span> Check again.</p><p>${rich(msg)}</p>`; speakText = () => plain(msg); };
    area.querySelectorAll('.lab-items .chip').forEach((b) => b.addEventListener('click', () => {
      item = screen.items[Number(b.dataset.i)];
      area.querySelectorAll('.lab-items .chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      input.focus();
    }));
    const form = area.querySelector('form');
    const input = form.querySelector('input');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!item) { say('First tap what you measured.'); return; }
      const text = input.value.trim().toLowerCase().replace(/,/g, '');
      if (!text) return;
      if (/^o\.?l/.test(text)) { say('**OL** means "over limit": the number is too big for that setting. Is the dial on **mV**? Turn it to **V**.'); return; }
      const m = text.match(/^(-?\d*\.?\d+)/);
      if (!m) { say('Type just the number from the screen, like **9.41**.'); return; }
      const value = Number(m[1]);
      const r = checkLab(item, value);
      if (!r.ok) { say(r.msg); return; }
      input.disabled = true;
      form.querySelector('button').disabled = true;
      area.querySelector('.lab-skip').remove();
      showExplain({ explain: `${r.msg} ${screen.explain}` }, `Real reading: ${value} ${item.unit}`);
    });
    area.querySelector('.lab-skip').addEventListener('click', advance);
    (area.querySelector('.lab-items .chip') || input).focus({ preventScroll: true });
  }

  function renderRecap(screen) {
    const area = page.querySelector('.answer-area');
    area.innerHTML = `
      <table class="recap">
        <thead><tr>${(screen.columns || ['Word', 'Water picture', 'Unit']).map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${screen.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      ${screen.note ? `<p class="note">${rich(screen.note)}</p>` : ''}
      <button type="button" class="big continue finish">Finish section</button>`;
    speakText = () => `${plain(screen.prompt)} ${screen.rows.map((r) => `${r[0]}: ${r.slice(1).join(', ')}.`).join(' ')} ${plain(screen.note || '')}`;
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
