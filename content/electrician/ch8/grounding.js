// Chapter 8, section 5: grounding electrodes and bonding.

export const section = {
  id: 'grounding',
  title: 'Grounding and bonding',
  screens: [
    {
      type: 'choice',
      prompt: 'Two different jobs: **grounding** connects the system to the earth. **Bonding** connects metal parts together. Which one makes a breaker trip on a fault?',
      options: ['Bonding (a low-resistance path back to the source)', 'Grounding to the earth'],
      correct: 0,
      why: { 1: 'The earth is a poor conductor. A ground rod alone may let only a few amps flow: not enough to trip a 20 A breaker.' },
      explain: 'Bonding gives the fault a **highway back** to the panel, so lots of current flows and the breaker trips. Earth grounding helps with lightning and surges.',
    },
    {
      type: 'sort',
      prompt: 'Which can be a grounding electrode? (NEC 250.52)',
      bins: ['Electrode', 'Not an electrode'],
      items: [
        { label: 'Ground rod, 8 ft long, driven in the earth', bin: 0, why: 'The classic.' },
        { label: 'Concrete-encased electrode ("Ufer"): rebar in the footing', bin: 0, why: 'Very good, and required to be used if present.' },
        { label: 'Metal underground water pipe (10 ft or more in the earth)', bin: 0, why: 'Yes, but it must be supplemented by another electrode.' },
        { label: 'A gas pipe', bin: 1, why: 'Never use gas piping as an electrode (250.52(B)).' },
        { label: 'A plastic water pipe', bin: 1, why: 'Plastic doesn’t conduct.' },
      ],
      explain: 'All electrodes present are tied together into one **grounding electrode system**.',
    },
    {
      type: 'choice',
      prompt: 'A single ground rod usually needs a second one. How far apart, at least?',
      options: ['6 feet', '6 inches', '60 feet'],
      correct: 0,
      why: { 1: 'Too close: they share the same patch of soil.', 2: 'Much more than needed.' },
      explain: 'Unless one rod tests at 25 ohms or less, add a second rod **at least 6 ft** away (250.53).',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Word', 'Means'],
      rows: [
        ['Grounding', 'Connect to earth (lightning, surges)'],
        ['Bonding', 'Connect metal together → path to trip the breaker'],
        ['Electrodes', 'Rods, rebar (Ufer), metal water pipe'],
        ['Two rods', '6 ft apart, unless one is ≤ 25 Ω'],
      ],
      note: 'NEC Article 250. The earth does not trip breakers.',
    },
  ],
  reference: {
    terms: [
      { term: 'Grounding', meaning: 'Connecting the electrical system to the earth.' },
      { term: 'Bonding', meaning: 'Joining metal parts so a fault has a low-resistance path back and trips the breaker.' },
      { term: 'Grounding electrode', meaning: 'A rod, rebar or pipe that connects to the earth (250.52).' },
      { term: 'Ufer ground', meaning: 'A concrete-encased electrode: rebar in the footing.' },
    ],
  },
  cards: [
    { id: 'grounding.trip', type: 'pick', prompt: 'What makes a breaker trip on a ground fault?', options: ['Bonding back to the panel', 'The earth', 'A ground rod alone', 'Plastic pipe'], correct: 0 },
    { id: 'grounding.gas', type: 'pick', prompt: 'Can a gas pipe be a grounding electrode?', options: ['Never', 'Yes', 'If it is long', 'Only outdoors'], correct: 0 },
    { id: 'grounding.rods', type: 'pick', prompt: 'Two ground rods must be at least … apart', options: ['6 feet', '6 inches', '1 foot', '60 feet'], correct: 0 },
    { id: 'grounding.ufer', type: 'pick', prompt: 'A Ufer ground is…', options: ['Rebar in the concrete footing', 'A water heater', 'A breaker', 'A wire nut'], correct: 0 },
    { id: 'grounding.article', type: 'pick', prompt: 'NEC article for grounding and bonding:', options: ['250', '210', '230', '300'], correct: 0 },
    { id: 'grounding.rod-len', type: 'pick', prompt: 'A ground rod is usually … long', options: ['8 feet', '2 feet', '20 feet', '6 inches'], correct: 0 },
  ],
};
