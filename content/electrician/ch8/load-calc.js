// Chapter 8, section 4: a taste of load calculations.

export const section = {
  id: 'load-calc',
  title: 'Load calculation basics',
  screens: [
    {
      type: 'choice',
      prompt: 'Why calculate the load before choosing the service size?',
      options: ['To make sure the service can carry everything likely to run at once', 'To pick paint colours', 'It isn’t needed'],
      correct: 0,
      why: { 1: 'No.', 2: 'The NEC requires it (Article 220).' },
      explain: 'Like sizing a water main: add up the taps, then allow that not all run at once (**demand factors**).',
    },
    {
      type: 'choice',
      prompt: 'General lighting for a house is figured by area. The NEC uses **3 volt-amps per square foot**. A 1,000 sq ft house?',
      options: ['3,000 VA', '1,003 VA', '333 VA'],
      correct: 0,
      why: { 1: 'Multiply, don’t add.', 2: 'Multiply, don’t divide.' },
      explain: '1,000 × 3 = **3,000 VA**. Volt-amps (VA) are close to watts for now. (The rule is in Article 220; its section number moved in the 2023 edition.)',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'lighting-va', explain: 'Square feet × 3.' },
    {
      type: 'order',
      prompt: 'A simple house load calc. Tap the steps in order.',
      items: [
        { label: 'General lighting: square feet × 3 VA', why: 'Start with area.' },
        { label: 'Add 1,500 VA per small-appliance circuit and 1,500 VA for laundry', why: 'NEC sets these fixed amounts.' },
        { label: 'Apply demand factors (not everything runs at once)', why: 'Reduces the total.' },
        { label: 'Add big appliances: range, dryer, AC, EV', why: 'Their own rules.' },
        { label: 'Divide total VA by 240 V to get amps', why: 'Gives the service size needed.' },
      ],
      explain: 'Full load calcs come later in trade school. Know the shape: area → fixed loads → demand → appliances → ÷ 240.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Item', 'Value'],
      rows: [
        ['General lighting', '3 VA per sq ft'],
        ['Each small-appliance circuit', '1,500 VA'],
        ['Laundry circuit', '1,500 VA'],
        ['Service amps', 'Total VA ÷ 240'],
      ],
      note: 'NEC Article 220.',
    },
  ],
  reference: {
    formulas: [
      { name: 'General lighting load', formula: 'VA = square feet × 3', example: '2,000 sq ft × 3 = 6,000 VA' },
      { name: 'Fixed loads', formula: '1,500 VA per small-appliance circuit · 1,500 VA laundry', example: '2 kitchen + 1 laundry = 4,500 VA' },
      { name: 'VA to amps (house)', formula: 'A = VA ÷ 240', example: '48,000 VA ÷ 240 = 200 A' },
    ],
    terms: [{ term: 'Demand factor', meaning: 'A reduction because not every load runs at the same time.' }],
  },
  cards: [
    { id: 'load-calc.va', type: 'number', gen: 'lighting-va' },
    { id: 'load-calc.3', type: 'pick', prompt: 'House general lighting load per square foot:', options: ['3 VA', '1 VA', '10 VA', '30 VA'], correct: 0 },
    { id: 'load-calc.1500', type: 'pick', prompt: 'Each small-appliance circuit counts…', options: ['1,500 VA', '3,000 VA', '500 VA', '120 VA'], correct: 0 },
    { id: 'load-calc.demand', type: 'pick', prompt: 'A demand factor is…', options: ['A reduction because not all runs at once', 'A bigger breaker', 'A wire size', 'A fine'], correct: 0 },
    { id: 'load-calc.amps', type: 'pick', prompt: '48,000 VA on a 240 V service is…', options: ['200 A', '400 A', '100 A', '48 A'], correct: 0 },
    { id: 'load-calc.article', type: 'pick', prompt: 'NEC article for load calculations:', options: ['220', '230', '250', '110'], correct: 0 },
  ],
};
