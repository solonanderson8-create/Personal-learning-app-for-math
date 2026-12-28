// Chapter 10, section 2: how commercial wiring differs.

export const section = {
  id: 'commercial-methods',
  title: 'Commercial vs residential',
  screens: [
    {
      type: 'sort',
      prompt: 'More typical in a house or in a commercial building?',
      bins: ['House', 'Commercial'],
      items: [
        { label: 'NM-B cable in wood studs', bin: 0, why: 'NM cable is limited in many commercial buildings (334.10, 334.12).' },
        { label: 'EMT conduit and MC cable in steel studs', bin: 1, why: 'Standard commercial methods.' },
        { label: 'Plastic boxes', bin: 0, why: 'Commercial uses steel boxes.' },
        { label: 'Lights on 277 V', bin: 1, why: 'Big buildings run lighting at 277 V.' },
        { label: '3-phase panels', bin: 1, why: 'For motors and big loads.' },
        { label: 'A 200 A single-phase service', bin: 0, why: 'Typical house.' },
      ],
      explain: 'Commercial work is heavier: steel, conduit, 3-phase, and more rules about fire and egress.',
    },
    {
      type: 'choice',
      prompt: 'Commercial jobs are built from **plans (drawings)**. Who decides where the outlets go?',
      options: ['The engineer’s drawings, and the electrician follows them', 'The electrician on the day', 'The painter'],
      correct: 0,
      why: { 1: 'In houses there is more freedom. On commercial jobs you follow the plans and ask (an RFI) if something is unclear.', 2: 'No.' },
      explain: 'Reading **symbols** on drawings is a key skill. A circle with two lines = duplex outlet. An S = switch. A legend on the sheet lists them.',
    },
    {
      type: 'sort',
      prompt: 'Match the plan symbol to what it means (common symbols; check each sheet’s legend).',
      bins: ['Duplex outlet', 'Switch', 'Panel'],
      items: [
        { label: 'A circle with two short lines through it', bin: 0, why: 'Duplex receptacle.' },
        { label: 'The letter S (S3 = 3-way)', bin: 1, why: 'Switch.' },
        { label: 'A long filled rectangle against a wall', bin: 2, why: 'Panelboard.' },
      ],
      explain: 'Every drawing set has its own legend. Always read it first.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['', 'House', 'Commercial'],
      rows: [
        ['Wiring', 'NM-B cable', 'EMT, MC'],
        ['Boxes', 'Plastic', 'Steel'],
        ['Power', '120/240 V', '208Y/120, 480Y/277 V'],
        ['Guide', 'Code + owner', 'Drawings + code'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Plans (drawings)', meaning: 'Engineer’s sheets showing where everything goes. Read the legend first.' },
      { term: 'RFI', meaning: 'Request for information: asking the designer when plans are unclear.' },
      { term: 'S3', meaning: 'Plan symbol for a 3-way switch.' },
    ],
  },
  cards: [
    { id: 'commercial-methods.wiring', type: 'pick', prompt: 'Typical commercial wiring method:', options: ['EMT conduit', 'NM-B cable', 'Lamp cord', 'Cat6'], correct: 0 },
    { id: 'commercial-methods.lights', type: 'pick', prompt: 'Big commercial lighting often runs on…', options: ['277 V', '24 V', '12 V', '600 V'], correct: 0 },
    { id: 'commercial-methods.s', type: 'pick', prompt: 'On a plan, the letter S means…', options: ['Switch', 'Service', 'Smoke', 'Sink'], correct: 0 },
    { id: 'commercial-methods.legend', type: 'pick', prompt: 'Before reading a drawing, check the…', options: ['Legend', 'Last page only', 'Colour', 'Title font'], correct: 0 },
    { id: 'commercial-methods.rfi', type: 'pick', prompt: 'Plans unclear? Send an…', options: ['RFI', 'GFCI', 'AFCI', 'AWG'], correct: 0 },
  ],
};
