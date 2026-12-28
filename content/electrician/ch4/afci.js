// Chapter 4, section 6: AFCI. Catches arcing that starts fires.

export const section = {
  id: 'afci',
  title: 'AFCI',
  screens: [
    {
      type: 'choice',
      prompt: 'A lamp cord is crushed under a bed leg. Inside, the copper is half broken and **sparks** a little. Will a normal breaker trip?',
      options: ['Probably not: the current is normal, but the sparks can start a fire', 'Yes, at once', 'Yes, after a day'],
      correct: 0,
      why: { 1: 'The sparking doesn’t make the current big, so the breaker sees nothing wrong.', 2: 'There is no slow build-up for it to notice.' },
      explain: 'That spark is an **arc**. Arcs are hot (thousands of degrees) and start house fires, often hidden in walls or under furniture.',
    },
    {
      type: 'choice',
      prompt: 'An **AFCI** (arc-fault circuit interrupter) listens to the current for…',
      options: ['The ragged pattern that arcs make', 'Leaks to ground only', 'Low voltage'],
      correct: 0,
      why: { 1: 'That is mostly a GFCI’s job (though many AFCIs also catch some ground faults).', 2: 'Voltage isn’t its signal.' },
      explain: 'Normal current is a smooth wave. An arc makes it **crackly**, like static on a radio. The AFCI’s electronics recognise that and trip.',
    },
    {
      type: 'sort',
      prompt: 'Which protector for which danger?',
      bins: ['Breaker', 'GFCI', 'AFCI'],
      items: [
        { label: 'Too many heaters on one circuit', bin: 0, why: 'Overload: the breaker’s heat strip.' },
        { label: 'Hand touches a hot wire in the bathroom', bin: 1, why: 'Current through a person: GFCI.' },
        { label: 'Loose wire sparking behind an outlet', bin: 2, why: 'Arcing: AFCI.' },
        { label: 'Nail through a cable: hot hits neutral', bin: 0, why: 'Short: magnetic trip.' },
        { label: 'Chewed lamp cord crackling in a bedroom', bin: 2, why: 'Arcing: AFCI.' },
      ],
      explain: '**Breaker: wire. GFCI: people. AFCI: fire from arcs.** A **dual-function** breaker does GFCI + AFCI in one.',
    },
    {
      type: 'choice',
      prompt: 'Where does a house usually need AFCI? (NEC 210.12)',
      options: ['Most living areas: bedrooms, living rooms, hallways, kitchens, laundry', 'Only outdoors', 'Only the garage'],
      correct: 0,
      why: { 1: 'Outdoors is mostly about GFCI.', 2: 'Garages are mostly GFCI too.' },
      explain: 'AFCI covers most rooms where people live and sleep. The exact list depends on the code edition, so check 210.12 in your book (Maine 2023, Montana 2020).',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Device', 'Protects against', 'Typical place'],
      rows: [
        ['Breaker / fuse', 'Overloads and shorts (wire)', 'Every circuit'],
        ['GFCI', 'Shock (people)', 'Near water or ground'],
        ['AFCI', 'Arcing fires', 'Living areas, bedrooms'],
        ['Dual-function', 'GFCI + AFCI', 'Kitchens, laundry'],
      ],
      note: 'Breaker: wire. GFCI: people. AFCI: fire.',
    },
  ],
  reference: {
    terms: [
      { term: 'Arc', meaning: 'Current jumping a gap as a spark. Very hot: starts fires.' },
      { term: 'AFCI', meaning: 'Arc-fault circuit interrupter. Trips on the crackly current pattern of arcs.' },
      { term: 'Dual-function breaker', meaning: 'One breaker that does both AFCI and GFCI.' },
    ],
    steps: [{ title: 'Pick the protector', steps: ['Every circuit: breaker sized to the wire', 'Near water or ground: add GFCI (210.8)', 'Living areas: add AFCI (210.12)', 'Both needed: a dual-function device'] }],
  },
  cards: [
    { id: 'afci.what', type: 'pick', prompt: 'An AFCI protects against…', options: ['Arcing fires', 'Shock', 'Low voltage', 'Lightning'], correct: 0 },
    { id: 'afci.where', type: 'pick', prompt: 'AFCI is usually required in…', options: ['Bedrooms', 'Only outdoors', 'Only garages', 'Nowhere'], correct: 0 },
    { id: 'afci.breaker', type: 'pick', prompt: 'Why can’t a normal breaker catch a small arc?', options: ['The current stays normal', 'Arcs are cold', 'Arcs are DC', 'It is too fast'], correct: 0 },
    { id: 'afci.dual', type: 'pick', prompt: 'A dual-function breaker gives…', options: ['AFCI + GFCI', 'Two hots', 'Two fuses', '240 V'], correct: 0 },
    { id: 'afci.match', type: 'pick', prompt: 'GFCI protects people. AFCI protects against…', options: ['Fire', 'Overload', 'Theft', 'Rust'], correct: 0 },
    { id: 'afci.word', type: 'type', prompt: 'A spark of current jumping a gap is an …', answer: 'arc' },
  ],
};
