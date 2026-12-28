// Chapter 6, section 3: wire colours, re-marking (sleeving and tape).

export const section = {
  id: 'wire-colors',
  title: 'Wire colours and marking',
  screens: [
    {
      type: 'sort',
      prompt: 'Which colours may each job use? (NEC 200.6 neutral, 250.119 ground)',
      bins: ['Neutral', 'Ground', 'Hot'],
      items: [
        { label: 'White', bin: 0, why: 'White = neutral.' },
        { label: 'Gray', bin: 0, why: 'Gray = neutral too.' },
        { label: 'Green', bin: 1, why: 'Green = ground.' },
        { label: 'Green with yellow stripe', bin: 1, why: 'Also ground.' },
        { label: 'Bare copper', bin: 1, why: 'Bare = ground.' },
        { label: 'Black', bin: 2, why: 'Hot.' },
        { label: 'Red', bin: 2, why: 'Hot (second hot, travelers).' },
        { label: 'Blue', bin: 2, why: 'Hot (often a third phase).' },
      ],
      explain: 'White/gray and green/bare are **reserved**. Hot can be any other colour.',
    },
    {
      type: 'choice',
      prompt: 'A cable runs to a switch: black and white only. The white is used as a **hot** going to the switch. What must you do?',
      options: ['Re-mark it as hot with black or red tape (or sleeving) at each end', 'Nothing', 'Paint the switch white'],
      correct: 0,
      why: { 1: 'The next person would think it is a neutral. That is how people get shocked.', 2: 'The switch colour doesn’t change the wire.' },
      explain: 'This is **re-identifying** (NEC 200.7). Wrap tape or slide coloured **sleeving** on it where it is visible. The NEC allows this in **cable** (like NM-B), not for single wires pulled in conduit.',
    },
    {
      type: 'choice',
      prompt: 'Can you re-mark a **green** wire to use it as a hot?',
      options: ['No: green and bare are only ever ground', 'Yes, with red tape', 'Only in conduit'],
      correct: 0,
      why: { 1: 'Never. Green always means ground.', 2: 'Not in conduit either.' },
      explain: 'Ground colours can never be used for anything else. (Big wires, 4 AWG and up, may be re-marked green at the ends to become a ground: only that direction.)',
    },
    {
      type: 'sort',
      prompt: 'Common (not code-required) colours for 3-phase systems. Sort them.',
      bins: ['208/120 V: black, red, blue', '480/277 V: brown, orange, yellow'],
      items: [
        { label: 'Black, red, blue', bin: 0, why: 'Lower voltage commercial: "BRB".' },
        { label: 'Brown, orange, yellow', bin: 1, why: 'Higher voltage: "BOY". The 480/277 V neutral is often gray.' },
      ],
      explain: 'These are **customs**, not national code. A job or a state may have its own rules. Always check the posted legend in the panel.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Colour', 'Job'],
      rows: [
        ['White, gray', 'Neutral (reserved)'],
        ['Green, green/yellow, bare', 'Ground (reserved)'],
        ['Black, red, blue, others', 'Hot'],
        ['White taped black/red', 'Re-identified hot (in cable)'],
      ],
      note: 'Colours can lie. Test before you touch.',
    },
  ],
  reference: {
    terms: [
      { term: 'Re-identify', meaning: 'Mark a wire for a different job with tape or sleeving, as the NEC allows (e.g. a white used as a hot in a switch loop).' },
      { term: 'Sleeving', meaning: 'Coloured tube slid over a wire end to mark it.' },
      { term: 'BRB / BOY', meaning: 'Common 3-phase colours: black-red-blue (208 V), brown-orange-yellow (480 V). Custom, not code.' },
    ],
    steps: [{ title: 'White used as a hot (switch loop)', steps: ['Only in cable', 'Wrap black or red tape on it at both ends', 'Wherever it is visible in a box', 'Test before you touch, always'] }],
  },
  cards: [
    { id: 'wire-colors.white', type: 'pick', prompt: 'White and gray are reserved for…', options: ['Neutral', 'Ground', 'Hot', 'Travelers'], correct: 0 },
    { id: 'wire-colors.green', type: 'pick', prompt: 'Green and bare are reserved for…', options: ['Ground', 'Neutral', 'Hot', 'Data'], correct: 0 },
    { id: 'wire-colors.remark', type: 'pick', prompt: 'A white used as a hot in a switch loop must be…', options: ['Re-marked with black or red tape', 'Left as is', 'Painted green', 'Cut off'], correct: 0 },
    { id: 'wire-colors.never', type: 'pick', prompt: 'A green wire can be re-marked as a hot…', options: ['Never', 'With red tape', 'In conduit', 'Outdoors'], correct: 0 },
    { id: 'wire-colors.boy', type: 'pick', prompt: 'Brown, orange, yellow usually means…', options: ['480 V 3-phase', '120 V house wiring', 'Data cables', 'Grounds'], correct: 0 },
    { id: 'wire-colors.sleeve', type: 'type', prompt: 'Coloured tube slid over a wire end to mark it:', answer: 'sleeving', accept: ['sleeve', 'heat shrink', 'heat-shrink'] },
  ],
};
