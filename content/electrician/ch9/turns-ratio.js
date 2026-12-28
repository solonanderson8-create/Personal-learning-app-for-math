// Chapter 9, section 2: turns ratio, and power in = power out.

export const section = {
  id: 'turns-ratio',
  title: 'Turns ratio and amps',
  screens: [
    {
      type: 'choice',
      prompt: 'Primary 1,000 turns, secondary 100 turns. That is a **10:1** ratio. 120 V in. Volts out?',
      options: ['12 V', '1,200 V', '120 V'],
      correct: 0,
      why: { 1: 'That would be step-up (more secondary turns).', 2: 'The ratio changes it.' },
      explain: 'Volts out = volts in ÷ ratio. 120 ÷ 10 = **12 V**.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'xfmr-volts', explain: 'Divide by the ratio.' },
    {
      type: 'choice',
      prompt: 'The voltage drops 10 times. What happens to the **current** available on the secondary?',
      options: ['It can be about 10 times higher', 'It drops 10 times too', 'It stays the same'],
      correct: 0,
      why: { 1: 'Then power would vanish. Energy can’t disappear.', 2: 'Power = V × I must balance.' },
      explain: 'Like a lever: trade push for distance. A transformer trades volts for amps. **Power in = power out** (minus a little heat).',
    },
    { type: 'number', prompt: 'Power in = power out.', gen: 'xfmr-amps', explain: 'Find watts in, then divide by volts out.' },
    {
      type: 'choice',
      prompt: 'Transformers are rated in **kVA** (kilovolt-amps), e.g. 75 kVA. 1 kVA is…',
      options: ['1,000 VA', '100 VA', '10 VA'],
      correct: 0,
      why: { 1: 'k = 1,000.', 2: 'k = 1,000.' },
      explain: 'k means **1,000**. A 75 kVA transformer can deliver 75,000 VA. NEC Article **450** covers transformers.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Rule', 'Example'],
      rows: [
        ['Volts out = volts in ÷ ratio', '120 ÷ 10 = 12 V'],
        ['Power in = power out', '480 V × 2 A = 240 V × 4 A'],
        ['Volts down → amps up', 'A lever'],
        ['kVA', '× 1,000 VA'],
      ],
    },
  ],
  reference: {
    formulas: [
      { name: 'Transformer volts', formula: 'V out = V in ÷ turns ratio', example: '480 V ÷ 4 = 120 V' },
      { name: 'Transformer power', formula: 'V in × I in = V out × I out', example: '480 × 2 = 240 × 4' },
      { name: 'kVA', formula: '1 kVA = 1,000 VA', example: '75 kVA = 75,000 VA' },
    ],
  },
  cards: [
    { id: 'turns-ratio.volts', type: 'number', gen: 'xfmr-volts' },
    { id: 'turns-ratio.amps', type: 'number', gen: 'xfmr-amps' },
    { id: 'turns-ratio.lever', type: 'pick', prompt: 'When a transformer lowers voltage, available current…', options: ['Goes up', 'Goes down', 'Stays the same', 'Stops'], correct: 0 },
    { id: 'turns-ratio.kva', type: 'pick', prompt: '1 kVA equals…', options: ['1,000 VA', '100 VA', '10 VA', '1 VA'], correct: 0 },
    { id: 'turns-ratio.article', type: 'pick', prompt: 'NEC article for transformers:', options: ['450', '430', '250', '210'], correct: 0 },
  ],
};
