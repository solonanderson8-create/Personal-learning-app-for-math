// Chapter 2, section 1: why shock hurts. Amps through the body do the harm; volts are the push.
// Numbers are OSHA's rough textbook values (see js/visuals/shock.js). Bodies vary.

export const section = {
  id: 'shock',
  title: 'Why shock hurts',
  screens: [
    {
      type: 'choice',
      prompt: 'A doorknob zap can be **thousands of volts**, yet it only stings. What actually hurts you?',
      options: ['The flow (amps) through your body', 'The push (volts)', 'The colour of the wire'],
      correct: 0,
      why: {
        1: 'The doorknob zap has huge volts but almost no flow, and only for a blink. Push alone is not the danger.',
        2: 'Colour only tells you what a wire is for. It does not change what electricity does to you.',
      },
      explain: 'It is the **current (amps)** going through you that does the harm. Volts are the push that drives it. Like a spray bottle vs a fire hose: same water, but the fire hose moves far more of it.',
    },
    {
      type: 'choice',
      prompt: 'A bird sits on one live power line and is fine. Why?',
      options: ['It is not part of a loop: current has nowhere to go through it', 'Birds don’t conduct', 'Power lines are not live'],
      correct: 0,
      why: {
        1: 'Birds are wet, salty and full of water, like us. They conduct.',
        2: 'They are very much live. The bird just never gives current a path out.',
      },
      explain: 'Current needs a **loop**. One wire alone is not a loop. Touch a live wire **and** something else (the ground, a pipe, another wire) and **you become the loop**.',
    },
    {
      type: 'choice',
      prompt: 'Dry skin is about **100,000 ohms**. A 120 V outlet pushes through it. How much current flows?',
      visual: { kind: 'shock', source: '120', skin: 'dry' },
      options: ['About 1.2 milliamps: a tingle', 'About 120 milliamps', 'About 12 amps'],
      correct: 0,
      why: {
        1: 'That would need much lower resistance. Try Ohm’s law: 120 ÷ 100,000.',
        2: 'Way too much. 120 ÷ 100,000 is a tiny number.',
      },
      explain: 'Ohm’s law: 120 ÷ 100,000 = 0.0012 amps. A **milliamp (mA)** is a thousandth of an amp, so that is **1.2 mA**. Your body is a high resistance when dry.',
    },
    {
      type: 'goal',
      prompt: 'Now get the hands **wet**. Change the skin, then press Check.',
      visual: { kind: 'shock', source: '120', skin: 'dry', unlock: ['skin'] },
      target: { band: 'deadly' },
      hint: 'Water lowers your resistance. Which skin is wettest?',
      explain: 'Wet skin is about **1,000 ohms**. 120 ÷ 1,000 = 0.12 A = **120 mA**. That is 100 times more current, and enough to stop breathing or the heart. Water and electricity never mix.',
    },
    {
      type: 'goal',
      prompt: 'Find a setting where the current makes your hand **lock onto the wire** (can’t let go).',
      visual: { kind: 'shock', source: '120', skin: 'dry', unlock: ['source', 'skin'] },
      target: { band: 'cant-let-go' },
      hint: 'Watch the scale. You need between 10 and 50 mA. Try the skin in between dry and wet.',
      explain: 'Above about **10 mA**, current clenches your muscles. Your hand grips harder and **can’t let go**, so the shock keeps going. That is why you test before you touch.',
    },
    {
      type: 'number',
      gen: 'shock-ma',
      prompt: '(a new problem appears here)',
      explain: 'Same Ohm’s law as Chapter 1, then × 1,000 to turn amps into milliamps.',
    },
    {
      type: 'choice',
      prompt: 'Why can you hold a **9 V battery** with dry hands?',
      options: ['Its push is too small to drive much current through skin', 'Batteries have no electrons', 'Batteries are always off'],
      correct: 0,
      why: {
        1: 'Everything has electrons. A battery pushes them round a loop.',
        2: 'A battery is always ready to push. That is why you can measure it.',
      },
      explain: '9 ÷ 100,000 = 0.00009 A = **0.09 mA**, below what you can feel. That is why your home labs use batteries. (A battery can still get hot if you **short** it: more on that later.)',
    },
    {
      type: 'sort',
      prompt: 'More danger or less danger?',
      bins: ['More danger', 'Less danger'],
      items: [
        { label: 'Wet hands', bin: 0, why: 'Water lowers your resistance, so more current flows.' },
        { label: 'Standing in a puddle', bin: 0, why: 'Wet ground makes an easy path out of your body: a better loop.' },
        { label: 'Metal ladder', bin: 0, why: 'Metal conducts. It can connect you to ground.' },
        { label: 'Dry fiberglass ladder', bin: 1, why: 'Fiberglass is an insulator. That is why electricians use it.' },
        { label: 'Rubber-soled work boots', bin: 1, why: 'Rubber is an insulator. It helps, but never trust it alone.' },
      ],
      explain: 'Anything that makes a better path out of your body raises the danger. Insulators (fiberglass, rubber, dry wood) lower it, but **testing first** is what keeps you safe.',
    },
    {
      type: 'recap',
      prompt: 'Recap: current through the body (rough numbers from OSHA; bodies differ)',
      columns: ['Current', 'What it does'],
      rows: [
        ['Under 1 mA', 'Can’t feel it'],
        ['1–5 mA', 'Tingle'],
        ['5–10 mA', 'Painful shock'],
        ['10–50 mA', 'Muscles lock: can’t let go'],
        ['Over 50 mA', 'Can stop breathing and the heart'],
      ],
      note: 'Amps hurt, volts push. Dry skin ≈ 100,000 Ω, wet skin ≈ 1,000 Ω. You become the loop when you touch live and ground.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Milliamp (mA)', meaning: 'A thousandth of an amp. 1 A = 1,000 mA.' },
      { term: 'What hurts', meaning: 'Current (amps) through your body. Volts are only the push.' },
      { term: 'Becoming the loop', meaning: 'Touch live **and** ground (or two wires) and current flows through you. One wire alone: no loop (the bird on the line).' },
      { term: 'Skin resistance', meaning: 'Dry ≈ 100,000 Ω. Wet ≈ 1,000 Ω. Rough OSHA numbers; bodies differ.' },
    ],
    formulas: [
      { name: 'Current through a body', formula: 'milliamps = volts ÷ ohms × 1,000', example: '120 V ÷ 1,000 Ω = 0.12 A = 120 mA' },
    ],
    steps: [
      { title: 'Current through the body (rough, OSHA)', steps: ['Under 1 mA: can’t feel it', '1–5 mA: tingle', '5–10 mA: painful shock', '10–50 mA: muscles lock, can’t let go', 'Over 50 mA: can stop breathing and the heart'] },
    ],
  },
  cards: [
    { id: 'shock.what-hurts', type: 'pick', prompt: 'What actually hurts you in a shock?', options: ['Current (amps) through the body', 'Voltage alone', 'The wire colour', 'The breaker size'], correct: 0 },
    { id: 'shock.loop', type: 'pick', prompt: 'A bird on one live wire is safe because…', options: ['It is not part of a loop', 'Birds don’t conduct', 'The wire is off', 'Feathers are metal'], correct: 0 },
    { id: 'shock.ma-word', type: 'type', prompt: 'A thousandth of an amp is a…', answer: 'milliamp', accept: ['milliamps', 'milliampere'] },
    { id: 'shock.dry', type: 'pick', prompt: 'Dry skin is roughly…', options: ['100,000 ohms', '1,000 ohms', '10 ohms', '1 ohm'], correct: 0 },
    { id: 'shock.wet', type: 'pick', prompt: 'Wet skin is roughly…', options: ['1,000 ohms', '100,000 ohms', '1,000,000 ohms', '0 ohms'], correct: 0 },
    { id: 'shock.let-go', type: 'pick', prompt: 'Above about 10 mA, current through your hand…', options: ['Locks your muscles so you can’t let go', 'Stops completely', 'Feels like nothing', 'Charges your body'], correct: 0 },
    { id: 'shock.deadly', type: 'pick', prompt: 'Current that can stop breathing and the heart starts around…', options: ['50 mA', '1 mA', '5 mA', '0.1 mA'], correct: 0 },
    { id: 'shock.calc', type: 'number', gen: 'shock-ma' },
    { id: 'shock.ladder', type: 'pick', prompt: 'Which ladder do electricians use?', options: ['Fiberglass', 'Aluminum', 'Steel', 'Any wet ladder'], correct: 0 },
  ],
};
