// Chapter 2, section 5: continuity and resistance. Only ever on dead (unpowered) things.

export const section = {
  id: 'continuity',
  title: 'Continuity and resistance',
  screens: [
    {
      type: 'choice',
      prompt: 'A **continuity** test asks one question. Which?',
      options: ['Is there an unbroken path from here to there?', 'How many volts are there?', 'Is the wire hot to touch?'],
      correct: 0,
      why: {
        1: 'That is the V setting.',
        2: 'Temperature is a different setting entirely.',
      },
      explain: 'Like blowing through a straw to check it isn’t blocked. The meter sends a tiny current from its own battery. If it gets through, it **beeps**.',
    },
    {
      type: 'goal',
      prompt: 'Always test the tester first. Set continuity mode, then touch the probes **to each other**.',
      visual: { kind: 'meter', dial: 'off', unlock: ['dial', 'func', 'target'], choices: ['none', 'probes'] },
      target: { dial: 'ohm', mode: 'beep', target: 'probes', beep: true },
      explain: 'Beep! That proves the meter, its battery and both leads work. Do this every time, before trusting a "no beep".',
    },
    {
      type: 'choice',
      prompt: 'One of these wires is broken inside the insulation. Test them. Which one?',
      visual: { kind: 'meter', dial: 'ohm', mode: 'beep', unlock: ['target'], choices: ['wire-a', 'wire-b', 'wire-c'] },
      options: ['Wire B', 'Wire A', 'Wire C'],
      correct: 0,
      why: {
        1: 'Wire A beeps: the path is good.',
        2: 'Wire C beeps: the path is good.',
      },
      explain: 'Wire B reads **OL** with no beep: no path. You found a break you could not see. This is how electricians trace bad wires.',
    },
    {
      type: 'choice',
      prompt: 'The meter beeps at **0.3 Ω** but stays quiet at **100 Ω**. Why?',
      visual: { kind: 'meter', dial: 'ohm', mode: 'beep', unlock: ['target'], choices: ['wire', 'res'] },
      options: ['It only beeps when the resistance is very low', '100 Ω means the part is broken', 'The meter battery is low'],
      correct: 0,
      why: {
        1: 'A 100 Ω resistor is fine. It is just not a near-perfect path.',
        2: 'The 0.3 Ω beep shows the battery is fine.',
      },
      explain: 'Continuity beeps for a **near-perfect** path. Many meters beep below roughly 30–50 Ω (check your manual for your exact number).',
    },
    {
      type: 'goal',
      prompt: 'Measure the resistor’s exact ohms. Use plain **Ω** mode, not the beep.',
      visual: { kind: 'meter', dial: 'ohm', mode: 'beep', unlock: ['func', 'target'], choices: ['none', 'wire', 'res'] },
      target: { mode: 'ohm', target: 'res', value: 99.6 },
      explain: '**99.6 Ω** for a 100 Ω resistor. Parts have a **tolerance** (often ±1% or ±5%), so close counts.',
    },
    {
      type: 'choice',
      prompt: 'Someone tries ohms on a **live** battery. The meter shows **Err**. Why must Ω and beep only be used on **dead** things?',
      visual: { kind: 'meter', dial: 'ohm', mode: 'ohm', target: '9v' },
      options: ['The meter uses its own tiny current; outside voltage wrecks the reading and can damage it', 'Ohms only works on batteries', 'It is just slower'],
      correct: 0,
      why: {
        1: 'It is the opposite: batteries are live, so ohms is the wrong tool.',
        2: 'Speed has nothing to do with it.',
      },
      explain: 'Ohms and continuity are for **dead** circuits only. On house wiring, a live circuit can damage the meter. That is why you prove a circuit dead first (next section).',
    },
    {
      type: 'sort',
      prompt: 'Real lab (or think it through): meter on continuity •))). What does it do on each?',
      bins: ['Beeps', 'No beep (OL)'],
      items: [
        { label: 'Probes touching each other', bin: 0, why: 'Metal to metal: a perfect path. Beep.' },
        { label: 'A metal paper clip (one probe on each end)', bin: 0, why: 'Steel conducts. Beep.' },
        { label: 'A strip of aluminum foil', bin: 0, why: 'Aluminum conducts. Beep.' },
        { label: 'A rubber band', bin: 1, why: 'Rubber is an insulator: no path.' },
        { label: 'A plastic straw', bin: 1, why: 'Plastic is an insulator: no path.' },
      ],
      explain: 'Same as the conductor tester in Chapter 1, but now with your real meter. Turn it to **OFF** when done.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Mode', 'Use it for'],
      rows: [
        ['•))) continuity', 'Is there a path? Beeps if yes'],
        ['Ω ohms', 'Exact resistance number'],
        ['OL', 'No path (too much resistance to measure)'],
        ['Probes together', 'Test the tester first'],
      ],
      note: 'Ohms and continuity: **dead circuits only**.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Continuity', meaning: 'An unbroken path. Like blowing through a straw to check it isn’t blocked.' },
      { term: 'Beep •)))', meaning: 'Continuity mode beeps for a near-perfect path (roughly under 30–50 Ω; check your manual).' },
      { term: 'Ohms (Ω) mode', meaning: 'Shows the exact resistance number.' },
      { term: 'Tolerance', meaning: 'How far a part may be from its label. A 100 Ω resistor reading 99.6 Ω is fine.' },
      { term: 'Dead circuits only', meaning: 'Ohms and beep use the meter’s own tiny current. Never use them on anything live.' },
    ],
    steps: [
      { title: 'Continuity test', steps: ['Dial to Ω, press FUNC until •)))', 'Touch the probes together: it must beep (test the tester)', 'Make sure the thing is dead (no power)', 'Probe each end', 'Beep = path. OL, no beep = broken'] },
    ],
  },
  cards: [
    { id: 'continuity.word', type: 'type', prompt: 'A test for an unbroken path is called a … test', answer: 'continuity' },
    { id: 'continuity.beep', type: 'pick', prompt: 'In continuity mode, a beep means…', options: ['There is a good path', 'There is voltage', 'The battery is low', 'The wire is broken'], correct: 0 },
    { id: 'continuity.ol', type: 'pick', prompt: 'On ohms, OL means…', options: ['No path: too much resistance to measure', 'Zero ohms', 'Over 120 volts', 'The meter is off'], correct: 0 },
    { id: 'continuity.first', type: 'pick', prompt: 'Before trusting a "no beep", you should…', options: ['Touch the probes together to test the tester', 'Press HOLD', 'Switch to AC', 'Wait a minute'], correct: 0 },
    { id: 'continuity.dead', type: 'pick', prompt: 'Ohms and continuity tests are only for…', options: ['Dead (unpowered) circuits', 'Live circuits', 'Batteries', 'AC only'], correct: 0 },
    { id: 'continuity.why-dead', type: 'pick', prompt: 'Why can’t you use ohms on a live circuit?', options: ['The meter uses its own small current; outside voltage ruins it', 'Ohms is too slow', 'It only works on wire', 'It drains the circuit'], correct: 0 },
    { id: 'continuity.tolerance', type: 'pick', prompt: 'A 100 Ω resistor reads 99.6 Ω. That is…', options: ['Fine: parts have a tolerance', 'Broken', 'A short', 'A live circuit'], correct: 0 },
    { id: 'continuity.rubber', type: 'pick', prompt: 'Continuity test on a rubber band:', options: ['No beep (OL)', 'Beeps', 'Shows 0.0 Ω', 'Shows volts'], correct: 0 },
  ],
};
