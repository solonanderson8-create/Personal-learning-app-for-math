// Chapter 12, section 2: IP ratings.

export const section = {
  id: 'ip-ratings',
  title: 'IP ratings',
  screens: [
    {
      type: 'choice',
      prompt: 'An LED strip box says **IP65**. IP ratings have two digits. The **first** digit is about…',
      options: ['Solids (dust, fingers)', 'Water', 'Voltage'],
      correct: 0,
      why: { 1: 'Water is the second digit.', 2: 'IP has nothing to do with voltage.' },
      explain: 'IP = Ingress Protection (an international rating). **1st digit: solids**, 0–6. **2nd digit: water**, 0–9. Higher = tougher.',
    },
    {
      type: 'sort',
      prompt: 'What do the digits mean?',
      bins: ['Solids digit', 'Water digit'],
      items: [
        { label: '6 = dust-tight', bin: 0, why: 'First digit max is 6.' },
        { label: '2 = keeps fingers out', bin: 0, why: 'Low first digit.' },
        { label: '4 = splashing', bin: 1, why: 'Second digit.' },
        { label: '5 = water jets', bin: 1, why: 'Like a hose.' },
        { label: '7 = dunked under water for a short time', bin: 1, why: 'Immersion.' },
      ],
      explain: 'IP65 = dust-tight + hose jets. IP67 = dust-tight + short dunking. An **X** means "not tested" (IPX4).',
    },
    {
      type: 'choice',
      prompt: 'Which is better for a light that could end up under a puddle for a few minutes?',
      options: ['IP67', 'IP44', 'IP20'],
      correct: 0,
      why: { 1: '4 is only splashes.', 2: '0 is no water protection.' },
      explain: '7 = temporary immersion. NEMA and IP are different systems and don’t map exactly, so check the equipment’s listing.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['IP code', 'Means'],
      rows: [
        ['1st digit', 'Solids, 0–6 (6 = dust-tight)'],
        ['2nd digit', 'Water, 0–9 (5 jets, 7 dunk)'],
        ['IP65', 'Dust-tight, hose jets'],
        ['IP67', 'Dust-tight, short immersion'],
        ['X', 'Not tested'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'IP rating', meaning: 'Ingress Protection: 1st digit solids (0–6), 2nd digit water (0–9).' },
      { term: 'IP65', meaning: 'Dust-tight and protected from water jets.' },
      { term: 'IP67', meaning: 'Dust-tight and protected from short immersion.' },
    ],
  },
  cards: [
    { id: 'ip-ratings.first', type: 'pick', prompt: 'The first IP digit is about…', options: ['Solids and dust', 'Water', 'Voltage', 'Heat'], correct: 0 },
    { id: 'ip-ratings.second', type: 'pick', prompt: 'The second IP digit is about…', options: ['Water', 'Dust', 'Amps', 'Size'], correct: 0 },
    { id: 'ip-ratings.6', type: 'pick', prompt: 'A first digit of 6 means…', options: ['Dust-tight', 'Waterproof', 'Fingers only', 'Not tested'], correct: 0 },
    { id: 'ip-ratings.67', type: 'pick', prompt: 'Short dunking under water needs about…', options: ['IP67', 'IP20', 'IP44', 'IP10'], correct: 0 },
    { id: 'ip-ratings.x', type: 'pick', prompt: 'IPX4: the X means…', options: ['Not tested', 'Extra', 'Ten', 'Explosion'], correct: 0 },
  ],
};
