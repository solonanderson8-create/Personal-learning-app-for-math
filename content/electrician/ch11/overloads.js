// Chapter 11, section 4: overload vs short-circuit protection for motors.

export const section = {
  id: 'overloads',
  title: 'Motor overload protection',
  screens: [
    {
      type: 'choice',
      prompt: 'A motor needs two kinds of protection. A breaker big enough to let the motor start can’t catch a slow overload. What catches it?',
      options: ['An overload relay (heater or electronic)', 'A bigger breaker', 'The ground wire'],
      correct: 0,
      why: { 1: 'Bigger trips even less.', 2: 'Grounds don’t sense overloads.' },
      explain: 'The breaker/fuse catches **shorts and ground faults** (fast, huge current). The **overload relay** catches a motor working too hard for too long (slow heat). NEC 430 Part III.',
    },
    {
      type: 'sort',
      prompt: 'Which device catches it?',
      bins: ['Breaker / fuse', 'Overload relay'],
      items: [
        { label: 'Wires touch: a dead short', bin: 0, why: 'Huge current, instantly.' },
        { label: 'A conveyor jams and the motor strains for minutes', bin: 1, why: 'Slow overheating.' },
        { label: 'A motor wire chafes through to the metal frame', bin: 0, why: 'Ground fault.' },
        { label: 'One of 3 phases is lost, the motor runs hot', bin: 1, why: '"Single phasing": overloads catch it.' },
      ],
      explain: 'Like a car: airbags for crashes (breaker), the temperature gauge for slow overheating (overload).',
    },
    {
      type: 'choice',
      prompt: 'Overloads are usually set from…',
      options: ['The nameplate full-load amps (FLA)', 'The breaker size', 'The wire colour'],
      correct: 0,
      why: { 1: 'The breaker is sized differently.', 2: 'No.' },
      explain: 'Often about **115–125%** of the nameplate FLA (NEC 430.32). Check the motor’s service factor.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Device', 'Catches', 'Sized from'],
      rows: [
        ['Breaker / fuse', 'Shorts, ground faults', 'NEC table amps (430.52)'],
        ['Overload relay', 'Slow overheating', 'Nameplate FLA (430.32)'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Overload relay', meaning: 'Senses a motor running too hot or too long, and drops the starter coil.' },
      { term: 'Single phasing', meaning: 'A 3-phase motor losing one phase and overheating.' },
      { term: 'Service factor', meaning: 'How much over its rating a motor can safely run (e.g. 1.15).' },
    ],
  },
  cards: [
    { id: 'overloads.slow', type: 'pick', prompt: 'A jammed conveyor (slow overload) is caught by…', options: ['The overload relay', 'The breaker', 'The ground rod', 'The meter'], correct: 0 },
    { id: 'overloads.short', type: 'pick', prompt: 'A dead short is caught by…', options: ['The breaker or fuse', 'The overload relay', 'The nameplate', 'The RPM'], correct: 0 },
    { id: 'overloads.fla', type: 'pick', prompt: 'Overloads are set from…', options: ['Nameplate FLA', 'Breaker size', 'Wire colour', 'RPM'], correct: 0 },
    { id: 'overloads.single', type: 'pick', prompt: 'Losing one phase on a 3-phase motor is called…', options: ['Single phasing', 'Inrush', 'Seal-in', 'Bonding'], correct: 0 },
  ],
};
