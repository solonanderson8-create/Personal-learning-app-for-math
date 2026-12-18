// Chapter 2, section 3: meet your meter. The virtual meter copies the owner's Kaiweets HT118E.
// Visual 'meter' options: dial, mode, red, black, target, flipped, choices,
// unlock: dial / func / leads / target / flip. See js/visuals/meter.js.

export const section = {
  id: 'meter-parts',
  title: 'Meet your meter',
  screens: [
    {
      type: 'choice',
      prompt: 'This is your meter. It has **4 holes** (jacks) at the bottom. Which one does the **black** lead always go in?',
      visual: { kind: 'meter', dial: 'off', red: null, black: null },
      options: ['COM', '10A', 'mA', 'VΩHz%Live'],
      correct: 0,
      why: {
        1: '10A is only for measuring big currents. That is a later chapter.',
        2: 'mA is only for measuring small currents. That is a later chapter.',
        3: 'That one is for the **red** lead.',
      },
      explain: '**COM** means "common". The black lead lives there for everything you do. It is the return side of the loop through the meter.',
    },
    {
      type: 'goal',
      prompt: 'Plug in the leads: **black** into COM, **red** into VΩ (VΩHz%Live).',
      visual: { kind: 'meter', dial: 'off', red: null, black: null, unlock: ['leads'] },
      target: { black: 'com', red: 'v' },
      explain: 'Red in **VΩ** measures volts, ohms and beeps. The **10A** and **mA** holes are for measuring amps. Leaving red in an amps hole is the #1 way people blow a meter’s fuse.',
    },
    {
      type: 'goal',
      prompt: 'Turn the dial to **V** (volts). Tap the dial or use the arrows.',
      visual: { kind: 'meter', dial: 'off', unlock: ['dial'] },
      target: { dial: 'v' },
      explain: 'The **V** setting measures voltage. It does both **DC** (batteries) and **AC** (wall power). The **FUNC** button switches between them.',
    },
    {
      type: 'goal',
      prompt: 'Now turn the dial to **Ω** (ohms).',
      visual: { kind: 'meter', dial: 'v', unlock: ['dial'] },
      target: { dial: 'ohm' },
      explain: 'The **Ω** spot has three jobs: ohms **Ω**, continuity (the beep) **•)))** and diode test **▸|**. FUNC steps through them.',
    },
    {
      type: 'goal',
      prompt: 'Set the meter to **continuity** (the beep): dial on Ω, then press **FUNC** until you see **•)))**.',
      visual: { kind: 'meter', dial: 'off', unlock: ['dial', 'func'] },
      target: { dial: 'ohm', mode: 'beep' },
      explain: 'Continuity mode beeps when there is a good, unbroken path. You will use it a lot.',
    },
    {
      type: 'choice',
      prompt: 'What does the **HOLD** button do?',
      options: ['Freezes the number on the screen', 'Turns the meter off', 'Switches AC to DC'],
      correct: 0,
      why: {
        1: 'OFF on the dial turns it off.',
        2: 'FUNC does that.',
      },
      explain: 'HOLD freezes the reading so you can look after moving the probes. Careful: a frozen number is **not live**. If HOLD is on, the screen can lie to you.',
    },
    {
      type: 'choice',
      prompt: 'Your meter says **CAT III 1000V / CAT IV 600V**. What does that tell you?',
      options: ['Its safety rating: how big a power surge it is built to survive', 'The battery size inside', 'How many settings it has'],
      correct: 0,
      why: {
        1: 'The battery is under the back cover. CAT is about safety.',
        2: 'CAT is a safety category, not a count.',
      },
      explain: 'Higher CAT = built for places closer to the power company, where surges are bigger. **CAT IV** covers the service where power enters a building, so yours is good for house work. Your leads must be rated too.',
    },
    {
      type: 'choice',
      prompt: 'Before you measure anything, what do you check on the leads?',
      options: ['Cracks, cuts or bare metal on the insulation', 'That they are the same length', 'Nothing, leads never wear out'],
      correct: 0,
      why: {
        1: 'Length doesn’t matter. Damage does.',
        2: 'Leads get bent, stepped on and nicked all the time.',
      },
      explain: 'A crack in the insulation can put **you** in the loop. Damaged leads go in the bin, not back in the bag.',
    },
    {
      type: 'recap',
      prompt: 'Recap: your meter',
      columns: ['Part', 'What it does'],
      rows: [
        ['COM jack', 'Black lead. Always.'],
        ['VΩ jack', 'Red lead for volts, ohms and beeps'],
        ['10A / mA jacks', 'Only for measuring amps (later)'],
        ['V on the dial', 'Volts: FUNC switches DC / AC'],
        ['Ω on the dial', 'Ohms, beep •))), diode ▸|: FUNC switches'],
        ['HOLD', 'Freezes the screen (not live!)'],
        ['CAT IV 600V', 'Safety rating for big surges'],
      ],
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'COM', meaning: 'The jack for the **black** lead. Always.' },
      { term: 'VΩHz%Live', meaning: 'The jack for the **red** lead: volts, ohms, beep.' },
      { term: '10A and mA jacks', meaning: 'Only for measuring amps (later). Red left here + a battery = short, blown fuse.' },
      { term: 'FUNC', meaning: 'Switches modes: on V, DC ↔ AC. On Ω: ohms → beep → diode.' },
      { term: 'HOLD', meaning: 'Freezes the screen. A frozen number is **not live**.' },
      { term: 'CAT rating', meaning: 'How big a surge the meter survives. Yours: CAT III 1000 V / CAT IV 600 V.' },
    ],
  },
  cards: [
    { id: 'meter-parts.com', type: 'type', prompt: 'The black lead always goes in the jack called…', answer: 'com' },
    { id: 'meter-parts.red', type: 'pick', prompt: 'For volts, ohms and continuity, the red lead goes in…', options: ['VΩHz%Live', '10A', 'mA', 'COM'], correct: 0 },
    { id: 'meter-parts.fuse', type: 'pick', prompt: 'A common way to blow a meter’s fuse is…', options: ['Leaving the red lead in an amps hole', 'Pressing HOLD', 'Turning the dial to OFF', 'Using the black lead'], correct: 0 },
    { id: 'meter-parts.func', type: 'pick', prompt: 'On the V setting, which button switches between DC and AC?', options: ['FUNC', 'HOLD', 'MAX/MIN', 'The light button'], correct: 0 },
    { id: 'meter-parts.beep', type: 'pick', prompt: 'The symbol •))) on the screen means…', options: ['Continuity (beep) mode', 'Volts', 'Battery low', 'Bluetooth'], correct: 0 },
    { id: 'meter-parts.hold', type: 'pick', prompt: 'If HOLD is on, the screen…', options: ['Shows a frozen old reading', 'Shows a live reading', 'Is off', 'Shows amps'], correct: 0 },
    { id: 'meter-parts.cat', type: 'pick', prompt: 'A CAT rating on a meter tells you…', options: ['How big a surge it is built to survive', 'Its battery size', 'Its colour', 'How many settings it has'], correct: 0 },
    { id: 'meter-parts.leads', type: 'pick', prompt: 'A test lead with cracked insulation should be…', options: ['Thrown out and replaced', 'Taped and used', 'Used carefully', 'Used only on AC'], correct: 0 },
  ],
};
