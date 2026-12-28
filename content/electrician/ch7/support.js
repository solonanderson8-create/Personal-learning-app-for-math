// Chapter 7, section 5: supporting and protecting cable and conduit.

export const section = {
  id: 'support',
  title: 'Support and protection',
  screens: [
    {
      type: 'choice',
      prompt: 'NM cable runs along a stud. How often must it be stapled?',
      options: ['Within 12" of each box, and every 4½ feet', 'Only at the ends', 'Every inch'],
      correct: 0,
      why: { 1: 'It would sag and pull on the box.', 2: 'Overkill, and more staples mean more chances to crush it.' },
      explain: 'NEC **334.30**: within **12 inches** of a box and at least every **4½ feet**. Staples snug, not crushing the jacket.',
    },
    {
      type: 'choice',
      prompt: 'A cable passes through a hole in a stud, only ½ inch from the edge. Drywall screws will go in there. What do you add?',
      options: ['A steel nail plate over the spot', 'Nothing', 'Duct tape'],
      correct: 0,
      why: { 1: 'A screw could hit the cable: a short or a shock hidden in the wall.', 2: 'Tape stops nothing.' },
      explain: 'Holes should be at least **1¼ inches** from the stud’s edge. Closer? Cover with a **nail plate** at least 1/16" steel (NEC 300.4).',
    },
    {
      type: 'sort',
      prompt: 'EMT support (NEC 358.30). Right or wrong?',
      bins: ['Right', 'Wrong'],
      items: [
        { label: 'Strap within 3 feet of each box', bin: 0, why: 'That is the rule.' },
        { label: 'Straps every 10 feet along the run', bin: 0, why: 'At least every 10 feet.' },
        { label: 'EMT hanging loose for 15 feet', bin: 1, why: 'Too long without support.' },
        { label: 'Using the ceiling grid wires to hold conduit', bin: 1, why: 'Ceiling grid wires hold the ceiling, not your conduit. Use its own support.' },
      ],
      explain: 'Conduit is held up by its own straps and supports, not by other trades’ stuff.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['What', 'Rule', 'NEC'],
      rows: [
        ['NM cable', '12" from box, every 4½ ft', '334.30'],
        ['Holes in studs', '1¼" from edge or nail plate', '300.4'],
        ['EMT', '3 ft from box, every 10 ft', '358.30'],
      ],
      note: 'Support is about not damaging the wires, now or later.',
    },
  ],
  reference: {
    formulas: [
      { name: 'NM support', formula: 'within 12" of box · every 4½ ft', example: 'NEC 334.30' },
      { name: 'EMT support', formula: 'within 3 ft of box · every 10 ft', example: 'NEC 358.30' },
      { name: 'Stud holes', formula: '1¼" from the edge, or a nail plate', example: 'NEC 300.4' },
    ],
    terms: [{ term: 'Nail plate', meaning: 'A steel plate over a stud where a cable is close to the edge, to stop screws and nails.' }],
  },
  cards: [
    { id: 'support.nm', type: 'pick', prompt: 'NM cable must be stapled within … of a box', options: ['12 inches', '3 feet', '6 feet', '1 inch'], correct: 0 },
    { id: 'support.nm-run', type: 'pick', prompt: 'NM cable must be supported at least every…', options: ['4½ feet', '10 feet', '1 foot', '20 feet'], correct: 0 },
    { id: 'support.edge', type: 'pick', prompt: 'A hole in a stud closer than 1¼" to the edge needs…', options: ['A nail plate', 'Tape', 'Nothing', 'A bigger hole'], correct: 0 },
    { id: 'support.emt', type: 'pick', prompt: 'EMT needs a strap within … of each box', options: ['3 feet', '12 inches', '10 feet', '6 inches'], correct: 0 },
    { id: 'support.emt-run', type: 'pick', prompt: 'EMT must be supported at least every…', options: ['10 feet', '4½ feet', '20 feet', '2 feet'], correct: 0 },
  ],
};
