// Chapter 6, section 1: wire and cable types.

export const section = {
  id: 'wire-types',
  title: 'Wire and cable types',
  screens: [
    {
      type: 'choice',
      prompt: 'A single drinking straw, and a bundle of straws in a plastic bag. Which is a **cable**?',
      options: ['The bundle in the bag', 'The single straw'],
      correct: 0,
      why: { 1: 'One insulated wire on its own is a **conductor** (a "wire").' },
      explain: 'A **conductor** is one wire. A **cable** is two or more conductors wrapped together in one outer jacket, like your bundle of straws.',
    },
    {
      type: 'choice',
      prompt: 'Solid wire is one thick strand. Stranded wire is many thin strands twisted. Which bends more easily, over and over?',
      options: ['Stranded', 'Solid'],
      correct: 0,
      why: { 1: 'Bend a coat hanger back and forth and it snaps. Solid wire is the same.' },
      explain: '**Stranded** for things that move or need pulling through conduit (cords, big sizes). **Solid** for house wiring in walls (holds its shape under a screw).',
    },
    {
      type: 'sort',
      prompt: 'Match the common type to where it is used.',
      bins: ['Inside walls of a house', 'In conduit', 'Buried or wet'],
      items: [
        { label: 'NM-B ("Romex"): plastic-jacketed cable', bin: 0, why: 'NM = non-metallic. Dry locations inside houses.' },
        { label: 'THHN / THWN-2 single wires', bin: 1, why: 'Single conductors pulled through conduit.' },
        { label: 'UF-B: gray, solid plastic cable', bin: 2, why: 'UF = underground feeder. Can be buried.' },
        { label: 'MC: metal-clad armored cable', bin: 0, why: 'Common in walls of commercial buildings, sometimes homes.' },
      ],
      explain: 'The letters on the jacket tell you where it may go. **Never bury NM-B** or use it outdoors: its paper and jacket aren’t made for wet.',
    },
    {
      type: 'choice',
      prompt: 'The jacket says **THWN-2**. What does the **W** mean?',
      options: ['Rated for wet locations', 'White', 'Wide'],
      correct: 0,
      why: { 1: 'Colour is separate from the letters.', 2: 'Size is the AWG number.' },
      explain: 'T = thermoplastic, H = heat resistant (HH = higher), **W = wet**, N = nylon outer coat. "-2" = 90 °C wet or dry.',
    },
    {
      type: 'choice',
      prompt: 'Copper or aluminum: which needs connectors marked **AL/CU** (or CO/ALR)?',
      options: ['Aluminum', 'Copper', 'Neither'],
      correct: 0,
      why: { 1: 'Most connectors are made for copper already.', 2: 'Aluminum does need special parts.' },
      explain: 'Aluminum grows more when warm and forms an oxide layer. Wrong connectors loosen, heat up and can start fires. Big service cables are often aluminum; small house circuits are copper.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Type', 'What', 'Where'],
      rows: [
        ['NM-B', 'Plastic-jacketed cable', 'Dry, inside houses'],
        ['UF-B', 'Solid-filled cable', 'Buried, wet'],
        ['THHN/THWN-2', 'Single wires', 'In conduit'],
        ['MC', 'Metal-armored cable', 'Walls, commercial'],
      ],
      note: 'Conductor = one wire. Cable = several in a jacket.',
    },
  ],
  reference: {
    terms: [
      { term: 'Conductor', meaning: 'One wire that carries current.' },
      { term: 'Cable', meaning: 'Two or more conductors in one outer jacket.' },
      { term: 'NM-B', meaning: 'Non-metallic sheathed cable ("Romex"). Dry indoor locations.' },
      { term: 'UF-B', meaning: 'Underground feeder cable. Can be buried.' },
      { term: 'THHN / THWN-2', meaning: 'Single insulated wires for conduit. W = wet rated.' },
      { term: 'MC cable', meaning: 'Metal-clad (armored) cable.' },
      { term: 'Stranded vs solid', meaning: 'Stranded bends and pulls easily; solid holds its shape under screws.' },
    ],
  },
  cards: [
    { id: 'wire-types.cable', type: 'pick', prompt: 'A cable is…', options: ['Two or more conductors in one jacket', 'One bare wire', 'A plug', 'A breaker'], correct: 0 },
    { id: 'wire-types.nm', type: 'pick', prompt: 'NM-B cable is for…', options: ['Dry locations inside houses', 'Burying', 'Wet outdoor runs', 'Inside conduit underground'], correct: 0 },
    { id: 'wire-types.uf', type: 'pick', prompt: 'Which cable can be buried?', options: ['UF-B', 'NM-B', 'Lamp cord', 'Cat6'], correct: 0 },
    { id: 'wire-types.w', type: 'pick', prompt: 'In THWN, the W means…', options: ['Wet locations', 'White', 'Wide', 'Wire'], correct: 0 },
    { id: 'wire-types.stranded', type: 'pick', prompt: 'Stranded wire is better when…', options: ['It must bend or be pulled', 'It goes under a screw', 'It is buried bare', 'It is a ground'], correct: 0 },
    { id: 'wire-types.al', type: 'pick', prompt: 'Aluminum wire needs connectors marked…', options: ['AL/CU', 'CU only', 'UL', 'GFCI'], correct: 0 },
    { id: 'wire-types.romex', type: 'type', prompt: 'NM-B cable is often called by the brand name …', answer: 'Romex' },
  ],
};
