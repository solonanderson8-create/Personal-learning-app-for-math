// Flashcards. Each section file lists its `cards`. Card types:
//   pick   — choose one of `options` (4 is best, so guessing can't pass). `correct` = index.
//   type   — type a word. Exact spelling (owner's choice); case and extra spaces don't matter.
//            `answer` plus optional `accept` (other correct words, e.g. a plural).
//   number — a fresh problem from a generator: `gen` = a name in js/generators/electric.js.
// Every card: `id` (permanent, 'section.name'), optional `explain` (shown after answering).
//
// prepare(card) turns card data into a ready-to-show question with its own check().

import { generators, checkNumber, UNITS } from './generators/electric.js';

export function shuffled(list, rand = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const tidy = (s) => String(s).trim().toLowerCase().replace(/\s+/g, ' ');

export function prepare(card, skill, rand = Math.random) {
  const base = { id: card.id, skill, kind: card.type, explain: card.explain || '' };

  if (card.type === 'pick') {
    const order = shuffled(card.options.map((_, i) => i), rand);
    return {
      ...base,
      prompt: card.prompt,
      options: order.map((i) => ({ index: i, text: card.options[i] })),
      answerText: card.options[card.correct],
      check: (index) => ({ ok: Number(index) === card.correct }),
    };
  }

  if (card.type === 'type') {
    const accepted = [card.answer, ...(card.accept || [])].map(tidy);
    return {
      ...base,
      prompt: card.prompt,
      answerText: card.answer,
      check: (text) => (tidy(text) ? { ok: accepted.includes(tidy(text)) } : { ok: false, reason: 'empty' }),
    };
  }

  if (card.type === 'number') {
    const p = generators[card.gen](rand);
    return {
      ...base,
      prompt: p.prompt,
      unitWord: UNITS[p.unit].word,
      answerText: `${p.answer.toLocaleString('en-US')} ${UNITS[p.unit].word}`,
      steps: p.steps,
      check: (text) => checkNumber(text, p.answer, p.unit),
    };
  }

  throw new Error(`unknown card type ${card.type}`);
}

// Pick a card from a section's deck, avoiding the ones shown most recently.
export function pickCard(cards, recentIds = [], rand = Math.random) {
  const fresh = cards.filter((c) => !recentIds.includes(c.id));
  const pool = fresh.length ? fresh : cards;
  return pool[Math.floor(rand() * pool.length)];
}
