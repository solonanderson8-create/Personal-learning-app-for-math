// Chapter 5, section 4: solving for x. Keep the balance level.

export const section = {
  id: 'algebra',
  title: 'Solving for x',
  screens: [
    {
      type: 'choice',
      prompt: 'An equation is a balance scale. **x + 5 = 12**. To get x alone, what do you do to BOTH sides?',
      options: ['Take away 5', 'Add 5', 'Take away 12'],
      correct: 0,
      why: { 1: 'Adding 5 piles more on. You want the 5 gone.', 2: 'That leaves x + 5 − 12 on the left: messier.' },
      explain: 'Whatever you do to one side, do to the other, so it stays level. x + 5 − 5 = 12 − 5 → **x = 7**.',
    },
    {
      type: 'choice',
      prompt: '**3x = 21**. x = ?',
      options: ['7', '18', '63'],
      correct: 0,
      why: { 1: '18 is 21 − 3. 3x means 3 times x.', 2: '63 is 21 × 3, the wrong way.' },
      explain: '3x means 3 × x. Undo times with **divide**: 21 ÷ 3 = **7**.',
    },
    {
      type: 'order',
      prompt: 'Solve **2x + 4 = 14**. Tap the steps in order.',
      items: [
        { label: 'Take 4 from both sides: 2x = 10', why: 'Undo the + first (peel the outside layer).' },
        { label: 'Divide both sides by 2: x = 5', why: 'Then undo the times.' },
        { label: 'Check: 2 × 5 + 4 = 14 ✓', why: 'Last, put it back in to check.' },
      ],
      explain: 'Undo in reverse order: first + and −, then × and ÷. Like taking off a coat before the sweater.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'solve-x', explain: 'Undo the +, then undo the ×.' },
    {
      type: 'choice',
      prompt: 'Ohm’s law is algebra: **V = I × R**. Solve for **I**.',
      options: ['I = V ÷ R', 'I = V × R', 'I = R ÷ V'],
      correct: 0,
      why: { 1: 'That is just V again.', 2: 'Upside down.' },
      explain: 'Divide both sides by R: V ÷ R = I. Same skill as 3x = 21.',
    },
    { type: 'number', prompt: 'Use it.', gen: 'ohm-amps', explain: 'I = V ÷ R.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['To undo', 'Do this to both sides'],
      rows: [
        ['+ 5', '− 5'],
        ['− 5', '+ 5'],
        ['× 3', '÷ 3'],
        ['÷ 3', '× 3'],
      ],
      note: 'Undo + and − first, then × and ÷. Then check.',
    },
  ],
  reference: {
    steps: [{ title: 'Solve for x', steps: ['Undo + or − (same to both sides)', 'Undo × or ÷ (same to both sides)', 'Check: put x back in'] }],
    terms: [{ term: 'Equation', meaning: 'A balance scale: both sides are equal. Do the same to both sides.' }, { term: 'Variable (x)', meaning: 'A letter standing for an unknown number.' }],
    formulas: [{ name: 'Ohm’s law, rearranged', formula: 'V = I × R · I = V ÷ R · R = V ÷ I', example: '12 V ÷ 4 Ω = 3 A' }],
  },
  cards: [
    { id: 'algebra.solve', type: 'number', gen: 'solve-x' },
    { id: 'algebra.plus', type: 'pick', prompt: 'x + 5 = 12. x = ?', options: ['7', '17', '60', '5'], correct: 0 },
    { id: 'algebra.times', type: 'pick', prompt: '3x = 21. x = ?', options: ['7', '18', '63', '24'], correct: 0 },
    { id: 'algebra.order', type: 'pick', prompt: 'Solving 2x + 4 = 14, what do you undo first?', options: ['The + 4', 'The × 2', 'The = sign', 'Nothing'], correct: 0 },
    { id: 'algebra.ohm', type: 'pick', prompt: 'V = I × R, solved for I:', options: ['I = V ÷ R', 'I = V × R', 'I = R ÷ V', 'I = V − R'], correct: 0 },
  ],
};
