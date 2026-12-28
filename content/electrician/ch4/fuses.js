// Chapter 4, section 2: fuses. A weak link that melts on purpose.

export const section = {
  id: 'fuses',
  title: 'Fuses',
  screens: [
    {
      type: 'choice',
      prompt: 'A chain has one link made thinner on purpose. Pull too hard and where does it break?',
      options: ['At the thin link, every time', 'Anywhere', 'It never breaks'],
      correct: 0,
      why: { 1: 'The weakest link always goes first.', 2: 'Pull hard enough and something gives.' },
      explain: 'A **fuse** is that weak link: a thin metal strip that **melts** when too much current heats it. It opens the circuit before the wires overheat.',
    },
    {
      type: 'goal',
      prompt: 'This circuit has a **1.5 A** protector. Overload it.',
      visual: { kind: 'circuit', layout: 'parallel', n: 2, closed: true, breaker: 1.5, unlock: ['add'] },
      target: { tripped: true },
      explain: 'Over 1.5 A, it opens. A fuse does it by melting: it is now **one-time**. It must be replaced with the **same rating**.',
    },
    {
      type: 'choice',
      prompt: 'A 15 A fuse keeps blowing. Is a 30 A fuse a fix?',
      options: ['No: the wire is rated for 15 A. Find the overload or the short', 'Yes', 'Yes, but only for a day'],
      correct: 0,
      why: { 1: 'That is how old houses catch fire. The wire can now overheat without the fuse noticing.', 2: 'Not even for a day.' },
      explain: 'Same rule as breakers: the fuse protects the **wire**. Never go bigger. People used to put pennies in fuse sockets. Many fires.',
    },
    {
      type: 'sort',
      prompt: 'Where will you meet fuses?',
      bins: ['Fuses are common here', 'Usually breakers instead'],
      items: [
        { label: 'Old house panel (1950s)', bin: 0, why: 'Screw-in plug fuses were standard before breakers.' },
        { label: 'Inside a microwave or appliance', bin: 0, why: 'Appliances often have their own small fuse.' },
        { label: 'Car', bin: 0, why: 'Cars are full of blade fuses.' },
        { label: 'Disconnect for an AC unit outside', bin: 0, why: 'Many AC disconnects hold cartridge fuses.' },
        { label: 'New house panel', bin: 1, why: 'New homes use circuit breakers.' },
      ],
      explain: 'Fuses are still everywhere, just not in new house panels. **Time-delay** fuses let a motor’s start-up surge through without blowing.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Fuse fact', ''],
      rows: [
        ['How it works', 'A strip melts from too much current'],
        ['After it blows', 'Replace it (one-time)'],
        ['Replace with', 'The same amp rating'],
        ['Time-delay', 'Lets motor start-up surges pass'],
      ],
      note: 'Never a bigger fuse. Never a penny.',
    },
  ],
  reference: {
    terms: [
      { term: 'Fuse', meaning: 'A weak link that melts when current is too high. One-time.' },
      { term: 'Time-delay fuse', meaning: 'Waits through short surges (motor starting) but still blows on real overloads.' },
      { term: 'Overcurrent protection', meaning: 'Fuses and breakers: they open a circuit when current is too high.' },
    ],
    steps: [{ title: 'Replace a fuse (low-voltage gear)', steps: ['Power off and prove it dead', 'Find why it blew', 'Replace with the same type and rating', 'Power on and test'] }],
  },
  cards: [
    { id: 'fuses.how', type: 'pick', prompt: 'A fuse works by…', options: ['Melting a strip when current is too high', 'Magnets', 'Sensing leaks', 'Cooling the wire'], correct: 0 },
    { id: 'fuses.replace', type: 'pick', prompt: 'A blown 15 A fuse should be replaced with…', options: ['A 15 A fuse', 'A 30 A fuse', 'A penny', 'A wire'], correct: 0 },
    { id: 'fuses.time-delay', type: 'pick', prompt: 'A time-delay fuse is good for…', options: ['Motors (start-up surge)', 'Doorbells', 'Grounding', 'Lighting only'], correct: 0 },
    { id: 'fuses.protects', type: 'pick', prompt: 'A fuse protects the…', options: ['Wire', 'Person', 'Meter', 'Switch'], correct: 0 },
    { id: 'fuses.word', type: 'type', prompt: 'A weak link that melts to stop too much current is a …', answer: 'fuse' },
  ],
};
