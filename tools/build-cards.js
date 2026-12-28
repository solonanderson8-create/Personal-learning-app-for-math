// Builds cards.json: every flashcard as a 4-option question, for the Home Screen widget.
// Run: npm run cards  (a test fails if cards.json is out of date).
// - pick cards are copied (options in a fixed shuffled order).
// - type cards become picks: the wrong options are other type-card answers from the same chapter.
//   (The app still asks for exact spelling; the widget can only tap.)
// - number cards become 6 fixed problems each, with 3 wrong answers worked out by code.

import { writeFileSync } from 'node:fs';
import { course } from '../content/electrician/course.js';
import { generators, UNITS } from '../js/generators/electric.js';

function seeded(seed) {
  return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
}
function hash(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1000003; return h; }
const plain = (s) => String(s).replace(/\*\*/g, '');
const num = (n) => n.toLocaleString('en-US');
const show = (w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)); // com → COM, nucleus → Nucleus

// Put the right answer among 3 wrong ones, in an order fixed by the card id.
function mix(id, right, wrong) {
  const rand = seeded(hash(id));
  const all = [right, ...wrong];
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return { o: all, a: all.indexOf(right) };
}

function numberWrongs(answer) {
  const out = [];
  for (const w of [answer * 2, answer / 2, answer * 10, answer + 1, answer - 1, answer / 10, answer + 2]) {
    const r = Math.round(w * 100) / 100;
    if (r > 0 && r !== answer && !out.includes(r)) out.push(r);
    if (out.length === 3) break;
  }
  return out;
}

export async function buildCards() {
  const chapters = [];
  const cards = [];
  // Every typed answer in the course: a fallback when a chapter has too few of its own for wrong options.
  const allTypeAnswers = [];
  for (const ch of course.chapters) for (const s of ch.sections.filter((x) => x.load)) for (const c of (await s.load()).section.cards) if (c.type === 'type' && !allTypeAnswers.includes(c.answer)) allTypeAnswers.push(c.answer);
  for (const [ci, ch] of course.chapters.entries()) {
    const ready = ch.sections.filter((s) => s.load);
    if (!ready.length) continue;
    const loaded = await Promise.all(ready.map(async (s) => ({ meta: s, section: (await s.load()).section })));
    const typeAnswers = [...new Set(loaded.flatMap(({ section }) => section.cards.filter((c) => c.type === 'type').map((c) => c.answer)))];
    let count = 0;
    for (const { meta, section } of loaded) {
      for (const c of section.cards) {
        const base = { ch: ch.id, s: meta.title };
        if (c.type === 'pick') {
          const { o, a } = mix(c.id, c.options[c.correct], c.options.filter((_, i) => i !== c.correct));
          cards.push({ id: c.id, ...base, q: plain(c.prompt), o, a });
        } else if (c.type === 'type') {
          const others = typeAnswers.filter((x) => x !== c.answer && !(c.accept || []).includes(x));
          const rand = seeded(hash(c.id));
          let wrong = [...others].sort(() => rand() - 0.5).slice(0, 3);
          if (wrong.length < 3) wrong = [...wrong, ...allTypeAnswers.filter((x) => x !== c.answer && !wrong.includes(x) && !(c.accept || []).includes(x))].slice(0, 3);
          const { o, a } = mix(c.id, show(c.answer), wrong.map(show));
          cards.push({ id: c.id, ...base, q: plain(c.prompt), o, a });
        } else if (c.type === 'number') {
          const rand = seeded(hash(c.id));
          for (let k = 0; k < 6; k++) {
            const p = generators[c.gen](rand);
            const word = UNITS[p.unit].word;
            const say = (n) => `${num(n)} ${n === 1 ? word.replace(/s$/, '') : word}`.trim(); // "1 amp", "2 amps"
            const { o, a } = mix(`${c.id}#${k}`, say(p.answer), numberWrongs(p.answer).map(say));
            cards.push({ id: `${c.id}#${k}`, ...base, q: plain(p.prompt), o, a });
          }
        }
        count = cards.filter((x) => x.ch === ch.id).length;
      }
    }
    chapters.push({ id: ch.id, n: ci + 1, title: ch.title, count });
  }
  return { v: 1, chapters, cards };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const data = await buildCards();
  writeFileSync(new URL('../cards.json', import.meta.url), `${JSON.stringify(data)}\n`);
  console.log(`cards.json: ${data.cards.length} cards in ${data.chapters.length} chapters`);
}
