// Chapter 1 sample section: voltage, current and resistance as a pump, flow and a narrow pipe.
//
// Screen types (played by js/lesson.js):
//   choice — pick one option. `correct` is the index of the right one in `options`.
//            `why` (optional, per option) explains a wrong pick. `explain` shows after the right pick.
//            `visual` shows a picture; `after` changes the picture once answered right.
//   goal   — set a slider, then press Check. Right if the picture hits `target`; then `explain` shows.
//            Add `hide: ['amps']` to the visual to show "?" until Check (make them work it out).
//   sort   — put each item in a bin: { bins: [...], items: [{ label, bin, why }] }.
//   number — a fresh generated problem to type: { gen: '<name in js/generators/electric.js>' }.
//            Wrong → the answer + worked steps, then a new problem.
//   order  — tap steps in the right order: { items: [{ label, why }] } (why = said if tapped too early).
//   lab    — real meter lab: { steps: [...], items: [{ label, unit, min, max, notes: [{ below, say }] }], skip }.
//            The typed reading is checked against what that thing can really read (js/lab.js).
//   recap  — a summary table (`columns`, `rows`, `note`) and a Finish button.
//
// Visuals (js/visuals/): 'flow-loop' (volts, ohms, lamp, hide, unlock: volts/ohms),
// 'atom' (unlock: pick), 'electron-wire' (on, unlock: switch), 'tester' (material, unlock: material),
// 'meter' (owner's Kaiweets HT118E; see js/visuals/meter.js), 'shock' (source, skin, unlock: source/skin).
// A visual may offer hint(target) to explain a wrong Check, and lock() after a right one.
// Goals on non-number targets can give a `hint` for wrong checks.

export const section = {
  id: 'vcr',
  title: 'Voltage, current, resistance',
  screens: [
    {
      type: 'choice',
      prompt: 'A pump pushes water around a loop of pipe. If the pump pushes harder, what happens to the flow?',
      visual: { kind: 'flow-loop', volts: 3, ohms: 2 },
      options: ['More water flows', 'Less water flows', 'Nothing changes'],
      correct: 0,
      why: {
        1: 'Watch the pipe: a harder push moves water faster, not slower.',
        2: 'The push is what moves the water. Change the push, and the flow changes.',
      },
      after: { volts: 9 },
      explain: 'More push, more flow. In a wire, the push is called **voltage**. It is measured in **volts (V)**. A battery is the pump.',
    },
    {
      type: 'goal',
      prompt: 'Your turn. Set the **Push** so the flow is **3 amps**. Then press Check.',
      visual: { kind: 'flow-loop', volts: 1, ohms: 2, unlock: ['volts'] },
      target: { amps: 3 },
      explain: 'The flow in a wire is called **current**. It is measured in **amps (A)**. More volts gave you more amps.',
    },
    {
      type: 'choice',
      prompt: 'Which word means the push?',
      options: ['Voltage', 'Current', 'Resistance'],
      correct: 0,
      why: {
        1: 'Current is the flow, the water moving. The push comes from the pump.',
        2: 'Resistance is the narrow pipe, holding the flow back.',
      },
      explain: 'Voltage is the push. Think: **V**oltage = **V**igor of the pump.',
    },
    {
      type: 'choice',
      prompt: 'Now part of the pipe gets narrow. The push stays the same. What happens to the flow?',
      visual: { kind: 'flow-loop', volts: 6, ohms: 1 },
      options: ['More water flows', 'Less water flows', 'Nothing changes'],
      correct: 1,
      why: {
        0: 'A narrow pipe is harder to push through, like drinking through a skinny straw.',
        2: 'The narrow part holds the water back, so the whole loop slows down.',
      },
      after: { ohms: 4 },
      explain: 'The narrow pipe holds the flow back. In a wire, that is called **resistance**. It is measured in **ohms (Ω)**.',
    },
    {
      type: 'goal',
      prompt: 'The push is **12 volts**. Set the **Narrow pipe** so the flow is **4 amps**. Then press Check.',
      visual: { kind: 'flow-loop', volts: 12, ohms: 1, unlock: ['ohms'] },
      target: { amps: 4 },
      explain: 'More resistance, less current. You needed 3 ohms to slow 12 volts down to 4 amps.',
    },
    {
      type: 'choice',
      prompt: 'Which word means how much is flowing?',
      options: ['Current', 'Voltage', 'Resistance'],
      correct: 0,
      why: {
        1: 'Voltage is the push from the pump, not the flow itself.',
        2: 'Resistance is the narrow pipe that slows the flow.',
      },
      explain: 'Current is the flow. Like the current in a river: how much is moving past.',
    },
    {
      type: 'choice',
      prompt: 'Current is measured in…',
      options: ['Amps', 'Volts', 'Ohms'],
      correct: 0,
      why: {
        1: 'Volts measure the push (voltage).',
        2: 'Ohms measure the narrowness (resistance).',
      },
      explain: 'Current is measured in **amps (A)**. Volts for push, amps for flow, ohms for resistance.',
    },
    {
      type: 'choice',
      prompt: 'A wire is made thinner and longer. What happens to its resistance?',
      options: ['It goes up', 'It goes down', 'It stays the same'],
      correct: 0,
      why: {
        1: 'Think of a long, skinny straw. Is it easier or harder to drink through?',
        2: 'The size of the path matters, just like the narrow pipe did.',
      },
      explain: 'A long, skinny straw is hard to drink through. That is why big loads, like an oven, need **thick wires**.',
    },
    {
      type: 'choice',
      prompt: 'The push doubles. The narrow pipe stays the same. What happens to the current?',
      visual: { kind: 'flow-loop', volts: 4, ohms: 2 },
      options: ['It doubles', 'It halves', 'It stays the same'],
      correct: 0,
      why: {
        1: 'More push moves more water, not less.',
        2: 'The push changed, so the flow must change too.',
      },
      after: { volts: 8 },
      explain: 'Twice the push, twice the flow: 4 V gave 2 A, and 8 V gives 4 A. The rule is **current = voltage ÷ resistance**. That is **Ohm’s law**, coming later in this chapter.',
    },
    {
      type: 'recap',
      prompt: 'You learned the big three.',
      rows: [
        ['Voltage', 'the push', 'volts (V)'],
        ['Current', 'the flow', 'amps (A)'],
        ['Resistance', 'the narrow pipe', 'ohms (Ω)'],
      ],
      note: 'The water picture is not perfect. A wire is like a pipe that is already full: the push moves all the electrons at once.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Voltage (V)', meaning: 'The **push**, measured in **volts**. The battery is the pump.' },
      { term: 'Current (I)', meaning: 'The **flow**, measured in **amps (A)**.' },
      { term: 'Resistance (R)', meaning: 'What **holds back** the flow, measured in **ohms (Ω)**. Like a narrow pipe.' },
      { term: 'Long, thin wire', meaning: 'More resistance, like a long skinny straw. Big loads need thick wire.' },
    ],
  },
  cards: [
    { id: 'vcr.push-word', type: 'type', prompt: 'The push that moves electrons is called…', answer: 'voltage' },
    { id: 'vcr.flow-word', type: 'type', prompt: 'The flow of electrons is called…', answer: 'current' },
    { id: 'vcr.resist-word', type: 'type', prompt: 'Holding back the flow is called…', answer: 'resistance' },
    { id: 'vcr.volt-unit', type: 'pick', prompt: '**Voltage** is measured in…', options: ['Volts', 'Amps', 'Ohms', 'Watts'], correct: 0 },
    { id: 'vcr.amp-unit', type: 'pick', prompt: '**Current** is measured in…', options: ['Amps', 'Volts', 'Ohms', 'Watts'], correct: 0 },
    { id: 'vcr.ohm-unit', type: 'pick', prompt: '**Resistance** is measured in…', options: ['Ohms', 'Volts', 'Amps', 'Watts'], correct: 0 },
    { id: 'vcr.more-push', type: 'pick', prompt: 'More voltage, same resistance. The current…', options: ['Goes up', 'Goes down', 'Stays the same', 'Stops'], correct: 0 },
    { id: 'vcr.more-resist', type: 'pick', prompt: 'More resistance, same voltage. The current…', options: ['Goes down', 'Goes up', 'Stays the same', 'Doubles'], correct: 0 },
    { id: 'vcr.thin-wire', type: 'pick', prompt: 'A longer, thinner wire has…', options: ['More resistance', 'Less resistance', 'The same resistance', 'No resistance'], correct: 0, explain: 'Like a long skinny straw. That is why big loads need thick wire.' },
  ],
};
