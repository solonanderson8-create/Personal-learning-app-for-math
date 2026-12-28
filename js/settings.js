// Every number that tunes how the app teaches lives here, and only here.
// Change a value, publish, done.

export const SETTINGS = {
  // Practice: a section is PASSED after this many cards right in a row (in one session).
  passStreak: 3,

  // Reviews: days to wait after passing, then after each good review. The last gap repeats.
  reviewGapsDays: [1, 3, 7, 14, 30, 60, 120],

  // A section is MASTERED after this many good reviews (each on a different day).
  reviewsToMaster: 3,

  // Hole filling: after this many practice cards without passing, go back a section.
  holeFillAfter: 10,

  // Reviews come first in a session, but at most this many per visit (about a third of a session).
  reviewCapPerSession: 5,
  // Test prep (an "alongside" chapter): one of its lessons for every this-many lessons in later chapters.
  alongsideEvery: 2,

  // Chapter test: cards per section, and the share that must be right (1 = 100%).
  testCardsPerSection: 3,
  testPassShare: 1,
  // A miss in the test gives one more card on the same section; miss that too and the test stops.
  testSecondChance: true,

  // Session timer (Stage 6). Minutes.
  workMinutes: 12,
  breakMinutes: 3,
};
