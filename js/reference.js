// The resource page: terms, formulas and step lists from every section whose lesson is finished.
// It grows as you learn. Each section links back to its lesson. Search filters as you type.
// Entries live in each section file's `reference` { terms, formulas, steps }.

import { course } from '../content/electrician/course.js';
import * as progress from './progress.js';
import { canSpeak, speak, stopSpeaking } from './speech.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const plain = (s) => String(s).replace(/\*\*/g, '');

// Every entry as { kind, text (for search and read-aloud), html }.
export function entriesOf(ref = {}) {
  return [
    ...(ref.terms || []).map((t) => ({ kind: 'term', text: `${t.term}. ${plain(t.meaning)}`,
      html: `<div class="ref-term"><dt>${esc(t.term)}</dt><dd>${rich(t.meaning)}</dd></div>` })),
    ...(ref.formulas || []).map((f) => ({ kind: 'formula', text: `${f.name}: ${f.formula}. Example: ${f.example}`,
      html: `<div class="ref-formula"><div class="ref-name">${esc(f.name)}</div><code>${esc(f.formula)}</code><div class="small">Example: ${esc(f.example)}</div></div>` })),
    ...(ref.steps || []).map((s) => ({ kind: 'steps', text: `${s.title}. ${s.steps.join('. ')}`,
      html: `<div class="ref-steps"><div class="ref-name">${esc(s.title)}</div><ol>${s.steps.map((x) => `<li>${rich(x)}</li>`).join('')}</ol></div>` })),
  ];
}

export async function renderReference(view) {
  view.innerHTML = '<p class="loading">Loading…</p>';
  const ready = course.chapters.flatMap((ch, ci) => ch.sections.filter((s) => s.load).map((s) => ({ ...s, ci, chTitle: ch.title })));
  const open = ready.filter((s) => progress.get(s.id).done);
  const blocks = await Promise.all(open.map(async (s) => ({ ...s, entries: entriesOf((await s.load()).section.reference) })));
  const locked = ready.length - open.length;

  view.innerHTML = `
    <div class="ref-page">
      <div class="ref-bar">
        <a href="#/" class="ref-home">← Home</a>
        <h2>📖 Resources</h2>
      </div>
      <input type="search" class="ref-search" placeholder="Search terms and formulas" aria-label="Search terms and formulas"
        autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="ref-list"></div>
      ${locked ? `<p class="small ref-more">🔒 ${locked} more section${locked > 1 ? 's' : ''} appear here as you finish their lessons.</p>` : ''}
    </div>`;
  const list = view.querySelector('.ref-list');
  const search = view.querySelector('.ref-search');

  function draw() {
    const q = search.value.trim().toLowerCase();
    const shown = blocks
      .map((b) => ({ ...b, hits: q ? b.entries.filter((e) => e.text.toLowerCase().includes(q) || b.title.toLowerCase().includes(q)) : b.entries }))
      .filter((b) => b.hits.length);
    if (!open.length) { list.innerHTML = '<p>Nothing here yet. Finish a lesson and its terms and formulas appear here.</p>'; return; }
    if (!shown.length) { list.innerHTML = `<p>Nothing matches “${esc(search.value)}”.</p>`; return; }
    let lastCh = -1;
    list.innerHTML = shown.map((b) => {
      const head = b.ci !== lastCh ? `<h3 class="ref-ch"><span class="ch-num">Chapter ${b.ci + 1}</span> ${esc(b.chTitle)}</h3>` : '';
      lastCh = b.ci;
      return `${head}
        <section class="ref-section">
          <div class="ref-section-head">
            <h4>${esc(b.title)}</h4>
            <button type="button" class="icon-btn ref-speak" data-id="${b.id}" aria-label="Read ${esc(b.title)} aloud" ${canSpeak() ? '' : 'hidden'}>🔊</button>
          </div>
          <dl class="ref-entries">${b.hits.map((e) => e.html).join('')}</dl>
          <a class="ref-lesson" href="#/learn/${b.id}">Open the lesson →</a>
        </section>`;
    }).join('');
    list.querySelectorAll('.ref-speak').forEach((btn) => btn.addEventListener('click', () => {
      const b = shown.find((x) => x.id === btn.dataset.id);
      stopSpeaking();
      speak(`${b.title}. ${b.hits.map((e) => e.text).join('. ')}`);
    }));
  }
  search.addEventListener('input', draw);
  draw();
  search.focus({ preventScroll: true });
}
