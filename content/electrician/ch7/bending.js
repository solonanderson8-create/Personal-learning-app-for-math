// Chapter 7, section 4: conduit bending basics. Stub-ups and offsets.

export const section = {
  id: 'bending',
  title: 'Bending conduit',
  screens: [
    {
      type: 'choice',
      prompt: 'Bend a 90° in EMT and the bend "eats" some length. The bender’s mark is set back by the **take-up**. For 1/2" EMT on most hand benders it is…',
      options: ['5 inches', '1 inch', '12 inches'],
      correct: 0,
      why: { 1: 'Too small. Look at the arrow on a 1/2" bender: about 5".', 2: 'Far too much.' },
      explain: 'Common take-ups: **1/2" = 5", 3/4" = 6", 1" = 8"**. Check yours: it is stamped on the bender.',
    },
    {
      type: 'order',
      prompt: 'Make a 20-inch stub-up in 1/2" EMT. Tap in order.',
      items: [
        { label: 'Measure 20" from the end', why: 'Start with the height you want.' },
        { label: 'Subtract the take-up: mark at 15"', why: '20 − 5 = 15.' },
        { label: 'Line the bender’s arrow up with the mark', why: 'The arrow is the reference for take-up.' },
        { label: 'Bend to 90° with steady foot pressure', why: 'Foot on the heel, pull the handle.' },
        { label: 'Check the height with a level and tape', why: 'Always check.' },
      ],
      explain: 'Stub-up mark = height − take-up.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'bend-stub', explain: 'Mark = stub − take-up.' },
    {
      type: 'choice',
      prompt: 'An **offset** is two equal bends to step around something (like a beam). Bigger angle → bends…',
      options: ['Closer together', 'Further apart'],
      correct: 0,
      why: { 1: 'Shallow angles need a longer run to climb the same height.' },
      explain: 'Each angle has a **multiplier**: distance between marks = depth × multiplier. **10° = 6, 22.5° = 2.6, 30° = 2, 45° = 1.4.**',
    },
    { type: 'number', prompt: 'Offset marks.', gen: 'bend-offset', explain: 'Depth × multiplier.' },
    {
      type: 'choice',
      prompt: 'Between two pull points (boxes), how many degrees of bends are allowed in total?',
      options: ['360°', '180°', 'Unlimited'],
      correct: 0,
      why: { 1: 'Two 90s is 180, still OK. The limit is higher.', 2: 'Too many bends make wires impossible to pull.' },
      explain: 'Max **360°** (four 90s) between pull points (e.g. NEC 358.26 for EMT). Offsets count too: two 30° bends = 60°.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Rule', ''],
      rows: [
        ['Take-up', '1/2" = 5" · 3/4" = 6" · 1" = 8"'],
        ['Stub mark', 'Height − take-up'],
        ['Offset spacing', 'Depth × multiplier'],
        ['Multipliers', '10° 6 · 22.5° 2.6 · 30° 2 · 45° 1.4'],
        ['Max bends', '360° between pull points'],
      ],
    },
  ],
  reference: {
    formulas: [
      { name: 'Stub-up mark', formula: 'mark = stub height − take-up', example: '20" − 5" = 15"' },
      { name: 'Offset spacing', formula: 'distance between bends = depth × multiplier', example: '6" × 2 (30°) = 12"' },
      { name: 'Multipliers', formula: '10° = 6 · 22.5° = 2.6 · 30° = 2 · 45° = 1.4', example: '45°: 4" deep × 1.4 = 5.6"' },
    ],
    terms: [{ term: 'Take-up', meaning: 'How far back from the mark the bender starts, so a 90° stub ends at the right height.' }, { term: 'Offset', meaning: 'Two equal bends to step the conduit around something.' }],
  },
  cards: [
    { id: 'bending.stub', type: 'number', gen: 'bend-stub' },
    { id: 'bending.offset', type: 'number', gen: 'bend-offset' },
    { id: 'bending.half', type: 'pick', prompt: 'Take-up for 1/2" EMT on most hand benders:', options: ['5 inches', '6 inches', '8 inches', '2 inches'], correct: 0 },
    { id: 'bending.30', type: 'pick', prompt: 'The offset multiplier for 30° is…', options: ['2', '1.4', '6', '2.6'], correct: 0 },
    { id: 'bending.360', type: 'pick', prompt: 'Max total bends between pull points:', options: ['360°', '180°', '90°', '720°'], correct: 0 },
    { id: 'bending.word', type: 'type', prompt: 'Two equal bends to step around an object make an …', answer: 'offset' },
  ],
};
