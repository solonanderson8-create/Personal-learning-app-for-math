// Chapter 1: Ohm's law. E = I × R (E voltage, I current, R resistance), and its two turn-arounds.
// Slider screens hide the Flow number (`hide: ['amps']`) so it must be worked out, not watched.

export const section = {
  id: 'ohms-law',
  title: "Ohm's law",
  screens: [
    {
      type: 'goal',
      prompt: 'The pipe is **3 ohms**. Set the push to get **4 amps**. The flow number is hidden, so work it out. Then press Check.',
      visual: { kind: 'flow-loop', volts: 2, ohms: 3, hide: ['amps'], unlock: ['volts'] },
      target: { amps: 4 },
      explain: '12 volts ÷ 3 ohms = 4 amps. You just used **Ohm’s law**.',
    },
    {
      type: 'choice',
      prompt: 'Which rule did you just use?',
      options: ['amps = volts ÷ ohms', 'amps = volts × ohms', 'amps = volts + ohms'],
      correct: 0,
      why: {
        1: 'Multiplying would make more resistance give more flow. Narrow pipes slow things down.',
        2: 'Adding would make more resistance give more flow. It divides.',
      },
      explain: '**Amps = volts ÷ ohms.** More push, more amps. More resistance, fewer amps.',
    },
    {
      type: 'number',
      prompt: 'Find the amps.',
      gen: 'ohm-amps',
      explain: 'Volts ÷ ohms = amps.',
    },
    {
      type: 'choice',
      prompt: 'Turn it around. You know the amps and the ohms. How do you get the volts?',
      options: ['volts = amps × ohms', 'volts = amps ÷ ohms', 'volts = ohms ÷ amps'],
      correct: 0,
      why: {
        1: 'Check it: 4 amps through 3 ohms needed 12 volts. Does 4 ÷ 3 make 12?',
        2: 'Check it: 4 amps through 3 ohms needed 12 volts. Does 3 ÷ 4 make 12?',
      },
      explain: 'Volts = amps × ohms. Electricians write it **E = I × R**: E for voltage, I for current, R for resistance.',
    },
    {
      type: 'number',
      prompt: 'Find the volts.',
      gen: 'ohm-volts',
      explain: 'Amps × ohms = volts.',
    },
    {
      type: 'choice',
      prompt: 'Last one. How do you find the ohms?',
      options: ['ohms = volts ÷ amps', 'ohms = volts × amps', 'ohms = amps ÷ volts'],
      correct: 0,
      why: {
        1: 'volts × amps gives watts (power), not ohms.',
        2: 'Check it: 12 volts and 4 amps came from 3 ohms. Does 4 ÷ 12 make 3?',
      },
      explain: 'Ohms = volts ÷ amps. Memory trick, the **Ohm’s law triangle**: E on top, I and R side by side below. Cover the one you want, and what’s left is the rule.',
    },
    {
      type: 'number',
      prompt: 'Find the ohms.',
      gen: 'ohm-ohms',
      explain: 'Volts ÷ amps = ohms.',
    },
    {
      type: 'goal',
      prompt: 'The push is **12 volts**. Set the narrow pipe to get **2 amps**. The flow is hidden again. Then press Check.',
      visual: { kind: 'flow-loop', volts: 12, ohms: 1, hide: ['amps'], unlock: ['ohms'] },
      target: { amps: 2 },
      explain: '12 volts ÷ 6 ohms = **2 amps**.',
    },
    {
      type: 'recap',
      prompt: 'Ohm’s law: one rule, three ways round.',
      columns: ['To find', 'Rule', 'Letters'],
      rows: [
        ['Amps', 'volts ÷ ohms', 'I = E ÷ R'],
        ['Volts', 'amps × ohms', 'E = I × R'],
        ['Ohms', 'volts ÷ amps', 'R = E ÷ I'],
      ],
      note: 'Power joins in too: watts = volts × amps, written **P = E × I**.',
    },
  ],
};
