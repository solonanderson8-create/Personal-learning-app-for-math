// Chapter 8, section 3: required branch circuits and outlet placement.

export const section = {
  id: 'branch-rules',
  title: 'Required circuits and outlets',
  screens: [
    {
      type: 'choice',
      prompt: 'Along a wall, no point may be more than **6 feet** from an outlet. So outlets can be up to how far apart?',
      options: ['12 feet', '6 feet', '24 feet'],
      correct: 0,
      why: { 1: 'Halfway between two outlets 12 ft apart is 6 ft from each.', 2: 'The middle would be 12 ft from an outlet.' },
      explain: 'The **6/12 rule** (NEC 210.52(A)): a lamp with a 6 ft cord placed anywhere reaches an outlet. Any wall 2 ft or wider counts.',
    },
    {
      type: 'sort',
      prompt: 'Which circuits does a house need? (NEC 210.11(C), 210.52)',
      bins: ['Required', 'Not a national rule'],
      items: [
        { label: 'At least two 20 A small-appliance circuits for the kitchen counters', bin: 0, why: '210.11(C)(1).' },
        { label: 'A 20 A circuit for the laundry', bin: 0, why: '210.11(C)(2).' },
        { label: 'A 20 A circuit for bathroom outlets', bin: 0, why: '210.11(C)(3).' },
        { label: 'A separate circuit for every bedroom outlet', bin: 1, why: 'Bedrooms can share a general circuit.' },
        { label: 'An outlet outdoors at the front and back', bin: 0, why: '210.52(E): at least one at the front and one at the back, reachable from grade.' },
      ],
      explain: 'Kitchens, laundry and baths get their own 20 A circuits because those loads are heavy.',
    },
    {
      type: 'choice',
      prompt: 'Kitchen counter: no point along the wall line more than … from an outlet.',
      options: ['2 feet (outlets up to 4 ft apart)', '6 feet', '12 feet'],
      correct: 0,
      why: { 1: 'That is the room-wall rule. Counters are closer.', 2: 'Far too far.' },
      explain: 'Counters: **2/4 rule** (210.52(C)). Every counter space 12 inches or wider needs an outlet. Appliances sit all along it, so outlets are close.',
    },
    { type: 'number', prompt: 'How much current does a load draw? (120 V)', gen: 'branch-amps', explain: 'I = P ÷ V.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Place', 'Rule', 'NEC'],
      rows: [
        ['Room walls', 'Outlet within 6 ft of any point (12 ft apart)', '210.52(A)'],
        ['Kitchen counter', 'Within 2 ft (4 ft apart)', '210.52(C)'],
        ['Kitchen', '2+ 20 A small-appliance circuits', '210.11(C)(1)'],
        ['Laundry, bath', 'Their own 20 A circuits', '210.11(C)'],
        ['Outdoors', 'Front and back outlets', '210.52(E)'],
      ],
      note: 'Check your edition: these rules are long-standing but details change.',
    },
  ],
  reference: {
    formulas: [
      { name: 'Room wall outlets', formula: 'no point > 6 ft from an outlet → max 12 ft apart', example: 'NEC 210.52(A)' },
      { name: 'Counter outlets', formula: 'no point > 2 ft → max 4 ft apart', example: 'NEC 210.52(C)' },
    ],
    terms: [{ term: 'Small-appliance circuit', meaning: '20 A kitchen counter circuit: at least two required.' }],
  },
  cards: [
    { id: 'branch-rules.12', type: 'pick', prompt: 'Room wall outlets may be at most … apart', options: ['12 feet', '6 feet', '4 feet', '20 feet'], correct: 0 },
    { id: 'branch-rules.counter', type: 'pick', prompt: 'Kitchen counter outlets may be at most … apart', options: ['4 feet', '12 feet', '6 feet', '2 feet'], correct: 0 },
    { id: 'branch-rules.kitchen', type: 'pick', prompt: 'A kitchen needs at least … 20 A small-appliance circuits', options: ['2', '1', '4', '0'], correct: 0 },
    { id: 'branch-rules.bath', type: 'pick', prompt: 'Bathroom outlets need a … circuit', options: ['20 A', '15 A', '30 A', '50 A'], correct: 0 },
    { id: 'branch-rules.amps', type: 'number', gen: 'branch-amps' },
    { id: 'branch-rules.outdoor', type: 'pick', prompt: 'Outdoor outlets are required at…', options: ['Front and back', 'Front only', 'Nowhere', 'The roof'], correct: 0 },
  ],
};
