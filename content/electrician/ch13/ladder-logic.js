// Chapter 13, section 2: ladder logic. Drawn like relay circuits.

export const section = {
  id: 'ladder-logic',
  title: 'Ladder logic',
  screens: [
    {
      type: 'choice',
      prompt: 'PLC programs are often drawn as **ladder logic**: two side rails and rungs between them. Why does it look like that?',
      options: ['It copies old relay wiring drawings, so electricians can read it', 'It is random', 'It is for climbing'],
      correct: 0,
      why: { 1: 'It was designed on purpose.', 2: 'No.' },
      explain: 'Left rail = power, right rail = return. Each rung is a little circuit: conditions on the left, an output on the right.',
    },
    {
      type: 'sort',
      prompt: 'Match the ladder symbol to its meaning.',
      bins: ['Normally open contact  ] [', 'Normally closed contact  ]/[', 'Output coil  ( )'],
      items: [
        { label: 'True when the input is ON', bin: 0, why: '] [ passes when the bit is on.' },
        { label: 'True when the input is OFF', bin: 1, why: ']/[ passes when the bit is off.' },
        { label: 'Turns an output on when the rung is true', bin: 2, why: '( ) is the coil.' },
      ],
      explain: 'Contacts in **series** on a rung = AND. Contacts in **parallel** = OR.',
    },
    {
      type: 'choice',
      prompt: 'A rung: **] START [** in parallel with **] MOTOR [**, then **]/ STOP [**, then **( MOTOR )**. What is it?',
      options: ['The start-stop seal-in circuit from Chapter 11', 'A timer', 'A short circuit'],
      correct: 0,
      why: { 1: 'No timer here.', 2: 'No.' },
      explain: 'Same logic, now in software. The MOTOR contact beside START is the seal-in. Your Chapter 11 skills carry straight over.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Symbol', 'Means'],
      rows: [
        ['] [', 'Normally open: true when ON'],
        [']/[', 'Normally closed: true when OFF'],
        ['( )', 'Output coil'],
        ['Series', 'AND'],
        ['Parallel', 'OR'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Ladder logic', meaning: 'A PLC language drawn like relay circuits: rails and rungs.' },
      { term: 'Rung', meaning: 'One line of logic: conditions on the left, output on the right.' },
      { term: 'Series / parallel', meaning: 'In ladder logic: AND / OR.' },
    ],
  },
  cards: [
    { id: 'ladder-logic.no', type: 'pick', prompt: '] [ in ladder logic is…', options: ['A normally open contact', 'A coil', 'A timer', 'A fuse'], correct: 0 },
    { id: 'ladder-logic.coil', type: 'pick', prompt: '( ) in ladder logic is…', options: ['An output coil', 'An input', 'A ground', 'A comment'], correct: 0 },
    { id: 'ladder-logic.and', type: 'pick', prompt: 'Contacts in series on a rung mean…', options: ['AND', 'OR', 'NOT', 'Nothing'], correct: 0 },
    { id: 'ladder-logic.or', type: 'pick', prompt: 'Contacts in parallel mean…', options: ['OR', 'AND', 'NOT', 'Stop'], correct: 0 },
    { id: 'ladder-logic.rung', type: 'type', prompt: 'One line of a ladder program is a …', answer: 'rung' },
  ],
};
