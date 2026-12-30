// Chapter 8, section 4: a taste of load calculations.
// https://www.nfpa.org/education-and-research/electrical/reorganization-of-the-national-electrical-code
// Dwelling service and feeder loads, 120.41: https://secure.utah.gov/ce-public/files/objectives/14379.pdf

export const section = {
  id: 'load-calc',
  title: 'Load calculation basics',
  screens: [
    {
      type: 'choice',
      prompt: 'Why calculate the load before choosing the service size?',
      options: ['To make sure the service can carry everything likely to run at once', 'To pick paint colours', 'It isn’t needed'],
      correct: 0,
      why: { 1: 'No.', 2: 'The NEC requires a load calculation.' },
      explain: 'Like sizing a water main: add up the taps, then allow that not all run at once (**demand factors**). See Article 120 in the 2026 NEC or Article 220 in the 2020 and 2023 NEC.',
    },
    {
      type: 'choice',
      prompt: '2023 NEC example: use **3 volt-amps per square foot** for general lighting. What is the load for a 1,000 sq ft house?',
      options: ['3,000 VA', '1,003 VA', '333 VA'],
      correct: 0,
      why: { 1: 'Multiply, don’t add.', 2: 'Multiply, don’t divide.' },
      explain: '2023 NEC: 1,000 × 3 = **3,000 VA**. For the same house, the 2026 NEC uses 1,000 × 2 = **2,000 VA** for a standard service or feeder calculation (120.41). Don’t use that new rate to count branch circuits.',
    },
    { type: 'number', prompt: 'Your turn: 2023 NEC.', gen: 'lighting-va', explain: '2023 NEC: square feet × 3.' },
    {
      type: 'order',
      prompt: '2023 NEC example: a simple house service calculation. Tap the steps in order.',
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
        ['House lighting (2023 NEC)', '3 VA per sq ft'],
        ['House lighting (2026 NEC)', '2 VA per sq ft for a standard service or feeder calculation'],
        ['Each small-appliance circuit', '1,500 VA'],
        ['Laundry circuit', '1,500 VA'],
        ['Service amps', 'Total VA ÷ 240'],
      ],
      note: 'Load calculations: 2020 and 2023 NEC Article 220; 2026 NEC Article 120. Check the edition used on your job.',
    },
  ],
  reference: {
    formulas: [
      { name: 'House lighting (2023 NEC Article 220)', formula: 'VA = square feet × 3', example: '2,000 sq ft × 3 = 6,000 VA' },
      { name: 'House lighting, standard service or feeder (2026 NEC 120.41)', formula: 'VA = square feet × 2', example: '2,000 sq ft × 2 = 4,000 VA. Not for counting branch circuits.' },
      { name: 'Fixed loads', formula: '1,500 VA per small-appliance circuit · 1,500 VA laundry', example: '2 kitchen + 1 laundry = 4,500 VA' },
      { name: 'VA to amps (house)', formula: 'A = VA ÷ 240', example: '48,000 VA ÷ 240 = 200 A' },
    ],
    terms: [{ term: 'Demand factor', meaning: 'A reduction because not every load runs at the same time.' }],
  },
  cards: [
    { id: 'load-calc.va', type: 'number', gen: 'lighting-va' },
    { id: 'load-calc.3', type: 'pick', prompt: '2023 NEC: house general lighting load per square foot for a service calculation:', options: ['3 VA', '2 VA', '10 VA', '30 VA'], correct: 0, explain: 'The 2026 NEC changed this to 2 VA per sq ft for standard dwelling service and feeder calculations (120.41).' },
    { id: 'load-calc.1500', type: 'pick', prompt: 'Each small-appliance circuit counts…', options: ['1,500 VA', '3,000 VA', '500 VA', '120 VA'], correct: 0 },
    { id: 'load-calc.demand', type: 'pick', prompt: 'A demand factor is…', options: ['A reduction because not all runs at once', 'A bigger breaker', 'A wire size', 'A fine'], correct: 0 },
    { id: 'load-calc.amps', type: 'pick', prompt: '48,000 VA on a 240 V service is…', options: ['200 A', '400 A', '100 A', '48 A'], correct: 0 },
    { id: 'load-calc.article', type: 'pick', prompt: '2026 NEC: which article covers load calculations?', options: ['120', '220', '250', '110'], correct: 0, explain: 'Article 220 in the 2020 and 2023 NEC moved to Article 120 in 2026.' },
  ],
};
