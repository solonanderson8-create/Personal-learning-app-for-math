// Chapter 3, section 7: ground faults. Current leaving its loop through ground (or a person).

export const section = {
  id: 'ground-faults',
  title: 'Ground faults',
  screens: [
    {
      type: 'choice',
      prompt: 'Current should go out on the hot and come back on the neutral. A **ground fault** is when some current…',
      options: ['Leaks out another way to ground: metal, water, a person', 'Goes faster', 'Stops completely'],
      correct: 0,
      why: { 1: 'Speed isn’t the problem. Where it goes is.', 2: 'Stopping is an open, not a fault.' },
      explain: 'Like a leak in a garden hose: some water never reaches the end. In a ground fault, current takes a path to **earth** that it shouldn’t.',
    },
    {
      type: 'goal',
      prompt: 'Show a ground fault: put a hand on the hot side of this circuit.',
      visual: { kind: 'circuit', layout: 'parallel', n: 2, closed: true, breaker: 1.5, unlock: ['leak'] },
      target: { leak: true },
      explain: 'The bulbs stay lit and the **breaker doesn’t trip**. A few thousandths of an amp through a person can kill, but a breaker waits for far more (this toy one 1.5 A, a house one 15 A).',
    },
    {
      type: 'choice',
      prompt: 'Why can’t a 15 A breaker protect a person from shock?',
      options: ['About 50 mA can stop a heart; 15 A is 300 times more', 'Breakers only work on Sundays', 'People have too much resistance'],
      correct: 0,
      why: { 1: 'Breakers work all the time. They just guard the wire, not you.', 2: 'Wet skin can drop resistance a lot (Chapter 2).' },
      explain: 'A breaker guards the **wire** from fire. For people, you need a device that notices tiny leaks: the **GFCI** (Chapter 4).',
    },
    {
      type: 'goal',
      prompt: 'Same leak, but this circuit has a **GFCI**. Put the hand on the hot side.',
      visual: { kind: 'circuit', layout: 'parallel', n: 2, closed: true, gfci: true, unlock: ['leak'] },
      target: { gfciTripped: true },
      explain: 'The GFCI compares hot and neutral. Out ≠ back means a leak, so it cuts power in about **1/40 of a second**, at around **5 mA**.',
    },
    {
      type: 'sort',
      prompt: 'Ground fault, or not?',
      bins: ['Ground fault', 'Not a ground fault'],
      items: [
        { label: 'Hair dryer falls in a sink of water', bin: 0, why: 'Current leaks through the water to ground.' },
        { label: 'Hot wire rubs through and touches a metal box', bin: 0, why: 'Hot to grounded metal: a ground fault.' },
        { label: 'Too many heaters on one circuit', bin: 1, why: 'That is an overload: all current still comes back.' },
        { label: 'A switch turned off', bin: 1, why: 'That is an open.' },
        { label: 'Someone touches a bare hot wire while standing on wet ground', bin: 0, why: 'Current goes through them to earth.' },
      ],
      explain: 'The test: does all the current come back on the neutral? If some escapes to ground, it is a ground fault.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Fault', 'Where the current goes', 'What stops it'],
      rows: [
        ['Short (hot to neutral)', 'Skips the load', 'Breaker (fast)'],
        ['Ground fault, big (hot to grounded metal)', 'Down the ground wire', 'Breaker'],
        ['Ground fault, small (through a person)', 'Through you to earth', 'GFCI (about 5 mA)'],
        ['Overload', 'Normal path, too much', 'Breaker (slow)'],
      ],
      note: 'Breakers protect wire. GFCIs protect people.',
    },
  ],
  reference: {
    terms: [
      { term: 'Ground fault', meaning: 'Current escaping its loop to ground: through metal, water or a person.' },
      { term: 'GFCI', meaning: 'Ground-fault circuit interrupter. Trips at about 5 mA of leak in about 1/40 s. Protects people.' },
      { term: 'Imbalance', meaning: 'Hot current ≠ neutral current. The missing part is leaking somewhere.' },
    ],
    formulas: [
      { name: 'Leak check (what a GFCI does)', formula: 'leak = hot amps − neutral amps', example: '5.000 A out − 4.995 A back = 5 mA leaking: trip' },
    ],
  },
  cards: [
    { id: 'ground-faults.what', type: 'pick', prompt: 'A ground fault is current that…', options: ['Escapes to ground another way', 'Goes too fast', 'Stops', 'Comes back on neutral'], correct: 0 },
    { id: 'ground-faults.breaker', type: 'pick', prompt: 'A 15 A breaker protects…', options: ['The wire, not people', 'People from any shock', 'Only motors', 'Nothing'], correct: 0 },
    { id: 'ground-faults.gfci-ma', type: 'pick', prompt: 'A GFCI trips at about…', options: ['5 mA of leak', '15 A', '1 A', '100 A'], correct: 0 },
    { id: 'ground-faults.gfci-how', type: 'pick', prompt: 'A GFCI knows there is a leak because…', options: ['Hot and neutral currents don’t match', 'The voltage goes up', 'It gets hot', 'A light turns on'], correct: 0 },
    { id: 'ground-faults.letters', type: 'type', prompt: 'The device that protects people from ground faults (4 letters):', answer: 'GFCI' },
    { id: 'ground-faults.sink', type: 'pick', prompt: 'A hair dryer in a sink of water is…', options: ['A ground fault', 'An overload', 'An open', 'A series circuit'], correct: 0 },
  ],
};
