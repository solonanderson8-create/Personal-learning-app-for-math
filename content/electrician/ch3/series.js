// Chapter 3, section 3: series circuits. One path, shared push, resistances add.

export const section = {
  id: 'series',
  title: 'Series circuits',
  screens: [
    {
      type: 'choice',
      prompt: 'Old Christmas lights: one bulb dies and the whole string goes dark. Why?',
      visual: { kind: 'circuit', layout: 'series', n: 3, closed: true, broken: 2 },
      options: ['They are on one single path: one gap stops it all', 'The other bulbs got scared', 'The battery switched off'],
      correct: 0,
      why: { 1: 'Bulbs don’t react to each other. Look at the path.', 2: 'The battery is fine. The path is broken.' },
      explain: 'That is a **series** circuit: everything on **one path**, like beads on a string. Break it anywhere and all of it stops.',
    },
    {
      type: 'goal',
      prompt: 'Add bulbs to this series string until there are **4**. Watch the current.',
      visual: { kind: 'circuit', layout: 'series', n: 1, closed: true, unlock: ['add'] },
      target: { n: 4 },
      explain: 'More bulbs in series = more resistance on the one path = **less current**, so each bulb is dimmer. 1 bulb: 0.5 A. 4 bulbs: 0.13 A.',
    },
    {
      type: 'choice',
      prompt: 'Three resistors in series: 2 Ω, 3 Ω and 5 Ω. Total?',
      options: ['10 Ω', '5 Ω', '30 Ω'],
      correct: 0,
      why: { 1: '5 Ω is just the biggest one. In series, they all add.', 2: '30 is 2 × 3 × 5. Series adds, it doesn’t multiply.' },
      explain: 'Series: **add them up**. 2 + 3 + 5 = 10 Ω. Like three kinks in one hose: each one adds more holding back.',
    },
    { type: 'number', prompt: 'Your turn: add series resistances.', gen: 'series-ohms', explain: 'Series total = R1 + R2 + R3…' },
    { type: 'number', prompt: 'Now find the current: add first, then Ohm’s law.', gen: 'series-amps', explain: 'Add the ohms, then amps = volts ÷ total ohms.' },
    {
      type: 'choice',
      prompt: 'In series, the current is the **same** everywhere. What about the push (volts)?',
      options: ['It is shared: each load gets a part of it', 'Each load gets the full battery volts', 'The last bulb gets it all'],
      correct: 0,
      why: { 1: 'That is parallel (next section).', 2: 'Bulb order doesn’t matter in series.' },
      explain: 'The volts are **split**. Two equal bulbs on 9 V get 4.5 V each. That’s why series bulbs are dim.',
    },
    {
      type: 'choice',
      prompt: 'Where is series used on purpose in a house?',
      options: ['A switch in series with the light it controls', 'Every outlet on a circuit', 'All the lights in a house'],
      correct: 0,
      why: { 1: 'Outlets are parallel: unplugging one doesn’t kill the rest.', 2: 'House lights are parallel too.' },
      explain: 'A switch, a fuse and a breaker go **in series** with what they protect or control: open them and the load stops.',
    },
    {
      type: 'lab',
      prompt: 'Real lab: batteries in series add their push.',
      steps: [
        'Black lead in **COM**, red in **VΩHz%Live**. Dial to **V**, screen on **DC**.',
        'Stack two AA batteries end to end: the **+** bump of one touching the flat **−** of the other (a battery holder is easiest).',
        'Red probe on the free **+** end, black probe on the free **−** end.',
        'Type the number. Never put a wire straight across the ends: that is a short.',
      ],
      items: [
        { label: 'Two AA in series', unit: 'V', min: 0.6, max: 3.6, notes: [
          { below: 2.4, say: 'One or both cells are used up. Fresh ones read about 3.1 V together.' },
          { below: 3.6, say: '1.5 V + 1.5 V ≈ 3 V. Series adds the push.' },
        ] },
      ],
      skip: 'I don’t have AA batteries yet. Skip for now.',
      explain: 'Series cells add their volts. That’s how a flashlight with 2 AA gets 3 V, and a 9 V battery is six small cells in series inside.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Series', 'What happens'],
      rows: [
        ['Paths', 'One'],
        ['Current', 'Same everywhere'],
        ['Volts', 'Shared between the loads'],
        ['Resistance', 'Add them up'],
        ['One break', 'Everything stops'],
      ],
      note: 'Beads on one string.',
    },
  ],
  reference: {
    terms: [
      { term: 'Series', meaning: 'Everything on one path, like beads on a string. One break stops it all.' },
      { term: 'Voltage drop', meaning: 'The push each load uses up. In series the drops add up to the source volts.' },
    ],
    formulas: [
      { name: 'Series resistance', formula: 'R total = R1 + R2 + R3 …', example: '2 Ω + 3 Ω + 5 Ω = 10 Ω' },
      { name: 'Series current', formula: 'I = V ÷ R total', example: '12 V ÷ (2 Ω + 4 Ω) = 2 A' },
    ],
  },
  cards: [
    { id: 'series.word', type: 'type', prompt: 'Loads on one single path are wired in …', answer: 'series' },
    { id: 'series.break', type: 'pick', prompt: 'In series, one bulb breaks. The others…', options: ['All go out', 'Stay on', 'Get brighter', 'Flicker'], correct: 0 },
    { id: 'series.ohms', type: 'number', gen: 'series-ohms' },
    { id: 'series.amps', type: 'number', gen: 'series-amps' },
    { id: 'series.current', type: 'pick', prompt: 'In a series circuit, the current is…', options: ['The same everywhere', 'Biggest at the first load', 'Zero at the last load', 'Split between loads'], correct: 0 },
    { id: 'series.volts', type: 'pick', prompt: 'In series, the volts are…', options: ['Shared between the loads', 'Full at each load', 'Doubled', 'Zero'], correct: 0 },
    { id: 'series.switch', type: 'pick', prompt: 'A light switch is wired … with its light.', options: ['In series', 'In parallel', 'To ground', 'Backwards'], correct: 0 },
    { id: 'series.more', type: 'pick', prompt: 'Add more bulbs in series and the current…', options: ['Goes down', 'Goes up', 'Stays the same', 'Reverses'], correct: 0 },
  ],
};
