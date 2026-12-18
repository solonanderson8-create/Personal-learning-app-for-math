// Chapter 1: power. watts = volts × amps. US outlets are about 120 V; a common
// branch circuit is 15 A (15 × 120 = 1,800 W). Number screens use generators, not typed answers.

export const section = {
  id: 'watts',
  title: 'Power: watts',
  screens: [
    {
      type: 'choice',
      prompt: 'The loop now has a bulb. If the push goes up, what happens to the bulb?',
      visual: { kind: 'flow-loop', volts: 4, ohms: 2, lamp: true },
      options: ['It gets brighter', 'It gets dimmer', 'No change'],
      correct: 0,
      why: {
        1: 'More push means more flow. Does more flow give more light or less?',
        2: 'The push changed, so the flow changes, and so does the bulb.',
      },
      after: { volts: 10 },
      explain: 'More push and more flow means more **power**. Power is measured in **watts (W)**.',
    },
    {
      type: 'choice',
      prompt: 'Power depends on push **and** flow. Which rule fits?',
      options: ['watts = volts × amps', 'watts = volts ÷ amps', 'watts = volts + amps'],
      correct: 0,
      why: {
        1: 'Dividing would make more flow give less power. Look at the bulb: more flow, more light.',
        2: 'Close in spirit, but power grows much faster than adding. It multiplies.',
      },
      explain: '**Watts = volts × amps.** A bigger push or a bigger flow gives more power.',
    },
    {
      type: 'goal',
      prompt: 'The push is **12 volts**. Set the narrow pipe so the bulb uses **24 watts**. Then press Check.',
      visual: { kind: 'flow-loop', volts: 12, ohms: 1, lamp: true, unlock: ['ohms'] },
      target: { watts: 24 },
      explain: '12 volts push 2 amps through 6 ohms. 12 × 2 = **24 watts**.',
    },
    {
      type: 'number',
      prompt: 'Work out the watts.',
      gen: 'watts-from-amps',
      explain: 'Watts = volts × amps. Appliance labels list watts, amps, or both.',
    },
    {
      type: 'number',
      prompt: 'Work out the amps.',
      gen: 'amps-from-watts',
      explain: 'Turned around: **amps = watts ÷ volts**. Electricians use this to check if a circuit can carry a load.',
    },
    {
      type: 'choice',
      prompt: 'A common house circuit is **15 amps** at **120 volts**. About how much power can it carry?',
      options: ['1,800 watts', '135 watts', '8 watts'],
      correct: 0,
      why: {
        1: 'That’s adding 120 + 15. Power multiplies.',
        2: 'That’s dividing 120 ÷ 15. Power multiplies.',
      },
      explain: '120 × 15 = **1,800 watts**. Run a 1,500 W heater and a 1,200 W hair dryer on one circuit, and you’re over. That is why breakers trip (Chapter 4).',
    },
    {
      type: 'choice',
      prompt: 'Your electric bill charges you for…',
      options: ['Power used over time (kilowatt-hours)', 'Volts', 'Amps'],
      correct: 0,
      why: {
        1: 'The voltage stays about the same all month. The bill counts energy used.',
        2: 'Amps change every second. The bill counts energy used over time.',
      },
      explain: 'A **kilowatt-hour (kWh)** is 1,000 watts running for 1 hour. A 100 W bulb left on for 10 hours uses 1 kWh.',
    },
    {
      type: 'recap',
      prompt: 'Power in one line: watts = volts × amps.',
      columns: ['Word', 'Means', 'Unit'],
      rows: [
        ['Power', 'how much work electricity does', 'watts (W)'],
        ['Power rule', 'watts = volts × amps', 'W = V × A'],
        ['Energy', '1,000 watts for 1 hour', 'kilowatt-hour (kWh)'],
      ],
      note: 'Kilo means 1,000: 1 kilowatt = 1,000 watts.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Power (W)', meaning: 'How much work electricity does, measured in **watts**.' },
      { term: 'Kilowatt (kW)', meaning: '1,000 watts. Kilo means 1,000.' },
      { term: 'Kilowatt-hour (kWh)', meaning: '1,000 watts for 1 hour. What the electric bill counts.' },
    ],
    formulas: [
      { name: 'Power', formula: 'watts = volts × amps   (P = E × I)', example: '120 V × 10 A = 1,200 W' },
      { name: 'Amps from watts', formula: 'amps = watts ÷ volts   (I = P ÷ E)', example: '1,800 W ÷ 120 V = 15 A' },
    ],
  },
  cards: [
    { id: 'watts.unit-word', type: 'type', prompt: 'Power is measured in…', answer: 'watts', accept: ['watt'] },
    { id: 'watts.rule', type: 'pick', prompt: 'Which rule gives power?', options: ['watts = volts × amps', 'watts = volts ÷ amps', 'watts = volts + amps', 'watts = amps ÷ volts'], correct: 0 },
    { id: 'watts.find-watts', type: 'number', gen: 'watts-from-amps' },
    { id: 'watts.find-amps', type: 'number', gen: 'amps-from-watts' },
    { id: 'watts.bill', type: 'pick', prompt: 'Your electric bill counts…', options: ['Kilowatt-hours', 'Volts', 'Amps', 'Ohms'], correct: 0 },
    { id: 'watts.kilo', type: 'pick', prompt: '1 kilowatt is…', options: ['1,000 watts', '100 watts', '10 watts', '1,000,000 watts'], correct: 0 },
    { id: 'watts.brighter', type: 'pick', prompt: 'More volts through the same bulb. The bulb…', options: ['Gets brighter', 'Gets dimmer', 'Stays the same', 'Turns off'], correct: 0 },
    { id: 'watts.circuit', type: 'pick', prompt: 'A 15-amp circuit at 120 volts can carry about…', options: ['1,800 watts', '135 watts', '8 watts', '105 watts'], correct: 0, explain: '120 × 15 = 1,800 watts.' },
  ],
};
