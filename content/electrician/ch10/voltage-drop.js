// Chapter 10, section 3: voltage drop on long runs.

export const section = {
  id: 'voltage-drop',
  title: 'Voltage drop on long runs',
  screens: [
    {
      type: 'choice',
      prompt: 'A garden hose 200 feet long gives a weaker spray than a 20-foot one. Why?',
      options: ['The long hose has more friction, so pressure is lost along the way', 'The water is tired', 'The tap is smaller'],
      correct: 0,
      why: { 1: 'Water doesn’t tire. Something in the hose takes the pressure.', 2: 'Same tap.' },
      explain: 'Wire is the same: every foot has a little resistance. On long runs some voltage is **used up in the wire**. That is **voltage drop**.',
    },
    {
      type: 'choice',
      prompt: 'Wire resistance makes the drop. By Ohm’s law, drop = amps × wire resistance. 10 A through wire with 0.5 Ω total?',
      options: ['5 V drop', '20 V drop', '0.05 V drop'],
      correct: 0,
      why: { 1: 'That is 10 ÷ 0.5. Multiply.', 2: 'Multiply, don’t divide.' },
      explain: '10 × 0.5 = **5 V** lost. A 120 V circuit would give the load only 115 V.',
    },
    {
      type: 'choice',
      prompt: 'How do you lower voltage drop on a long run?',
      options: ['Use a thicker wire (smaller AWG number)', 'Use a thinner wire', 'Use a bigger breaker'],
      correct: 0,
      why: { 1: 'Thinner = more resistance = more drop.', 2: 'A breaker doesn’t change the wire.' },
      explain: 'A fatter hose loses less pressure. The NEC **recommends** (in notes, e.g. 210.19 Informational Note) about **3%** max drop on a branch circuit and 5% total.',
    },
    { type: 'number', prompt: 'Use Ohm’s law.', gen: 'ohm-volts', explain: 'V = I × R.' },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Idea', ''],
      rows: [
        ['Voltage drop', 'Volts lost in the wire itself'],
        ['Drop', 'Amps × wire resistance'],
        ['Fix', 'Thicker wire or shorter run'],
        ['Target', '≤ 3% branch, ≤ 5% total (recommended)'],
      ],
    },
  ],
  reference: {
    formulas: [
      { name: 'Voltage drop (simple)', formula: 'drop = amps × wire resistance', example: '10 A × 0.5 Ω = 5 V' },
      { name: 'Recommended limit', formula: '3% branch circuit, 5% feeder + branch', example: '3% of 120 V = 3.6 V' },
    ],
    terms: [{ term: 'Voltage drop', meaning: 'Voltage lost along a long wire because of its resistance.' }],
  },
  cards: [
    { id: 'voltage-drop.fix', type: 'pick', prompt: 'To reduce voltage drop, use…', options: ['Thicker wire', 'Thinner wire', 'A bigger breaker', 'Longer wire'], correct: 0 },
    { id: 'voltage-drop.3', type: 'pick', prompt: 'Recommended max drop on a branch circuit:', options: ['3%', '30%', '0.3%', '50%'], correct: 0 },
    { id: 'voltage-drop.calc', type: 'pick', prompt: '10 A through 0.5 Ω of wire drops…', options: ['5 V', '20 V', '0.05 V', '10 V'], correct: 0 },
    { id: 'voltage-drop.why', type: 'pick', prompt: 'Voltage drop happens because wire has…', options: ['Resistance', 'Colour', 'Insulation', 'A ground'], correct: 0 },
    { id: 'voltage-drop.ohm', type: 'number', gen: 'ohm-volts' },
  ],
};
