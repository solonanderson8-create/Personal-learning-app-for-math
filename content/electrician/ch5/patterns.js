// Chapter 5, section 5: patterns and functions.

export const section = {
  id: 'patterns',
  title: 'Patterns and functions',
  screens: [
    {
      type: 'choice',
      prompt: 'What comes next? **3, 7, 11, 15, …**',
      options: ['19', '18', '30'],
      correct: 0,
      why: { 1: 'Check the gaps: each is 4.', 2: 'It adds, it doesn’t double.' },
      explain: 'Find the **gap** between neighbours: +4 each time. 15 + 4 = **19**.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'next-in-pattern', explain: 'Find the gap, add it once more.' },
    {
      type: 'choice',
      prompt: 'What comes next? **2, 4, 8, 16, …**',
      options: ['32', '24', '20'],
      correct: 0,
      why: { 1: 'The gaps grow (2, 4, 8). Try multiplying.', 2: 'The gaps aren’t the same.' },
      explain: 'Gaps not equal? Try **times**: each is ×2. 16 × 2 = **32**.',
    },
    {
      type: 'choice',
      prompt: 'A function is a machine: put a number in, a number comes out. **f(x) = 2x + 1**. What is **f(3)**?',
      options: ['7', '6', '9'],
      correct: 0,
      why: { 1: 'You did 2 × 3 but forgot the + 1.', 2: '9 would be 3x.' },
      explain: 'Put 3 where x is: 2 × 3 + 1 = **7**. Like a recipe: in goes 3, out comes 7.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'func-value', explain: 'Swap x for the number, then work it out.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Pattern', 'How to find the next'],
      rows: [
        ['Same gap (3, 7, 11)', 'Add the gap'],
        ['Growing gaps (2, 4, 8)', 'Try multiplying'],
        ['f(x) = 2x + 1', 'Swap x for the number'],
      ],
    },
  ],
  reference: {
    steps: [
      { title: 'Next number in a pattern', steps: ['Find the gaps between neighbours', 'Same gap? Add it', 'Not the same? Try × or ÷', 'Check the rule on all the numbers'] },
      { title: 'Work out f(x)', steps: ['Write the rule', 'Put the number in place of x', 'Do × and ÷ first, then + and −'] },
    ],
    terms: [{ term: 'Function', meaning: 'A rule that turns an input number into an output number: f(x) = 2x + 1.' }],
  },
  cards: [
    { id: 'patterns.next', type: 'number', gen: 'next-in-pattern' },
    { id: 'patterns.func', type: 'number', gen: 'func-value' },
    { id: 'patterns.double', type: 'pick', prompt: '2, 4, 8, 16, … next is', options: ['32', '24', '20', '18'], correct: 0 },
    { id: 'patterns.f3', type: 'pick', prompt: 'f(x) = 2x + 1. f(3) = ?', options: ['7', '6', '9', '5'], correct: 0 },
    { id: 'patterns.gap', type: 'pick', prompt: '5, 10, 15, 20, … next is', options: ['25', '40', '30', '21'], correct: 0 },
  ],
};
