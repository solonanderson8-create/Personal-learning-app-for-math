// Chapter 11, section 2: relays and contactors.

export const section = {
  id: 'relays',
  title: 'Relays and contactors',
  screens: [
    {
      type: 'choice',
      prompt: 'A relay has a small coil and a set of contacts. When a small current flows in the coil, what happens?',
      options: ['The coil becomes a magnet and pulls the contacts closed', 'The contacts melt', 'Nothing'],
      correct: 0,
      why: { 1: 'No.', 2: 'The coil is an electromagnet.' },
      explain: 'A **small** signal switches a **big** load. Like using a light finger on a lever to open a heavy floodgate.',
    },
    {
      type: 'sort',
      prompt: 'NO or NC contacts?',
      bins: ['Normally open (NO)', 'Normally closed (NC)'],
      items: [
        { label: 'Open when the coil is off; closes when it is on', bin: 0, why: 'NO.' },
        { label: 'Closed when the coil is off; opens when it is on', bin: 1, why: 'NC.' },
        { label: 'A start button (push to make)', bin: 0, why: 'Start buttons are NO.' },
        { label: 'A stop button (push to break)', bin: 1, why: 'Stop buttons are NC, so a broken wire also stops the motor (fail-safe).' },
      ],
      explain: '"Normally" means **at rest**: no power to the coil, nobody pushing.',
    },
    {
      type: 'choice',
      prompt: 'A **contactor** is…',
      options: ['A big, heavy-duty relay for motors and large loads', 'A kind of breaker', 'A wire connector'],
      correct: 0,
      why: { 1: 'A contactor doesn’t protect: it just switches.', 2: 'No.' },
      explain: 'Contactors switch big currents (often 3-phase). Add an **overload relay** and it becomes a **motor starter**.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job'],
      rows: [
        ['Relay', 'Small coil switches contacts'],
        ['NO', 'Open at rest'],
        ['NC', 'Closed at rest'],
        ['Contactor', 'Big relay for motors'],
        ['Motor starter', 'Contactor + overload relay'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Relay', meaning: 'An electromagnet that opens or closes contacts. Small signal controls a big load.' },
      { term: 'NO / NC', meaning: 'Normally open / normally closed: the state at rest.' },
      { term: 'Contactor', meaning: 'A heavy-duty relay for motors and big loads.' },
      { term: 'Motor starter', meaning: 'A contactor plus an overload relay.' },
    ],
  },
  cards: [
    { id: 'relays.coil', type: 'pick', prompt: 'In a relay, the coil…', options: ['Becomes a magnet that moves the contacts', 'Heats the room', 'Stores charge', 'Measures volts'], correct: 0 },
    { id: 'relays.no', type: 'pick', prompt: 'NO contacts at rest are…', options: ['Open', 'Closed', 'Melted', 'Grounded'], correct: 0 },
    { id: 'relays.stop', type: 'pick', prompt: 'A stop button is usually…', options: ['Normally closed', 'Normally open', 'A fuse', 'A breaker'], correct: 0 },
    { id: 'relays.contactor', type: 'pick', prompt: 'A contactor is…', options: ['A big relay', 'A breaker', 'A wire nut', 'A meter'], correct: 0 },
    { id: 'relays.starter', type: 'pick', prompt: 'Contactor + overload relay =', options: ['Motor starter', 'GFCI', 'Transformer', 'Panel'], correct: 0 },
  ],
};
