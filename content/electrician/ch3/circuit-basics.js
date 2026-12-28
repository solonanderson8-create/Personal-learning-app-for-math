// Chapter 3, section 1: what a circuit is. A loop with a source, a path and a load.

export const section = {
  id: 'circuit-basics',
  title: 'What a circuit is',
  screens: [
    {
      type: 'choice',
      prompt: 'Water only flows round a loop of pipe if the loop is **complete**. Electricity is the same. What does a circuit need?',
      options: ['A complete loop from the source, through the load, and back', 'Just one wire from the battery to the bulb', 'A wire that is as long as possible'],
      correct: 0,
      why: { 1: 'One wire is a dead end. Electrons need a way back to the battery.', 2: 'Length doesn’t matter. A complete loop does.' },
      explain: 'A **circuit** is a closed loop: out of the **source** (battery), through the **load** (bulb), and back. Like a bike chain: break one link and nothing turns.',
    },
    {
      type: 'goal',
      prompt: 'Close the switch so the bulb lights.',
      visual: { kind: 'circuit', layout: 'series', n: 1, unlock: ['switch'] },
      target: { allLit: true },
      explain: 'Switch on = the loop is complete. Current flows and the bulb lights.',
    },
    {
      type: 'sort',
      prompt: 'Every circuit has 3 jobs. Put each part in its job.',
      bins: ['Source (the push)', 'Path (the pipe)', 'Load (does the work)'],
      items: [
        { label: 'Battery', bin: 0, why: 'A battery is the pump: it gives the push (volts).' },
        { label: 'Copper wire', bin: 1, why: 'Wire is the pipe that carries the current.' },
        { label: 'Light bulb', bin: 2, why: 'The bulb turns electricity into light: that is the work.' },
        { label: 'Wall outlet power', bin: 0, why: 'The utility is the source for a house.' },
        { label: 'Toaster', bin: 2, why: 'It turns electricity into heat: a load.' },
        { label: 'Extension cord', bin: 1, why: 'A cord is just a path.' },
      ],
      explain: 'Source → path → load → path back. Every circuit you will ever wire has these.',
    },
    {
      type: 'choice',
      prompt: 'Do electrons get "used up" in the bulb?',
      options: ['No: the same electrons come back. The bulb uses their energy', 'Yes: the bulb eats them', 'Only on old bulbs'],
      correct: 0,
      why: { 1: 'Every electron that goes out comes back. Count them: same number.', 2: 'Bulb age has nothing to do with it.' },
      explain: 'Like a water wheel: the water isn’t used up, its **push** is. The current coming back equals the current going out.',
    },
    {
      type: 'choice',
      prompt: 'A **load** is anything that does work with electricity. Which is NOT a load?',
      options: ['A switch', 'A motor', 'A heater'],
      correct: 0,
      why: { 1: 'A motor turns electricity into motion: a load.', 2: 'A heater turns it into heat: a load.' },
      explain: 'A switch only opens or closes the path. It does no work itself.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job', 'Water picture'],
      rows: [
        ['Source', 'Gives the push (volts)', 'Pump'],
        ['Path', 'Carries the current', 'Pipe'],
        ['Load', 'Does the work', 'Water wheel'],
        ['Circuit', 'A complete loop', 'A loop of pipe'],
      ],
      note: 'No complete loop, no current.',
    },
  ],
  reference: {
    terms: [
      { term: 'Circuit', meaning: 'A complete loop: source → path → load → back. Like a bike chain.' },
      { term: 'Source', meaning: 'What gives the push: a battery, or the utility for a house.' },
      { term: 'Load', meaning: 'Anything that does work with electricity: bulb, motor, heater.' },
      { term: 'Path', meaning: 'The wires that carry the current there and back.' },
    ],
  },
  cards: [
    { id: 'circuit-basics.word', type: 'type', prompt: 'A complete loop that current flows around is a …', answer: 'circuit' },
    { id: 'circuit-basics.load-word', type: 'type', prompt: 'The part of a circuit that does the work (bulb, motor) is the …', answer: 'load' },
    { id: 'circuit-basics.needs', type: 'pick', prompt: 'A circuit needs…', options: ['A complete loop: source, path, load, back', 'One wire to the load', 'A switch to be off', 'Only a battery'], correct: 0 },
    { id: 'circuit-basics.source', type: 'pick', prompt: 'In a flashlight, the source is the…', options: ['Battery', 'Bulb', 'Switch', 'Case'], correct: 0 },
    { id: 'circuit-basics.used', type: 'pick', prompt: 'In a bulb, electrons are…', options: ['Not used up: their energy is', 'Used up', 'Turned into light', 'Stored'], correct: 0 },
    { id: 'circuit-basics.not-load', type: 'pick', prompt: 'Which is NOT a load?', options: ['A switch', 'A motor', 'A heater', 'A lamp'], correct: 0 },
  ],
};
