// Chapter 9, section 3: power supplies. AC to DC.

export const section = {
  id: 'power-supplies',
  title: 'Power supplies: AC to DC',
  screens: [
    {
      type: 'choice',
      prompt: 'Your phone runs on DC. The outlet gives AC. What does the charger do?',
      options: ['Lowers the voltage and turns AC into DC', 'Only lowers the voltage', 'Stores power like a battery'],
      correct: 0,
      why: { 1: 'It also has to make it one-way (DC).', 2: 'It doesn’t store much.' },
      explain: 'A **power supply**: step down, **rectify** (make it one-way), **smooth** it, then **regulate** to a steady 5 V or so.',
    },
    {
      type: 'order',
      prompt: 'Put a simple AC-to-DC supply in order.',
      items: [
        { label: 'Transformer: steps 120 V AC down', why: 'Lower voltage first.' },
        { label: 'Rectifier (diodes): makes current flow one way only', why: 'A diode is a one-way valve, like a check valve in a pipe.' },
        { label: 'Capacitor: smooths the bumps', why: 'Like a water tank evening out pulses from a pump.' },
        { label: 'Regulator: holds the voltage steady', why: 'Like a pressure regulator.' },
      ],
      explain: 'Modern chargers ("switch-mode") do it faster with tiny transformers, but the job is the same.',
    },
    {
      type: 'choice',
      prompt: 'A **diode** is like which plumbing part?',
      options: ['A check valve (one-way)', 'A pump', 'A wider pipe'],
      correct: 0,
      why: { 1: 'A pump pushes (that is voltage).', 2: 'A wider pipe is less resistance.' },
      explain: 'Current passes one way and is blocked the other. Four diodes in a ring (a **bridge rectifier**) flip the backward half of AC forward.',
    },
    {
      type: 'sort',
      prompt: 'Electricians meet power supplies here. Which side is low voltage?',
      bins: ['120 V side (input)', 'Low-voltage side (output)'],
      items: [
        { label: 'LED driver: wires from the house circuit', bin: 0, why: 'Input.' },
        { label: 'LED driver: wires to the LED strip (12/24 V DC)', bin: 1, why: 'Output.' },
        { label: 'Doorbell transformer: wires to the button and chime', bin: 1, why: 'Low voltage, about 16 V.' },
        { label: 'Wall charger: the prongs', bin: 0, why: 'Input.' },
      ],
      explain: 'Low-voltage output side wiring follows Class 2 rules (NEC Article 725). The input side is normal house wiring.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job', 'Like'],
      rows: [
        ['Transformer', 'Step down', 'A lever'],
        ['Rectifier (diode)', 'One-way', 'A check valve'],
        ['Capacitor', 'Smooth', 'A tank'],
        ['Regulator', 'Steady voltage', 'A pressure regulator'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Power supply', meaning: 'Turns house AC into the DC (or lower AC) a device needs.' },
      { term: 'Rectifier', meaning: 'Diodes that make current flow one way: AC → DC.' },
      { term: 'Diode', meaning: 'A one-way valve for current.' },
      { term: 'Capacitor', meaning: 'Stores a little charge and smooths bumps, like a small tank.' },
      { term: 'LED driver', meaning: 'A power supply for LED lights (often 12 or 24 V DC).' },
    ],
  },
  cards: [
    { id: 'power-supplies.diode', type: 'pick', prompt: 'A diode is like a…', options: ['Check valve', 'Pump', 'Tank', 'Wide pipe'], correct: 0 },
    { id: 'power-supplies.rectify', type: 'pick', prompt: 'A rectifier changes…', options: ['AC into DC', 'DC into AC', 'Volts into ohms', 'Nothing'], correct: 0 },
    { id: 'power-supplies.cap', type: 'pick', prompt: 'The capacitor in a power supply…', options: ['Smooths the bumps', 'Raises voltage', 'Trips on faults', 'Grounds it'], correct: 0 },
    { id: 'power-supplies.led', type: 'pick', prompt: 'An LED driver’s output is often…', options: ['12 or 24 V DC', '240 V AC', '480 V', '120 V AC'], correct: 0 },
    { id: 'power-supplies.class2', type: 'pick', prompt: 'Low-voltage Class 2 wiring is covered in NEC Article…', options: ['725', '210', '230', '450'], correct: 0 },
    { id: 'power-supplies.word', type: 'type', prompt: 'A one-way valve for current is a …', answer: 'diode' },
  ],
};
