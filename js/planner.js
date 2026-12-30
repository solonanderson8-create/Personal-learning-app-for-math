// Decides what the big Start button does next. Pure: give it the state, it returns a plan.
//
// Order: due reviews (capped per visit) → sections that need practice → chapter test →
// next new lesson (only in unlocked chapters) → all caught up.

import { SETTINGS } from './settings.js';
import { isDue } from './mastery.js';

const passedOrBetter = (s) => s && (s.status === 'passed' || s.status === 'mastered');

// Session storage lasts as long as the tab. Ignore yesterday's count and old undated counts.
export function reviewsForDay(saved, day) {
  const [date, count] = (saved || '').split(':');
  return date === day && /^\d+$/.test(count) ? Number(count) : 0;
}

// A chapter is unlocked when every earlier chapter that has lessons has had its test passed.
export function unlockedChapters(chapters, tests) {
  const open = new Set();
  for (const ch of chapters) {
    open.add(ch.id);
    const hasLessons = ch.sections.some((s) => s.load);
    // An "alongside" (test prep) or "optional" chapter opens in its turn but never blocks the chapters after it.
    if (hasLessons && !ch.alongside && !ch.optional && !tests[ch.id]?.passed) break;
  }
  return open;
}

// Ready for the chapter test: every ready section passed or mastered, and the test not yet passed.
export function testReady(chapter, skills, tests) {
  const ready = chapter.sections.filter((s) => s.load);
  return ready.length > 0 && !tests[chapter.id]?.passed && ready.every((s) => passedOrBetter(skills[s.id]));
}

export function nextStep({ chapters, progress, skills, tests, day, reviewsThisVisit = 0 }) {
  const open = unlockedChapters(chapters, tests);
  const sections = chapters.flatMap((ch) => ch.sections.filter((s) => s.load).map((s) => ({ ...s, chapterId: ch.id })));

  const due = sections.filter((s) => isDue(skills[s.id], day));
  const room = SETTINGS.reviewCapPerSession - reviewsThisVisit;
  if (due.length && room > 0) return { kind: 'review', skills: due.slice(0, room).map((s) => s.id) };

  // A finished lesson with no skill yet counts as 'learning' (needs practice).
  const needsPractice = sections.find((s) => progress[s.id]?.done && (!skills[s.id] || skills[s.id].status === 'learning'));
  if (needsPractice) return { kind: 'practice', skill: needsPractice.id };

  const testChapter = chapters.find((ch) => open.has(ch.id) && testReady(ch, skills, tests));
  if (testChapter) return { kind: 'test', chapter: testChapter.id };

  // Lessons in order. Alongside (test prep) lessons come in small doses: about one for every
  // SETTINGS.alongsideEvery main lessons finished in the chapters after it.
  const side = new Set(chapters.filter((ch) => ch.alongside).map((ch) => ch.id));
  // Optional chapters are never pushed by Start until everything else is done (the map still opens them).
  const optional = new Set(chapters.filter((ch) => ch.optional).map((ch) => ch.id));
  const todo = (s) => open.has(s.chapterId) && !progress[s.id]?.done && !optional.has(s.chapterId);
  const main = sections.find((s) => todo(s) && !side.has(s.chapterId));
  const extra = sections.find((s) => todo(s) && side.has(s.chapterId));
  if (main && extra) {
    const at = chapters.findIndex((ch) => ch.id === extra.chapterId);
    const later = new Set(chapters.slice(at + 1).map((ch) => ch.id));
    const mainDone = sections.filter((s) => later.has(s.chapterId) && progress[s.id]?.done).length;
    const sideDone = sections.filter((s) => side.has(s.chapterId) && progress[s.id]?.done).length;
    const before = sections.indexOf(main) < sections.indexOf(extra); // a main lesson from an earlier chapter goes first
    const pickExtra = !before && sideDone * SETTINGS.alongsideEvery <= mainDone;
    return { kind: 'lesson', section: (pickExtra ? extra : main).id };
  }
  const lesson = main || extra || sections.find((s) => open.has(s.chapterId) && !progress[s.id]?.done);
  if (lesson) return { kind: 'lesson', section: lesson.id };

  return { kind: 'done' };
}
