// Chapter 13, section 1: what a PLC is.

export const section = {
  id: 'plc-basics',
  title: 'What a PLC does',
  screens: [
    {
      type: 'choice',
      prompt: 'A **PLC** (programmable logic controller) replaces a wall of relays. What is it?',
      options: ['A tough small computer that reads inputs and switches outputs by a program', 'A breaker', 'A transformer'],
      correct: 0,
      why: { 1: 'It doesn’t protect circuits.', 2: 'It doesn’t change voltage.' },
      explain: 'Like a factory foreman: watches sensors (inputs), decides by the rulebook (program), tells machines what to do (outputs).',
    },
    {
      type: 'sort',
      prompt: 'Input or output?',
      bins: ['Input (PLC reads)', 'Output (PLC drives)'],
      items: [
        { label: 'Push button', bin: 0, why: 'A person tells the PLC something.' },
        { label: 'Limit switch on a door', bin: 0, why: 'Senses position.' },
        { label: 'Proximity sensor', bin: 0, why: 'Senses an object.' },
        { label: 'Contactor coil for a motor', bin: 1, why: 'The PLC turns it on.' },
        { label: 'Warning light', bin: 1, why: 'The PLC lights it.' },
      ],
      explain: 'Inputs tell. Outputs act.',
    },
    {
      type: 'order',
      prompt: 'A PLC runs in a loop called a **scan**. Tap the steps in order.',
      items: [
        { label: 'Read all inputs', why: 'First, look.' },
        { label: 'Run the program', why: 'Then think.' },
        { label: 'Update all outputs', why: 'Then act.' },
        { label: 'Repeat (many times a second)', why: 'Over and over.' },
      ],
      explain: 'Read → think → act → repeat. A scan usually takes a few milliseconds.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job'],
      rows: [
        ['Inputs', 'Buttons, switches, sensors'],
        ['Program', 'The rules'],
        ['Outputs', 'Coils, lights, valves'],
        ['Scan', 'Read → run → write → repeat'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'PLC', meaning: 'Programmable logic controller: an industrial computer that reads inputs and drives outputs.' },
      { term: 'Input', meaning: 'A signal the PLC reads (button, sensor).' },
      { term: 'Output', meaning: 'Something the PLC turns on (coil, light).' },
      { term: 'Scan', meaning: 'The PLC’s loop: read inputs, run program, update outputs.' },
    ],
  },
  cards: [
    { id: 'plc-basics.what', type: 'pick', prompt: 'A PLC is…', options: ['An industrial computer for control', 'A breaker', 'A wire size', 'A meter'], correct: 0 },
    { id: 'plc-basics.input', type: 'pick', prompt: 'A push button is a PLC…', options: ['Input', 'Output', 'Power supply', 'Ground'], correct: 0 },
    { id: 'plc-basics.output', type: 'pick', prompt: 'A motor contactor coil is a PLC…', options: ['Output', 'Input', 'Sensor', 'Program'], correct: 0 },
    { id: 'plc-basics.scan', type: 'pick', prompt: 'First step of a PLC scan:', options: ['Read inputs', 'Update outputs', 'Shut down', 'Print'], correct: 0 },
    { id: 'plc-basics.word', type: 'type', prompt: 'A programmable logic controller is called a … (3 letters)', answer: 'PLC' },
  ],
};
