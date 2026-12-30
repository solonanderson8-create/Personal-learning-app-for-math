// The mastery rules, as pure functions (no browser, no cloud), so they can be tested.
//
// Each section is a "skill" with a state:
//   status:  'learning' (lesson done, needs practice) → 'passed' (3 in a row) → 'mastered' (3 good reviews)
//   streak:  right answers in a row during practice
//   tries:   practice cards since practice started (for hole filling)
//   reviews: good reviews so far
//   gap:     index into SETTINGS.reviewGapsDays for the next wait
//   nextDue: 'YYYY-MM-DD' when the next review is due (null while learning)
//   lastReview: day of the last review, so a section is reviewed at most once a day
//   pendingReviewCard: first missed review card, cleared explicitly for cloud merges

import { SETTINGS } from './settings.js';

export function today(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(day, n) {
  const [y, m, d] = day.split('-').map(Number);
  return today(new Date(y, m - 1, d + n));
}

const gapDays = (gap) => SETTINGS.reviewGapsDays[Math.min(gap, SETTINGS.reviewGapsDays.length - 1)];

export function learning() {
  return { status: 'learning', streak: 0, tries: 0, reviews: 0, gap: 0, nextDue: null, lastReview: null, pendingReviewCard: null };
}

// One practice card answered. Returns { state, event } where event is
// 'passed' (just passed), 'hole' (stuck: time to go back a section), or null.
export function practice(state, right, day) {
  const s = { ...(state || learning()) };
  if (s.status !== 'learning') return { state: s, event: null }; // extra practice changes nothing
  s.tries += 1;
  s.streak = right ? s.streak + 1 : 0;
  if (s.streak >= SETTINGS.passStreak) {
    Object.assign(s, { status: 'passed', streak: 0, tries: 0, reviews: 0, gap: 0, nextDue: addDays(day, gapDays(0)) });
    return { state: s, event: 'passed' };
  }
  const event = s.tries % SETTINGS.holeFillAfter === 0 ? 'hole' : null;
  return { state: s, event };
}

export function isDue(state, day) {
  return !!state && (state.status === 'passed' || state.status === 'mastered')
    && !!state.nextDue && state.nextDue <= day && state.lastReview !== day;
}

// One review finished. outcome: 'right' (first card right), 'second' (missed, then right),
// 'fail' (missed twice → back to practice).
export function review(state, outcome, day) {
  const s = { ...state, lastReview: day, pendingReviewCard: null };
  if (outcome === 'fail') return { ...learning(), lastReview: day };
  if (outcome === 'right') {
    s.reviews += 1;
    s.gap += 1;
    if (s.reviews >= SETTINGS.reviewsToMaster) s.status = 'mastered';
  }
  // 'second' earns no credit: same wait again.
  s.nextDue = addDays(day, gapDays(s.gap));
  return s;
}

// A section that failed the chapter test goes back to practice.
export const failedTest = () => learning();

// For the cloud copy vs this device: the most recently changed state wins, per section.
export function mergeSkills(local = {}, cloud = {}) {
  const out = { ...local };
  for (const [id, c] of Object.entries(cloud)) {
    if (!out[id] || (c.updatedAt || '') > (out[id].updatedAt || '')) out[id] = c;
  }
  return out;
}
