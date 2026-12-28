// Chapter 11, section 3: the start-stop (3-wire) control circuit.

export const section = {
  id: 'start-stop',
  title: 'Start-stop control',
  screens: [
    {
      type: 'choice',
      prompt: 'You press START and let go. The button springs back open. How does the motor keep running?',
      options: ['A contact on the contactor holds the circuit closed (a "seal-in")', 'It doesn’t', 'The start button stays stuck'],
      correct: 0,
      why: { 1: 'It does, in a 3-wire circuit.', 2: 'Start buttons spring back.' },
      explain: 'An extra NO contact on the contactor is wired **beside** the start button. Once the coil pulls in, that contact closes and keeps the coil on. Like holding a door with your foot after the button opened it.',
    },
    {
      type: 'order',
      prompt: 'Trace the start-stop circuit. Tap in order.',
      items: [
        { label: 'Press START: current flows through STOP (NC) and START to the coil', why: 'STOP is closed at rest.' },
        { label: 'The coil pulls in the contactor: the motor runs', why: 'Main contacts close.' },
        { label: 'The seal-in contact closes beside START', why: 'Now START can be let go.' },
        { label: 'Press STOP: the circuit breaks, the coil drops out', why: 'The seal-in opens too.' },
        { label: 'The motor stays off until START is pressed again', why: 'Safe: no surprise restart.' },
      ],
      explain: 'This is the most common control circuit in the trade. A power cut also drops the coil, so the motor won’t restart by itself when power returns.',
    },
    {
      type: 'choice',
      prompt: 'Why is that "no surprise restart" important?',
      options: ['Someone might have their hands in the machine', 'It saves power', 'It sounds nicer'],
      correct: 0,
      why: { 1: 'Safety is the reason.', 2: 'No.' },
      explain: 'A machine that restarts by itself after a power cut can hurt someone. The 3-wire circuit gives **low-voltage protection**.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job'],
      rows: [
        ['STOP (NC)', 'Breaks the circuit'],
        ['START (NO)', 'Starts the coil'],
        ['Seal-in contact', 'Holds the coil on after START is released'],
        ['Power cut', 'Coil drops: no surprise restart'],
      ],
    },
  ],
  reference: {
    steps: [{ title: 'Start-stop (3-wire) control', steps: ['STOP (NC) in series first', 'START (NO) after it', 'Seal-in NO contact in parallel with START', 'Then the coil', 'Overload contact in series to drop the coil on overload'] }],
    terms: [
      { term: 'Seal-in (holding) contact', meaning: 'A contactor contact wired beside START that keeps the coil on.' },
      { term: '3-wire control', meaning: 'Start-stop with a seal-in. Stays off after a power cut.' },
      { term: 'Low-voltage protection', meaning: 'The motor won’t restart by itself when power returns.' },
    ],
  },
  cards: [
    { id: 'start-stop.seal', type: 'pick', prompt: 'What keeps the motor running after START is released?', options: ['The seal-in contact', 'The fuse', 'The ground', 'Nothing'], correct: 0 },
    { id: 'start-stop.parallel', type: 'pick', prompt: 'The seal-in contact is wired … with START', options: ['In parallel', 'In series', 'Nowhere', 'To ground'], correct: 0 },
    { id: 'start-stop.power', type: 'pick', prompt: 'After a power cut, a 3-wire motor circuit…', options: ['Stays off until START', 'Restarts by itself', 'Burns out', 'Trips the main'], correct: 0 },
    { id: 'start-stop.why', type: 'pick', prompt: 'No surprise restart protects…', options: ['People', 'Paint', 'Wire colour', 'The meter'], correct: 0 },
  ],
};
