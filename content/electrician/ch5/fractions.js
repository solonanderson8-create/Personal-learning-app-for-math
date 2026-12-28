// Chapter 5, section 2: fractions and measuring. Fractions of a whole, inches and feet.

export const section = {
  id: 'fractions',
  title: 'Fractions and measuring',
  screens: [
    {
      type: 'choice',
      prompt: 'A pizza cut into 4 slices. You eat 3. What fraction did you eat?',
      options: ['3/4', '4/3', '1/3'],
      correct: 0,
      why: { 1: 'The bottom is how many parts the whole has (4).', 2: 'You ate 3 of 4, not 1 of 3.' },
      explain: 'Top = parts you have. Bottom = parts in the whole. **3/4**.',
    },
    {
      type: 'choice',
      prompt: '3/4 of 20 feet of wire. The quick way?',
      options: ['20 ÷ 4 = 5, then 5 × 3 = 15 ft', '20 × 4 ÷ 3', '20 − 3 − 4'],
      correct: 0,
      why: { 1: 'That flips it upside down.', 2: 'Fractions aren’t subtraction.' },
      explain: '**Divide by the bottom, multiply by the top.** Like cutting a rope into 4 equal pieces, then taking 3.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'fraction-of', explain: 'Divide by the bottom, times the top.' },
    {
      type: 'choice',
      prompt: 'Which is bigger: **1/2 inch** or **5/8 inch**?',
      options: ['5/8 inch', '1/2 inch', 'They are the same'],
      correct: 0,
      why: { 1: '1/2 = 4/8. 5/8 is one eighth more.', 2: '4/8 vs 5/8.' },
      explain: 'Make the bottoms the same: 1/2 = **4/8**. Now compare tops: 5 > 4. Tape measures and drill bits work in 8ths and 16ths.',
    },
    {
      type: 'choice',
      prompt: '0.75 as a fraction?',
      options: ['3/4', '7/5', '1/75'],
      correct: 0,
      why: { 1: 'Decimals are parts of 1. 7/5 is more than 1.', 2: 'That is far too small.' },
      explain: '0.75 = 75/100 = **3/4**. Learn by heart: 0.25 = 1/4, 0.5 = 1/2, 0.75 = 3/4, 0.125 = 1/8.',
    },
    { type: 'number', prompt: 'Inches to feet.', gen: 'inches-feet', explain: 'Divide inches by 12.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Rule', 'Example'],
      rows: [
        ['Fraction of a number', '3/4 of 20 = 20 ÷ 4 × 3 = 15'],
        ['Compare fractions', 'Same bottom first: 1/2 = 4/8'],
        ['Decimals', '0.25 = 1/4 · 0.5 = 1/2 · 0.75 = 3/4'],
        ['Inches → feet', '÷ 12'],
      ],
    },
  ],
  reference: {
    formulas: [
      { name: 'Fraction of a number', formula: 'number ÷ bottom × top', example: '3/4 of 20 = 20 ÷ 4 × 3 = 15' },
      { name: 'Inches to feet', formula: 'feet = inches ÷ 12', example: '54 in ÷ 12 = 4.5 ft' },
      { name: 'Common decimals', formula: '1/8 = 0.125 · 1/4 = 0.25 · 1/2 = 0.5 · 3/4 = 0.75', example: '5/8 = 0.625' },
    ],
  },
  cards: [
    { id: 'fractions.of', type: 'number', gen: 'fraction-of' },
    { id: 'fractions.feet', type: 'number', gen: 'inches-feet' },
    { id: 'fractions.compare', type: 'pick', prompt: 'Which is biggest?', options: ['3/4', '5/8', '1/2', '3/8'], correct: 0 },
    { id: 'fractions.075', type: 'pick', prompt: '0.75 is the same as…', options: ['3/4', '7/5', '1/4', '2/3'], correct: 0 },
    { id: 'fractions.025', type: 'pick', prompt: '1/4 as a decimal is…', options: ['0.25', '0.4', '1.4', '0.14'], correct: 0 },
    { id: 'fractions.half', type: 'pick', prompt: '1/2 inch is the same as…', options: ['4/8 inch', '2/8 inch', '1/8 inch', '6/8 inch'], correct: 0 },
  ],
};
