// Chapter 6, section 2: wire sizes and ampacity.

export const section = {
  id: 'wire-sizes',
  title: 'Wire sizes and ampacity',
  screens: [
    {
      type: 'choice',
      prompt: 'Which is thicker: **10 AWG** or **14 AWG**?',
      options: ['10 AWG', '14 AWG'],
      correct: 0,
      why: { 1: 'AWG runs backwards: a bigger number means a thinner wire.' },
      explain: 'AWG counts how many times the wire was pulled through smaller holes. More pulls = thinner. **Smaller number = thicker.** After 1/0 come 2/0, 3/0, 4/0, then kcmil sizes.',
    },
    {
      type: 'choice',
      prompt: 'A cable is printed **12/2 WITH GROUND**. What is inside?',
      options: ['Two 12 AWG insulated wires plus a bare ground', 'Twelve wires', 'A 12 A wire and a 2 A wire'],
      correct: 0,
      why: { 1: 'The first number is the size, not a count.', 2: 'Those numbers aren’t amps.' },
      explain: '**Size / number of insulated conductors**, plus the ground. 12/2 = black + white + bare. 12/3 adds a red.',
    },
    {
      type: 'choice',
      prompt: '**Ampacity** is how many amps a wire can carry without overheating. What can LOWER it?',
      options: ['Hot rooms, many wires bundled together, and weak insulation', 'Painting the wall', 'Short runs'],
      correct: 0,
      why: { 1: 'Paint has nothing to do with heat inside the wire.', 2: 'Short runs don’t lower ampacity.' },
      explain: 'Heat is the enemy. A wire in a hot attic or packed with others can’t shed heat, so it gets **derated**. The NEC ampacity table is **310.16** (in the 2020, 2023 and 2026 editions).',
    },
    {
      type: 'sort',
      prompt: 'Table 310.16, copper, **75 °C** column (the column most terminals use). Match the size.',
      bins: ['20 A', '35 A', '50 A', '65 A'],
      items: [
        { label: '14 AWG', bin: 0, why: '14 AWG Cu at 75 °C: 20 A in the table (but its breaker is still limited to 15 A by 240.4(D)).' },
        { label: '10 AWG', bin: 1, why: '10 AWG Cu at 75 °C: 35 A (breaker limit 30 A).' },
        { label: '8 AWG', bin: 2, why: '8 AWG Cu at 75 °C: 50 A.' },
        { label: '6 AWG', bin: 3, why: '6 AWG Cu at 75 °C: 65 A.' },
      ],
      explain: 'Don’t memorise the whole table: learn to **find** it fast (Chapter 14). Do know the small-wire limits by heart: 14 → 15 A, 12 → 20 A, 10 → 30 A.',
    },
    {
      type: 'choice',
      prompt: 'NM-B cable has 90 °C wire inside. Which column must you use for its ampacity?',
      options: ['The 60 °C column', 'The 90 °C column', 'Any column'],
      correct: 0,
      why: { 1: 'The NEC limits NM cable to the 60 °C column (334.80), even though the wires are 90 °C rated.', 2: 'The column matters.' },
      explain: 'NM-B uses the **60 °C** ampacity. You can use the 90 °C number only as a starting point for derating.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Copper', '60 °C', '75 °C', 'Usual breaker'],
      rows: [
        ['14 AWG', '15 A', '20 A', '15 A'],
        ['12 AWG', '20 A', '25 A', '20 A'],
        ['10 AWG', '30 A', '35 A', '30 A'],
        ['8 AWG', '40 A', '50 A', '40–50 A'],
        ['6 AWG', '55 A', '65 A', '55–65 A'],
      ],
      note: 'Smaller AWG = thicker. Table 310.16.',
    },
  ],
  reference: {
    terms: [
      { term: 'AWG', meaning: 'American Wire Gauge. Smaller number = thicker wire.' },
      { term: 'Ampacity', meaning: 'The amps a wire can carry continuously without overheating.' },
      { term: 'Derating', meaning: 'Lowering ampacity for heat: hot places or many wires together.' },
      { term: '12/2 with ground', meaning: 'Two 12 AWG insulated wires (black, white) + bare ground.' },
    ],
    formulas: [{ name: 'Ampacity table', formula: 'NEC Table 310.16 (copper and aluminum, 60/75/90 °C)', example: '10 AWG Cu, 75 °C = 35 A' }],
  },
  cards: [
    { id: 'wire-sizes.thicker', type: 'pick', prompt: 'Which is the thickest?', options: ['8 AWG', '10 AWG', '12 AWG', '14 AWG'], correct: 0 },
    { id: 'wire-sizes.12-2', type: 'pick', prompt: '12/2 with ground has…', options: ['Two 12 AWG wires + bare ground', 'Twelve wires', '12 A and 2 A wires', 'One wire'], correct: 0 },
    { id: 'wire-sizes.ampacity', type: 'type', prompt: 'How many amps a wire can carry safely is its …', answer: 'ampacity' },
    { id: 'wire-sizes.table', type: 'pick', prompt: 'The NEC ampacity table is…', options: ['310.16', '210.8', '250.66', '404.2'], correct: 0 },
    { id: 'wire-sizes.nm-col', type: 'pick', prompt: 'NM-B cable ampacity uses the…', options: ['60 °C column', '75 °C column', '90 °C column', 'Any column'], correct: 0 },
    { id: 'wire-sizes.derate', type: 'pick', prompt: 'Many wires bundled in a hot attic need…', options: ['Derating', 'Smaller breakers only', 'Nothing', 'Tape'], correct: 0 },
    { id: 'wire-sizes.10-75', type: 'pick', prompt: '10 AWG copper, 75 °C column:', options: ['35 A', '20 A', '50 A', '15 A'], correct: 0 },
  ],
};
