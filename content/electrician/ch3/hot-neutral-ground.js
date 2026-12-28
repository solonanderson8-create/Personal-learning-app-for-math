// Chapter 3, section 6: hot, neutral and ground in a house circuit.

export const section = {
  id: 'hot-neutral-ground',
  title: 'Hot, neutral, ground',
  screens: [
    {
      type: 'choice',
      prompt: 'A house outlet has 3 holes. A battery has 2 ends (+ and −). Which outlet wires make the **loop**?',
      options: ['Hot and neutral', 'Hot and ground', 'Neutral and ground'],
      correct: 0,
      why: { 1: 'Ground is not meant to carry current in normal use. It is a safety path.', 2: 'Neither one carries the push.' },
      explain: '**Hot** brings the push from the panel. **Neutral** is the path back. Together they make the circuit. **Ground** is a spare safety path that normally carries nothing.',
    },
    {
      type: 'sort',
      prompt: 'Match the usual US wire colours to their job.',
      bins: ['Hot', 'Neutral', 'Ground'],
      items: [
        { label: 'Black', bin: 0, why: 'Black is the usual hot.' },
        { label: 'Red', bin: 0, why: 'Red is a second hot (240 V circuits, 3-way switches).' },
        { label: 'White', bin: 1, why: 'White (or gray) is the neutral.' },
        { label: 'Gray', bin: 1, why: 'Gray can also be a neutral.' },
        { label: 'Bare copper', bin: 2, why: 'Bare copper is ground.' },
        { label: 'Green', bin: 2, why: 'Green (or green with yellow stripe) is ground.' },
      ],
      explain: 'The NEC sets white/gray for neutral (Article 200) and green/bare for ground (Article 250). Hot can be any other colour. **Never trust colour alone: test it.** Old houses and DIY work break the rules.',
    },
    {
      type: 'choice',
      prompt: 'Measuring an outlet (by a pro, with the right meter): hot to neutral reads about…',
      options: ['120 V', '0 V', '12 V'],
      correct: 0,
      why: { 1: 'That is neutral to ground: both are tied together at the panel.', 2: '12 V is a car battery.' },
      explain: 'Hot to neutral ≈ **120 V**. Hot to ground ≈ **120 V**. Neutral to ground ≈ **0 V**. (You learn this here. You do NOT test outlets at home in this course.)',
    },
    {
      type: 'choice',
      prompt: 'If neutral and ground both read 0 V, why have both?',
      options: ['Neutral carries the normal return current; ground only carries current when something goes wrong', 'They are the same wire twice', 'Ground is for lightning only'],
      correct: 0,
      why: { 1: 'They join at only one place (the main panel). Everywhere else they are kept apart.', 2: 'Lightning protection is something else.' },
      explain: 'Neutral is the **return lane** that is busy all day. Ground is the **emergency lane**: empty, until a fault. They are joined (bonded) only at the main service panel.',
    },
    {
      type: 'choice',
      prompt: 'A metal toaster case. Why connect it to the ground wire?',
      options: ['If a hot wire touches the case, current rushes down the ground and trips the breaker', 'It makes toast faster', 'To keep the toaster cool'],
      correct: 0,
      why: { 1: 'Grounding has nothing to do with heat.', 2: 'Grounding doesn’t cool anything.' },
      explain: 'Without ground, the case would sit at 120 V, waiting for a hand. With ground, a fault becomes a **short to ground**: big current, breaker trips, case stays safe.',
    },
    {
      type: 'order',
      prompt: 'Follow the current on a normal day. Tap in order.',
      items: [
        { label: 'Panel breaker', why: 'It starts at the panel, through the breaker.' },
        { label: 'Hot wire (black)', why: 'From the breaker, along the hot.' },
        { label: 'The load (a lamp)', why: 'The hot feeds the load.' },
        { label: 'Neutral wire (white)', why: 'After the load, back on the neutral.' },
        { label: 'Neutral bar in the panel', why: 'The neutral ends at the neutral bar.' },
      ],
      explain: 'Out on the hot, through the load, back on the neutral. Ground stayed empty: no fault.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Wire', 'Usual colour', 'Job'],
      rows: [
        ['Hot', 'Black (red, others)', 'Brings the push from the panel'],
        ['Neutral', 'White or gray', 'Normal return path'],
        ['Ground', 'Green or bare', 'Emergency path for faults'],
      ],
      note: 'Colours can lie. Always test before you touch.',
    },
  ],
  reference: {
    terms: [
      { term: 'Hot', meaning: 'Brings the push from the panel. Usually black or red. About 120 V to ground.' },
      { term: 'Neutral', meaning: 'The normal return path. White or gray. Near 0 V to ground.' },
      { term: 'Ground (equipment grounding conductor)', meaning: 'Green or bare. Carries current only during a fault, so the breaker trips.' },
      { term: 'Bonding', meaning: 'Joining neutral and ground. Done at only one place: the main service panel.' },
    ],
    formulas: [
      { name: 'Outlet readings (by a pro)', formula: 'H–N ≈ 120 V · H–G ≈ 120 V · N–G ≈ 0 V', example: 'A big N–G reading means a problem.' },
    ],
  },
  cards: [
    { id: 'hot-neutral-ground.neutral-colour', type: 'pick', prompt: 'The neutral wire is usually…', options: ['White or gray', 'Black', 'Green', 'Red'], correct: 0 },
    { id: 'hot-neutral-ground.ground-colour', type: 'pick', prompt: 'The ground wire is…', options: ['Green or bare', 'White', 'Black', 'Blue'], correct: 0 },
    { id: 'hot-neutral-ground.hot-colour', type: 'pick', prompt: 'The usual hot wire colour is…', options: ['Black', 'White', 'Green', 'Bare'], correct: 0 },
    { id: 'hot-neutral-ground.loop', type: 'pick', prompt: 'In normal use, the current loop is…', options: ['Hot and neutral', 'Hot and ground', 'Neutral and ground', 'Ground only'], correct: 0 },
    { id: 'hot-neutral-ground.ground-job', type: 'pick', prompt: 'The ground wire carries current…', options: ['Only during a fault', 'All the time', 'Only at night', 'Never, it is decoration'], correct: 0 },
    { id: 'hot-neutral-ground.hn', type: 'pick', prompt: 'Hot to neutral at a US outlet reads about…', options: ['120 V', '0 V', '12 V', '480 V'], correct: 0 },
    { id: 'hot-neutral-ground.bond', type: 'pick', prompt: 'Neutral and ground are joined (bonded)…', options: ['Only at the main service panel', 'In every outlet', 'Nowhere', 'In every switch'], correct: 0 },
    { id: 'hot-neutral-ground.word', type: 'type', prompt: 'The wire that brings the push from the panel is the …', answer: 'hot' },
  ],
};
