// Chapter 1: atoms, charge, loose electrons, and what current really is.
// Facts: copper has 29 electrons in shells of 2, 8, 18 and 1. Electron drift in household
// wiring is well under a millimeter per second, but the push travels almost instantly.

export const section = {
  id: 'atoms',
  title: 'Atoms and electrons',
  screens: [
    {
      type: 'choice',
      prompt: 'Everything is made of atoms. This is one copper atom. Which part moves around the outside?',
      visual: { kind: 'atom' },
      options: ['Electrons', 'The nucleus', 'Nothing moves'],
      correct: 0,
      why: {
        1: 'The nucleus is the red middle. It stays put.',
        2: 'Look closely: the blue dots are circling.',
      },
      explain: 'Electrons zoom around the nucleus. Electrons have a **negative (−)** charge. The nucleus holds **protons**, which have a **positive (+)** charge.',
    },
    {
      type: 'choice',
      prompt: 'Opposite charges pull together. What do a **+** and a **−** do?',
      options: ['Pull together', 'Push apart', 'Nothing'],
      correct: 0,
      why: {
        1: 'Push apart is what two of the same charge do: + and +, or − and −.',
        2: 'Charges always pull or push. Opposites pull.',
      },
      explain: 'Like magnets: opposites pull, sames push. The + nucleus pulls on the − electrons. That pull keeps them circling.',
    },
    {
      type: 'goal',
      prompt: 'One electron is held much more loosely than the rest. **Tap it**, then press Check.',
      visual: { kind: 'atom', unlock: ['pick'] },
      target: { picked: 'outer' },
      hint: 'The pull gets weaker with distance. Look for the electron **farthest** from the nucleus.',
      explain: 'Copper’s outer ring has just **one** electron, far from the nucleus. It is held loosely, so it can hop from atom to atom. That is why wires are made of copper.',
    },
    {
      type: 'choice',
      prompt: 'A copper wire is packed with loose electrons. Right now they just jiggle. What makes them all move one way?',
      visual: { kind: 'electron-wire', on: false },
      options: ['A push from a battery', 'Bending the wire', 'Nothing can'],
      correct: 0,
      why: {
        1: 'Bending changes the shape, not the push. Something has to shove the electrons.',
        2: 'Something can. Remember the pump in the water loop?',
      },
      after: { on: true },
      explain: 'The battery’s push (**voltage**) moves every loose electron along. Electrons moving along a wire is **current**.',
    },
    {
      type: 'choice',
      prompt: 'Watch the electrons with the switch on. How fast is each one moving?',
      visual: { kind: 'electron-wire', on: true },
      options: ['Very slowly', 'Faster than a car', 'At the speed of light'],
      correct: 0,
      why: {
        1: 'Watch a single dot. It crawls.',
        2: 'The push travels that fast, but each electron crawls. Watch one dot.',
      },
      explain: 'Very slowly: in a house wire, each electron drifts **less than a millimeter a second**.',
    },
    {
      type: 'choice',
      prompt: 'Electrons crawl. So why does a light come on the moment you flip the switch?',
      visual: { kind: 'electron-wire', on: false, unlock: ['switch'] },
      options: ['The wire is already full of electrons', 'Electrons are secretly fast', 'The bulb was already on'],
      correct: 0,
      why: {
        1: 'They really are slow. The trick is what’s already in the wire.',
        2: 'Try the switch: the bulb starts dark and lights the instant you switch on.',
      },
      explain: 'The wire is already full. Like a tube packed with marbles: push one in at one end, and one pops out the other end **at once**.',
    },
    {
      type: 'choice',
      prompt: 'Electrons are negative (−). Which end of a battery do they flow **out** of?',
      options: ['The − end', 'The + end'],
      correct: 0,
      why: { 1: 'Electrons are − and are pushed away from −, toward +.' },
      explain: 'Electrons flow from − to +. Heads-up: many books draw current going **+ to −**. That’s called **conventional current**, an older habit. Both give the same math.',
    },
    {
      type: 'recap',
      prompt: 'The tiny parts behind every wire.',
      columns: ['Part', 'Charge', 'Where / what'],
      rows: [
        ['Proton', '+ positive', 'in the nucleus'],
        ['Electron', '− negative', 'circles the nucleus; loose ones can move'],
        ['Current', '—', 'loose electrons moving along a wire'],
      ],
      note: 'Copper has one loose outer electron. That one electron is why copper makes great wire.',
    },
  ],
};
