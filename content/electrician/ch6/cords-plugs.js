// Chapter 6, section 4: cords and plugs. NEMA shapes.

export const section = {
  id: 'cords-plugs',
  title: 'Cords and plugs (NEMA)',
  screens: [
    {
      type: 'choice',
      prompt: 'Why are plug and outlet shapes different for 120 V 15 A, 120 V 20 A and 240 V 30 A?',
      options: ['So a device can only plug into the power it is built for', 'For looks', 'To make them cheaper'],
      correct: 0,
      why: { 1: 'Shape is a safety lock, not decoration.', 2: 'It is about safety.' },
      explain: 'Like keys and locks. The **NEMA** codes (e.g. 5-15, 14-50) name each shape. A 240 V dryer plug can’t go into a 120 V outlet.',
    },
    {
      type: 'sort',
      prompt: 'Match the NEMA number to what it is.',
      bins: ['5-15', '5-20', '6-20', '14-30', '14-50'],
      items: [
        { label: 'Normal 120 V 15 A outlet (3 holes)', bin: 0, why: '5 = 120 V with ground. 15 = amps.' },
        { label: '120 V 20 A: one slot shaped like a T', bin: 1, why: 'The T-slot takes both 15 A and 20 A plugs.' },
        { label: '240 V 20 A (no neutral): air compressor, AC unit', bin: 2, why: '6 = 240 V with ground, no neutral.' },
        { label: 'Electric dryer (120/240 V, 30 A)', bin: 3, why: '14 = 120/240 V with neutral and ground.' },
        { label: 'Electric range or EV charger (120/240 V, 50 A)', bin: 4, why: '14-50.' },
      ],
      explain: 'The number before the dash is the **type** (voltage + wiring). After the dash: **amps**. An "L" in front (like L5-30) means **twist-lock**.',
    },
    {
      type: 'choice',
      prompt: 'On a 2-prong plug, one blade is wider. Which wire is it?',
      options: ['Neutral', 'Hot', 'Ground'],
      correct: 0,
      why: { 1: 'The narrow blade is hot.', 2: '2-prong plugs have no ground.' },
      explain: 'A **polarized** plug: the wide blade only fits the neutral slot. So a lamp’s switch is on the hot side and the socket shell stays neutral.',
    },
    {
      type: 'choice',
      prompt: 'A homeowner runs an extension cord through the wall to power a TV for good. OK?',
      options: ['No: cords may not replace fixed wiring or run through walls', 'Yes, if it is thick', 'Yes, with tape'],
      correct: 0,
      why: { 1: 'Size doesn’t make it allowed.', 2: 'Tape doesn’t either.' },
      explain: 'Flexible cords are for things that move or plug in. NEC **400.12** forbids them as a substitute for fixed wiring or run through walls and ceilings. The fix: add an outlet.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['NEMA', 'Use'],
      rows: [
        ['5-15', '120 V 15 A: normal outlet'],
        ['5-20', '120 V 20 A: T-slot'],
        ['6-20', '240 V 20 A, no neutral'],
        ['14-30', 'Dryer, 120/240 V 30 A'],
        ['14-50', 'Range / EV, 120/240 V 50 A'],
        ['L… ', 'Twist-lock'],
      ],
      note: 'Wide blade = neutral. Cords never replace wiring.',
    },
  ],
  reference: {
    terms: [
      { term: 'NEMA configuration', meaning: 'A code for plug/outlet shape: type-amps, e.g. 5-15. L = twist-lock.' },
      { term: 'Polarized plug', meaning: 'Wide blade = neutral, so it only goes in one way.' },
      { term: 'Flexible cord', meaning: 'For portable things. Not a substitute for fixed wiring (NEC 400.12).' },
    ],
    formulas: [{ name: 'Read a NEMA code', formula: 'type - amps (5 = 120 V, 6 = 240 V, 14 = 120/240 V with neutral)', example: '14-50 = 120/240 V, 50 A' }],
  },
  cards: [
    { id: 'cords-plugs.515', type: 'pick', prompt: 'A normal 120 V 15 A outlet is NEMA…', options: ['5-15', '6-20', '14-50', 'L5-30'], correct: 0 },
    { id: 'cords-plugs.t', type: 'pick', prompt: 'A T-shaped slot means the outlet is…', options: ['20 A', '15 A', '240 V', 'Twist-lock'], correct: 0 },
    { id: 'cords-plugs.dryer', type: 'pick', prompt: 'A dryer outlet is usually…', options: ['14-30', '5-15', '6-20', '5-20'], correct: 0 },
    { id: 'cords-plugs.wide', type: 'pick', prompt: 'The wide blade of a polarized plug is…', options: ['Neutral', 'Hot', 'Ground', 'Either'], correct: 0 },
    { id: 'cords-plugs.L', type: 'pick', prompt: 'An L in a NEMA code (L5-30) means…', options: ['Twist-lock', 'Low voltage', 'Light', 'Left'], correct: 0 },
    { id: 'cords-plugs.wall', type: 'pick', prompt: 'An extension cord run through a wall is…', options: ['Not allowed', 'Fine', 'Required', 'OK if taped'], correct: 0 },
    { id: 'cords-plugs.nema', type: 'type', prompt: 'Plug and outlet shapes are named by … codes (4 letters)', answer: 'NEMA' },
  ],
};
