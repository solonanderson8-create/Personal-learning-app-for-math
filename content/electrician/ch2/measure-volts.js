// Chapter 2, section 4: measuring volts on a battery — virtual first, then a real lab.

export const section = {
  id: 'measure-volts',
  title: 'Measuring volts',
  screens: [
    {
      type: 'goal',
      prompt: 'The leads are plugged in. Turn the dial to **V** and touch the probes to the **9 V battery**.',
      visual: { kind: 'meter', dial: 'off', unlock: ['dial', 'target'], choices: ['none', '9v', 'aa'] },
      target: { dial: 'v', mode: 'dc', target: '9v', value: 9.38 },
      explain: 'Red probe on **+**, black on **−**. The meter shows the push between the two ends: **9.38 volts**.',
    },
    {
      type: 'choice',
      prompt: 'The battery says **9 V** on the label, but the meter says **9.38**. Is something wrong?',
      visual: { kind: 'meter', dial: 'v', target: '9v' },
      options: ['No: a fresh 9 V battery often reads a bit over 9', 'Yes: it should be exactly 9.00', 'Yes: the meter is broken'],
      correct: 0,
      why: {
        1: 'Labels are round names, not exact numbers.',
        2: 'The meter is fine. Real parts are never exactly their label.',
      },
      explain: 'The label is a **nominal** (named) value. A fresh 9 V battery reads around 9.4–9.6. As it gets used, the number drops.',
    },
    {
      type: 'choice',
      prompt: 'Now the probes are swapped: red on −, black on +. What does the **minus sign** mean?',
      visual: { kind: 'meter', dial: 'v', target: '9v', flipped: true },
      options: ['The probes are backwards: red is on the − end', 'The battery is broken', 'Negative volts are dangerous'],
      correct: 0,
      why: {
        1: 'Same battery, same 9.38. Only the sign changed.',
        2: 'Nothing bad happens. The meter just tells you which way round you are.',
      },
      explain: 'A minus sign only means red is on the lower side. On DC that is harmless, and handy: it tells you which end is **+**.',
    },
    {
      type: 'goal',
      prompt: 'This meter is on V but reads **0.000** on the battery. Look at the screen. Fix it.',
      visual: { kind: 'meter', dial: 'v', mode: 'ac', target: '9v', unlock: ['func'] },
      target: { mode: 'dc', value: 9.38 },
      explain: 'Batteries make **DC** (direct current: one direction). Wall power is **AC** (alternating: back and forth). On your real meter, check the screen says DC. If it says AC, press **FUNC**.',
    },
    {
      type: 'goal',
      prompt: 'From scratch: plug in the leads, set the dial, and measure the **AA battery**.',
      visual: { kind: 'meter', dial: 'off', red: null, black: null, unlock: ['leads', 'dial', 'func', 'target'], choices: ['none', '9v', 'aa', 'wire'] },
      target: { black: 'com', red: 'v', dial: 'v', mode: 'dc', target: 'aa', value: 1.56 },
      explain: 'A fresh AA is about **1.5–1.6 V**. You just did the full routine: leads, dial, DC, probes.',
    },
    {
      type: 'choice',
      prompt: 'Someone sets the dial to **mV** and touches the 9 V battery. The screen says **OL**. Why?',
      visual: { kind: 'meter', dial: 'mv', target: '9v' },
      options: ['OL = over limit: 9 V is far too big for the millivolt setting', 'OL means the battery is dead', 'OL means the leads are in backwards'],
      correct: 0,
      why: {
        1: 'A dead battery would read a small number, not OL.',
        2: 'Backwards leads give a minus sign, not OL.',
      },
      explain: '**mV** is for thousandths of a volt. 9 V is thousands of millivolts, too big, so the meter says **OL** (over limit). Turn back to **V**.',
    },
    {
      type: 'lab',
      prompt: 'Now with your real meter.',
      steps: [
        'Black lead into **COM**. Red lead into **VΩHz%Live**.',
        'Turn the dial to **V**.',
        'Check the screen says **DC** (⎓). If it says AC, press **FUNC**.',
        'Press the **red** probe on the battery’s **+** and the **black** probe on **−**.',
        'Type the number on the screen.',
      ],
      items: [
        { label: '9 V battery', unit: 'V', min: 1, max: 10.5, notes: [
          { below: 7, say: 'That battery is nearly used up.' },
          { below: 9, say: 'That battery is used, but still working.' },
          { below: 10.5, say: 'That battery is fresh.' },
        ] },
        { label: 'AA battery', unit: 'V', min: 0.3, max: 1.8, notes: [
          { below: 1.2, say: 'That AA is mostly used up.' },
          { below: 1.45, say: 'That AA is partly used.' },
          { below: 1.8, say: 'That AA is fresh.' },
        ] },
      ],
      skip: 'I don’t have a battery yet. Skip for now.',
      explain: 'You just measured voltage on a real part. Turn the dial back to **OFF** to save the meter’s battery.',
    },
    {
      type: 'recap',
      prompt: 'Recap: measuring DC volts',
      columns: ['Step', 'Do this'],
      rows: [
        ['1', 'Black in COM, red in VΩ'],
        ['2', 'Dial to V'],
        ['3', 'Screen says DC (FUNC if it says AC)'],
        ['4', 'Red on +, black on −'],
        ['5', 'Read it. Minus sign = probes swapped. OL = wrong range'],
      ],
      note: 'Batteries are DC. Wall power is AC.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'DC', meaning: 'Direct current: one direction. Batteries.' },
      { term: 'AC', meaning: 'Alternating current: back and forth. Wall power.' },
      { term: 'OL', meaning: 'Over limit: too big for this setting (or, on ohms, no path).' },
      { term: 'Minus sign', meaning: 'Probes are swapped: red is on −. Harmless on DC.' },
      { term: 'Nominal', meaning: 'The rounded label value. A fresh "9 V" battery reads about 9.4–9.6 V.' },
    ],
    steps: [
      { title: 'Measure DC volts', steps: ['Black lead into COM, red into VΩHz%Live', 'Dial to V', 'Screen says DC (press FUNC if it says AC)', 'Red probe on +, black on −', 'Read it. Turn the dial to OFF when done'] },
    ],
  },
  cards: [
    { id: 'measure-volts.dial', type: 'pick', prompt: 'To measure a battery, the dial goes on…', options: ['V', 'Ω', 'mA', 'NCV'], correct: 0 },
    { id: 'measure-volts.dc', type: 'type', prompt: 'Batteries make (2 letters)… current', answer: 'dc' },
    { id: 'measure-volts.ac', type: 'pick', prompt: 'Wall power is…', options: ['AC: it goes back and forth', 'DC: one direction only', 'Static', 'Not electricity'], correct: 0 },
    { id: 'measure-volts.minus', type: 'pick', prompt: 'The meter shows −9.38 V on a battery. That means…', options: ['Red is on the − end', 'The battery is dead', 'The meter is broken', 'It is AC'], correct: 0 },
    { id: 'measure-volts.ol', type: 'pick', prompt: 'OL on the screen means…', options: ['Over limit: too big for this setting', 'Old leads', 'Off line', 'Out of luck'], correct: 0 },
    { id: 'measure-volts.zero', type: 'pick', prompt: 'On V, a battery reads 0.000 and the screen says AC. Fix it by…', options: ['Pressing FUNC to switch to DC', 'Swapping the leads', 'Turning to mV', 'Pressing HOLD'], correct: 0 },
    { id: 'measure-volts.nominal', type: 'pick', prompt: 'A fresh 9 V battery usually reads…', options: ['A bit over 9 V', 'Exactly 9.000 V', 'About 1.5 V', 'About 120 V'], correct: 0 },
    { id: 'measure-volts.aa', type: 'pick', prompt: 'A fresh AA battery reads about…', options: ['1.5–1.6 V', '9 V', '0.5 V', '12 V'], correct: 0 },
  ],
};
