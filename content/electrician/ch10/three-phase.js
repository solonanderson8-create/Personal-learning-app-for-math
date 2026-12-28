// Chapter 10, section 1: three-phase power.

export const section = {
  id: 'three-phase',
  title: 'Three-phase power',
  screens: [
    {
      type: 'choice',
      prompt: 'A bike with one pedal pushes in bumps. Three riders on a tandem, each pushing at a different moment, give…',
      options: ['A smoother, stronger push', 'More bumps', 'No difference'],
      correct: 0,
      why: { 1: 'The pushes fill each other’s gaps.', 2: 'There is a big difference.' },
      explain: 'Three-phase is **three AC waves**, each a third of a turn (120°) apart. The power never dips to zero: smooth for big motors.',
    },
    {
      type: 'sort',
      prompt: 'Common US 3-phase "wye" systems. Sort the voltages.',
      bins: ['208Y/120 V', '480Y/277 V'],
      items: [
        { label: 'Phase to neutral: 120 V (outlets)', bin: 0, why: 'Offices and stores use this for outlets.' },
        { label: 'Phase to phase: 208 V', bin: 0, why: '120 × 1.732 ≈ 208.' },
        { label: 'Phase to neutral: 277 V (big lighting)', bin: 1, why: 'Commercial lighting often runs on 277 V.' },
        { label: 'Phase to phase: 480 V (motors)', bin: 1, why: '277 × 1.732 ≈ 480.' },
      ],
      explain: 'Phase to phase = phase to neutral × **1.732** (the square root of 3). Write it as 208Y/120 or 480Y/277.',
    },
    {
      type: 'choice',
      prompt: 'Why is 208 V not 240 V, even though both are "two hots"?',
      options: ['In 3-phase the waves are 120° apart, not 180°', 'Bad wiring', 'The meter is wrong'],
      correct: 0,
      why: { 1: 'It is normal.', 2: 'No.' },
      explain: 'In a house the two hots are opposite (180°): 120 + 120 = 240. In 3-phase they are 120° apart, so they only add to **208**. A 240 V appliance on 208 V runs weaker.',
    },
    { type: 'number', prompt: '3-phase power.', gen: 'three-phase-watts', explain: 'V × A × 1.732.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['System', 'Phase–neutral', 'Phase–phase'],
      rows: [
        ['House split-phase', '120 V', '240 V'],
        ['208Y/120', '120 V', '208 V'],
        ['480Y/277', '277 V', '480 V'],
      ],
      note: '3-phase watts = V × A × 1.732.',
    },
  ],
  reference: {
    formulas: [
      { name: '3-phase power', formula: 'W = V × A × 1.732', example: '208 × 10 × 1.732 ≈ 3,603 W' },
      { name: 'Phase to phase', formula: 'V(phase–phase) = V(phase–neutral) × 1.732', example: '277 × 1.732 ≈ 480 V' },
    ],
    terms: [
      { term: 'Three-phase', meaning: 'Three AC waves 120° apart. Smooth power for big loads.' },
      { term: 'Wye (Y)', meaning: 'A 3-phase system with a neutral at the centre, e.g. 208Y/120.' },
    ],
  },
  cards: [
    { id: 'three-phase.watts', type: 'number', gen: 'three-phase-watts' },
    { id: 'three-phase.1732', type: 'pick', prompt: 'The 3-phase number (square root of 3) is…', options: ['1.732', '1.414', '3.14', '2'], correct: 0 },
    { id: 'three-phase.208', type: 'pick', prompt: '208Y/120: phase to phase is…', options: ['208 V', '240 V', '120 V', '480 V'], correct: 0 },
    { id: 'three-phase.277', type: 'pick', prompt: '480Y/277: phase to neutral is…', options: ['277 V', '480 V', '120 V', '208 V'], correct: 0 },
    { id: 'three-phase.degrees', type: 'pick', prompt: 'The three phases are … apart', options: ['120°', '180°', '90°', '360°'], correct: 0 },
  ],
};
