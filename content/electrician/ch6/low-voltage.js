// Chapter 6, section 5: low-voltage and data cables.

export const section = {
  id: 'low-voltage',
  title: 'Low voltage and data cables',
  screens: [
    {
      type: 'sort',
      prompt: 'Power wiring or low voltage?',
      bins: ['Power (120/240 V)', 'Low voltage'],
      items: [
        { label: 'Doorbell wire from a transformer', bin: 1, why: 'Doorbells run on about 16–24 V.' },
        { label: 'Thermostat wire', bin: 1, why: 'About 24 V.' },
        { label: 'Cat6 network cable', bin: 1, why: 'Data, low voltage.' },
        { label: 'Coax for TV or internet', bin: 1, why: 'Signal cable.' },
        { label: 'NM-B 12/2 to a kitchen outlet', bin: 0, why: 'Branch circuit power.' },
      ],
      explain: 'Low-voltage work has its own rules (and in some states its own licence). Maine and Montana each have their own rules on who may do it.',
    },
    {
      type: 'choice',
      prompt: 'Can you run a Cat6 data cable in the same hole and box as a 120 V power cable?',
      options: ['No: keep them separated (or use a divider)', 'Yes, anywhere', 'Only if both are white'],
      correct: 0,
      why: { 1: 'A fault could put 120 V on the data cable and the person touching a keyboard. Noise also wrecks data.', 2: 'Colour doesn’t matter.' },
      explain: 'Keep **power and low voltage apart**: separate boxes, or a box with a barrier. Cross power at right angles. The NEC covers this in its communications and Class 2 articles.',
    },
    {
      type: 'choice',
      prompt: 'Cat5e vs Cat6. What changes?',
      options: ['How fast and far data can travel (Cat6 is better for speed)', 'Voltage', 'Colour only'],
      correct: 0,
      why: { 1: 'Both carry tiny voltages.', 2: 'Colour is just the jacket.' },
      explain: 'Higher category = tighter twists and better speed. Both use **RJ45** plugs and have **4 twisted pairs** (8 wires). **PoE** (power over Ethernet) even sends small power on them for cameras and Wi-Fi.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Cable', 'Use', 'Volts'],
      rows: [
        ['Thermostat / doorbell', 'Controls', 'About 24 V'],
        ['Cat5e / Cat6', 'Network data, PoE', 'Low'],
        ['Coax', 'TV, cable internet', 'Signal'],
      ],
      note: 'Keep low voltage separated from power.',
    },
  ],
  reference: {
    terms: [
      { term: 'Low voltage', meaning: 'Signal and control wiring (doorbells, thermostats, data). Not for power.' },
      { term: 'Cat6', meaning: 'Network cable: 4 twisted pairs, RJ45 plugs.' },
      { term: 'PoE', meaning: 'Power over Ethernet: small power on a data cable.' },
      { term: 'Separation', meaning: 'Keep low-voltage and power wiring apart (separate box or barrier).' },
    ],
  },
  cards: [
    { id: 'low-voltage.thermostat', type: 'pick', prompt: 'A thermostat wire usually carries about…', options: ['24 V', '120 V', '240 V', '480 V'], correct: 0 },
    { id: 'low-voltage.separate', type: 'pick', prompt: 'Data cable and 120 V cable in the same box without a barrier is…', options: ['Not allowed', 'Fine', 'Required', 'Better'], correct: 0 },
    { id: 'low-voltage.pairs', type: 'pick', prompt: 'A Cat6 cable has…', options: ['4 twisted pairs', '2 wires', '1 copper core', '12 pairs'], correct: 0 },
    { id: 'low-voltage.poe', type: 'pick', prompt: 'PoE means…', options: ['Power over Ethernet', 'Point of entry', 'Phase of electricity', 'Panel overload'], correct: 0 },
    { id: 'low-voltage.rj45', type: 'pick', prompt: 'The plug on a network cable is an…', options: ['RJ45', 'NEMA 5-15', 'F-connector', 'L5-30'], correct: 0 },
  ],
};
