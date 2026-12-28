// Chapter 8, section 2: inside the panel. Bus bars, main vs subpanel, neutral and ground.

export const section = {
  id: 'panel',
  title: 'Inside the panel',
  screens: [
    {
      type: 'choice',
      prompt: 'Breakers snap onto metal strips called **bus bars**. A single-pole breaker touches one bus. What does a double-pole (240 V) breaker touch?',
      options: ['Both hot buses', 'One hot and the neutral', 'The ground bar'],
      correct: 0,
      why: { 1: 'Breakers don’t clip onto the neutral bar.', 2: 'Never.' },
      explain: 'The buses alternate down the panel. A two-space breaker spans both, so it gets **240 V**. Like a two-hand valve on two pipes.',
    },
    {
      type: 'choice',
      prompt: 'In the **main** panel (the service), neutrals and grounds are joined by a…',
      options: ['Main bonding jumper', 'GFCI', 'Fuse'],
      correct: 0,
      why: { 1: 'A GFCI is a device on a circuit.', 2: 'No.' },
      explain: 'At the service **only**, neutral and ground are bonded (NEC 250.24). This gives a fault a low-resistance path back, so the breaker trips.',
    },
    {
      type: 'choice',
      prompt: 'In a **subpanel** (fed from the main), should neutral and ground be joined?',
      options: ['No: keep them on separate bars', 'Yes, like the main', 'It doesn’t matter'],
      correct: 0,
      why: { 1: 'Then normal neutral current would flow on grounds and metal parts.', 2: 'It matters a lot.' },
      explain: 'Bond **once**, at the service. In a subpanel: neutrals on an isolated bar, grounds on a bonded ground bar, feed with **4 wires** (2 hots, neutral, ground). (NEC 250.142, 250.32.)',
    },
    {
      type: 'sort',
      prompt: 'Panel safety: OK or not?',
      bins: ['OK', 'Not OK'],
      items: [
        { label: 'Every breaker labelled in the directory', bin: 0, why: 'Required (408.4): so anyone can find the right circuit.' },
        { label: '3 feet of clear space in front of the panel', bin: 0, why: 'Working space (110.26).' },
        { label: 'Panel inside a clothes closet', bin: 1, why: 'Not allowed near easily ignited material (240.24(D)).' },
        { label: 'Open breaker spaces left uncovered', bin: 1, why: 'Live parts showing. Use filler plates.' },
      ],
      explain: 'You won’t open a panel in this course. But you should know what a good one looks like.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Thing', 'Rule'],
      rows: [
        ['Double-pole breaker', 'Both buses = 240 V'],
        ['Main panel', 'Neutral and ground bonded (once)'],
        ['Subpanel', 'Neutral and ground separate, 4-wire feed'],
        ['Working space', '3 ft clear in front (110.26)'],
        ['Directory', 'Every circuit labelled (408.4)'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Bus bar', meaning: 'Metal strip in a panel that breakers snap onto.' },
      { term: 'Main bonding jumper', meaning: 'Joins neutral and ground at the service only.' },
      { term: 'Subpanel', meaning: 'A panel fed from another panel. Neutral and ground kept apart.' },
      { term: 'Working space', meaning: 'Clear space in front of panels: usually 3 ft deep (110.26).' },
    ],
  },
  cards: [
    { id: 'panel.double', type: 'pick', prompt: 'A double-pole breaker gives…', options: ['240 V', '120 V', '480 V', '24 V'], correct: 0 },
    { id: 'panel.bond', type: 'pick', prompt: 'Neutral and ground are bonded…', options: ['At the service only', 'In every panel', 'In every box', 'Never'], correct: 0 },
    { id: 'panel.sub', type: 'pick', prompt: 'In a subpanel, neutral and ground are…', options: ['Kept separate', 'Bonded', 'Not used', 'Twisted together'], correct: 0 },
    { id: 'panel.space', type: 'pick', prompt: 'Working space in front of a panel is usually…', options: ['3 feet', '1 foot', '10 feet', '6 inches'], correct: 0 },
    { id: 'panel.closet', type: 'pick', prompt: 'A panel in a clothes closet is…', options: ['Not allowed', 'Required', 'Fine', 'Best'], correct: 0 },
    { id: 'panel.bus', type: 'type', prompt: 'Breakers snap onto the … bar', answer: 'bus' },
  ],
};
