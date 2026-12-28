// Chapter 3, section 5: short circuits vs overloads. Both mean too much current, for different reasons.

export const section = {
  id: 'short-overload',
  title: 'Short circuit vs overload',
  screens: [
    {
      type: 'goal',
      prompt: 'A **short circuit** is a shortcut: current skips the load. Add the short wire and watch the current.',
      visual: { kind: 'circuit', layout: 'parallel', n: 2, closed: true, unlock: ['short'] },
      target: { short: true },
      explain: 'The short wire has almost no resistance, so Ohm’s law says the current goes **huge**: 40+ A from a small battery. Wires overheat in seconds. The bulbs go out: current took the easy way.',
    },
    {
      type: 'choice',
      prompt: 'In a house, what usually causes a short?',
      options: ['A hot wire touching a neutral (or ground) wire', 'Too many lamps on a circuit', 'A switch turned off'],
      correct: 0,
      why: { 1: 'That is an overload: lots of normal loads.', 2: 'Off is an open, the opposite.' },
      explain: 'Chewed cord, nail through a cable, loose wire in a box: **hot meets neutral or ground** with no load between. Bang, spark, trip.',
    },
    {
      type: 'goal',
      prompt: 'Now an **overload**. This circuit has a **1.5 A** breaker. Add bulbs (normal loads) until it trips.',
      visual: { kind: 'circuit', layout: 'parallel', n: 1, closed: true, breaker: 1.5, unlock: ['add'] },
      target: { tripped: true },
      explain: '4 bulbs × 0.5 A = 2 A, over the 1.5 A limit. Nothing is broken: there is just **too much load** for the wire. The breaker trips before the wire overheats.',
    },
    {
      type: 'goal',
      prompt: 'Same 1.5 A breaker, 2 bulbs. Add a **short** this time.',
      visual: { kind: 'circuit', layout: 'parallel', n: 2, closed: true, breaker: 1.5, unlock: ['short'] },
      target: { tripped: true },
      explain: 'A short trips it instantly. Real breakers have two parts: a fast **magnetic** trip for shorts, and a slower **heat** (thermal) trip for overloads.',
    },
    {
      type: 'sort',
      prompt: 'Short or overload?',
      bins: ['Short circuit', 'Overload'],
      items: [
        { label: 'Space heater + hair dryer on one bathroom circuit', bin: 1, why: 'Two big normal loads: too many amps for the circuit.' },
        { label: 'Drill bit cuts into a cable in the wall', bin: 0, why: 'Metal bridges hot to ground or neutral.' },
        { label: 'Breaker trips 20 minutes after the heater starts', bin: 1, why: 'Slow trip = heat building up = overload.' },
        { label: 'Loud pop and the breaker trips the instant you plug in', bin: 0, why: 'Instant trip with a pop = short.' },
        { label: 'Five power strips daisy-chained under a desk', bin: 1, why: 'Lots of loads on one circuit.' },
      ],
      explain: 'Both trip the breaker. **Short** = a shortcut, instant. **Overload** = too much normal load, slower.',
    },
    { type: 'number', prompt: 'Is this circuit overloaded? Add the amps (a 15 A breaker is the usual limit for outlets).', gen: 'branch-amps', explain: 'Over 15 A on a 15 A circuit = overload.' },
    {
      type: 'choice',
      prompt: 'The breaker keeps tripping. Someone swaps in a bigger breaker. Good idea?',
      options: ['No: the wire is the same size, so now the wire can overheat and start a fire', 'Yes: no more trips', 'Only in winter'],
      correct: 0,
      why: { 1: 'No more trips… until the wire inside the wall overheats.', 2: 'Season has nothing to do with it.' },
      explain: 'The breaker protects the **wire**. Its size is matched to the wire (more in Chapters 4 and 6). Fix the cause: move loads or add a circuit.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['', 'Short circuit', 'Overload'],
      rows: [
        ['What', 'A shortcut that skips the load', 'Too many normal loads'],
        ['Current', 'Huge, instantly', 'A bit over the limit'],
        ['Trip', 'Fast (magnetic)', 'Slower (heat)'],
        ['Fix', 'Find the damaged wire', 'Move loads or add a circuit'],
      ],
      note: 'Never "fix" tripping with a bigger breaker.',
    },
  ],
  reference: {
    terms: [
      { term: 'Short circuit', meaning: 'A shortcut that skips the load: hot touching neutral or ground. Huge current, instant trip.' },
      { term: 'Overload', meaning: 'Too many normal loads on a circuit. A bit too much current, slower trip.' },
      { term: 'Magnetic trip', meaning: 'The fast part of a breaker, for shorts.' },
      { term: 'Thermal trip', meaning: 'The slow heat part of a breaker, for overloads.' },
    ],
    steps: [
      { title: 'A breaker keeps tripping', steps: ['Note when: instantly (short) or after a while (overload)', 'Unplug everything on that circuit', 'Reset: if it trips with nothing plugged in, suspect a short in the wiring (call a pro)', 'If it holds, plug things back one at a time', 'Never install a bigger breaker'] },
    ],
  },
  cards: [
    { id: 'short-overload.short', type: 'pick', prompt: 'A short circuit is…', options: ['A shortcut that skips the load', 'Too many loads', 'An open switch', 'A long wire'], correct: 0 },
    { id: 'short-overload.overload', type: 'pick', prompt: 'An overload is…', options: ['Too many normal loads on one circuit', 'Hot touching neutral', 'A broken wire', 'A tripped GFCI'], correct: 0 },
    { id: 'short-overload.fast', type: 'pick', prompt: 'A breaker trips instantly with a pop. Most likely…', options: ['A short', 'An overload', 'An open', 'Low voltage'], correct: 0 },
    { id: 'short-overload.bigger', type: 'pick', prompt: 'Why not put in a bigger breaker?', options: ['The wire could overheat: the breaker protects the wire', 'Bigger ones are louder', 'They cost more', 'They trip faster'], correct: 0 },
    { id: 'short-overload.protects', type: 'type', prompt: 'A breaker is sized to protect the …', answer: 'wire', accept: ['wires', 'conductor'] },
    { id: 'short-overload.cause', type: 'pick', prompt: 'A nail through a cable can cause a…', options: ['Short circuit', 'Overload', 'Series circuit', 'Voltage boost'], correct: 0 },
    { id: 'short-overload.amps', type: 'number', gen: 'branch-amps' },
  ],
};
