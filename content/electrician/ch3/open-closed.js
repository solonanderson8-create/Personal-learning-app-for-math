// Chapter 3, section 2: open and closed circuits.

export const section = {
  id: 'open-closed',
  title: 'Open vs closed',
  screens: [
    {
      type: 'choice',
      prompt: 'A drawbridge is **open**. Can cars cross?',
      options: ['No: there is a gap', 'Yes: open means go'],
      correct: 0,
      why: { 1: 'Careful: "open" means there is a gap. That trips up a lot of people.' },
      explain: 'Same with circuits: **open = a gap = no flow**. **Closed = complete = flow.** Opposite of a door or a tap!',
    },
    {
      type: 'goal',
      prompt: 'Make this an **open** circuit.',
      visual: { kind: 'circuit', layout: 'series', n: 2, closed: true, unlock: ['switch'] },
      target: { closed: false },
      explain: 'Switch off opens the loop. The gap stops the current everywhere in the loop at once.',
    },
    {
      type: 'goal',
      prompt: 'The switch is on, but a bulb filament can break. Break one and watch.',
      visual: { kind: 'circuit', layout: 'series', n: 2, closed: true, unlock: ['break'] },
      target: { broken: 1 },
      explain: 'A broken filament is also an **open**. In this loop there is only one path, so everything stops.',
    },
    {
      type: 'sort',
      prompt: 'Open or closed?',
      bins: ['Open (no flow)', 'Closed (flow)'],
      items: [
        { label: 'Switch turned off', bin: 0, why: 'Off = gap.' },
        { label: 'Wire cut by a nail', bin: 0, why: 'A cut wire is a gap.' },
        { label: 'Loose wire under a screw', bin: 0, why: 'No contact = gap. A loose connection can also spark and heat up.' },
        { label: 'Switch on, bulb glowing', bin: 1, why: 'Glowing means current flows: complete loop.' },
        { label: 'Blown fuse', bin: 0, why: 'A fuse opens on purpose to stop too much current.' },
      ],
      explain: 'Electricians call any unwanted gap "an open". Finding opens is daily work.',
    },
    {
      type: 'choice',
      prompt: 'A circuit is dead. Which meter test finds an open (with the power **off**)?',
      options: ['Continuity (the beep)', 'Measuring volts', 'Hz'],
      correct: 0,
      why: { 1: 'Volts tell you about push, not the gap, and need power on.', 2: 'Hz measures how fast AC alternates.' },
      explain: 'Chapter 2: no beep = no path = an open. Power OFF first, always.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Word', 'Means', 'Flow?'],
      rows: [
        ['Closed', 'Complete loop', 'Yes'],
        ['Open', 'A gap somewhere', 'No'],
        ['An open', 'An unwanted gap (cut, loose, broken)', 'No'],
      ],
      note: 'Open = gap = no flow. Think drawbridge, not door.',
    },
  ],
  reference: {
    terms: [
      { term: 'Closed circuit', meaning: 'A complete loop: current flows.' },
      { term: 'Open circuit', meaning: 'A gap somewhere: no current. Like an open drawbridge.' },
      { term: 'An open', meaning: 'An unwanted gap: cut wire, loose screw, broken filament.' },
    ],
    steps: [
      { title: 'Find an open', steps: ['Turn the power off and prove it dead', 'Set the meter to continuity •)))', 'Test the tester (probes together)', 'Check each piece of the path', 'No beep = the open is there'] },
    ],
  },
  cards: [
    { id: 'open-closed.open', type: 'pick', prompt: 'An open circuit means…', options: ['There is a gap: no flow', 'Current flows freely', 'Too much current', 'The switch is on'], correct: 0 },
    { id: 'open-closed.closed', type: 'pick', prompt: 'A closed circuit means…', options: ['A complete loop: current flows', 'A gap', 'The breaker tripped', 'The wire is cut'], correct: 0 },
    { id: 'open-closed.word', type: 'type', prompt: 'A switch turned off makes the circuit … (open or closed)', answer: 'open' },
    { id: 'open-closed.loose', type: 'pick', prompt: 'A loose wire under a screw is…', options: ['An open (and can heat up)', 'A short', 'Fine', 'A ground'], correct: 0 },
    { id: 'open-closed.find', type: 'pick', prompt: 'With power off, an open is found with…', options: ['Continuity (no beep)', 'Volts', 'Hz', 'The NCV tester'], correct: 0 },
    { id: 'open-closed.fuse', type: 'pick', prompt: 'A blown fuse leaves the circuit…', options: ['Open', 'Closed', 'Shorted', 'Grounded'], correct: 0 },
  ],
};
