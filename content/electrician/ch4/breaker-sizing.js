// Chapter 4, section 4: matching breakers to wire, and the 80% rule for continuous loads.

export const section = {
  id: 'breaker-sizing',
  title: 'Matching breaker to wire',
  screens: [
    {
      type: 'choice',
      prompt: 'A garden hose and a fire hose. Which can carry more water without bursting?',
      options: ['The fire hose: it is fatter', 'The garden hose', 'They are the same'],
      correct: 0,
      why: { 1: 'Thinner hose, less flow before trouble.', 2: 'Size matters.' },
      explain: 'Wire is the same: **thicker wire carries more amps** without overheating. Wire size uses **AWG** numbers, where a **smaller number = thicker wire**.',
    },
    {
      type: 'sort',
      prompt: 'Common copper house wire and its usual breaker (the NEC small-conductor rule, 240.4(D)).',
      bins: ['15 A breaker', '20 A breaker', '30 A breaker'],
      items: [
        { label: '14 AWG copper', bin: 0, why: '14 AWG: 15 A max.' },
        { label: '12 AWG copper', bin: 1, why: '12 AWG: 20 A max.' },
        { label: '10 AWG copper', bin: 2, why: '10 AWG: 30 A max.' },
      ],
      explain: 'Learn these by heart: **14 → 15 A, 12 → 20 A, 10 → 30 A** (copper). Bigger wires use the ampacity table (Chapter 6 and 14).',
    },
    {
      type: 'choice',
      prompt: 'A 20 A breaker feeds 14 AWG wire. Problem?',
      options: ['Yes: 14 AWG is only good for 15 A, so it can overheat before the breaker trips', 'No problem', 'Only if it is a long run'],
      correct: 0,
      why: { 1: 'The breaker would allow 20 A through a wire made for 15.', 2: 'It is wrong at any length.' },
      explain: 'This is a real, common mistake. A **wire too small for the breaker** is a fire risk. The breaker must match the **smallest** wire on the circuit.',
    },
    {
      type: 'choice',
      prompt: 'A load that runs **3 hours or more** is called **continuous** (a heater, store lights). How much of a breaker may it use?',
      options: ['80% of the breaker rating', '100%', '50%'],
      correct: 0,
      why: { 1: 'Breakers warm up over hours. Full load for hours can cause nuisance trips and heat.', 2: '50% is too strict.' },
      explain: 'The **80% rule** (NEC 210.19/210.20): continuous load ≤ 80% of the breaker. So a 20 A circuit carries 16 A continuous.',
    },
    { type: 'number', prompt: 'Work out 80% of a breaker.', gen: 'breaker-80', explain: 'Breaker × 0.8.' },
    { type: 'number', prompt: 'Add up the loads on one circuit.', gen: 'branch-amps', explain: 'Then compare to the breaker: 15 A or 20 A.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Copper wire', 'Max breaker', '80% continuous'],
      rows: [
        ['14 AWG', '15 A', '12 A'],
        ['12 AWG', '20 A', '16 A'],
        ['10 AWG', '30 A', '24 A'],
      ],
      note: 'Smaller AWG number = thicker wire. Breaker matches the wire.',
    },
  ],
  reference: {
    terms: [
      { term: 'AWG', meaning: 'American Wire Gauge. Smaller number = thicker wire.' },
      { term: 'Ampacity', meaning: 'How many amps a wire can carry without overheating.' },
      { term: 'Continuous load', meaning: 'Runs 3 hours or more. Keep it at or under 80% of the breaker.' },
    ],
    formulas: [
      { name: '80% rule', formula: 'max continuous amps = breaker × 0.8', example: '20 A × 0.8 = 16 A' },
      { name: 'Small wire (copper)', formula: '14 AWG → 15 A · 12 AWG → 20 A · 10 AWG → 30 A', example: 'NEC 240.4(D)' },
    ],
  },
  cards: [
    { id: 'breaker-sizing.14', type: 'pick', prompt: '14 AWG copper goes on a breaker of at most…', options: ['15 A', '20 A', '30 A', '10 A'], correct: 0 },
    { id: 'breaker-sizing.12', type: 'pick', prompt: '12 AWG copper goes on a breaker of at most…', options: ['20 A', '15 A', '30 A', '40 A'], correct: 0 },
    { id: 'breaker-sizing.10', type: 'pick', prompt: '10 AWG copper goes on a breaker of at most…', options: ['30 A', '20 A', '15 A', '50 A'], correct: 0 },
    { id: 'breaker-sizing.awg', type: 'pick', prompt: 'In AWG, a smaller number means…', options: ['Thicker wire', 'Thinner wire', 'Longer wire', 'Aluminum'], correct: 0 },
    { id: 'breaker-sizing.continuous', type: 'pick', prompt: 'A continuous load runs at least…', options: ['3 hours', '1 minute', '24 hours', '10 minutes'], correct: 0 },
    { id: 'breaker-sizing.80', type: 'number', gen: 'breaker-80' },
    { id: 'breaker-sizing.mismatch', type: 'pick', prompt: '14 AWG wire on a 20 A breaker is…', options: ['A fire risk', 'Fine', 'Better', 'Required'], correct: 0 },
  ],
};
