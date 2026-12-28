// Chapter 14, section 4: finding rules fast. Index, table of contents, key articles, key tables.

export const section = {
  id: 'finding-fast',
  title: 'Finding rules fast',
  screens: [
    {
      type: 'choice',
      prompt: 'Most licensing exams are open-book and timed. What wins?',
      options: ['Knowing WHERE to look, fast', 'Reading the whole book during the exam', 'Memorising every word'],
      correct: 0,
      why: { 1: 'No time.', 2: 'Impossible, and not needed.' },
      explain: 'Like knowing your toolbox: you don’t memorise every bolt, you know which drawer holds them.',
    },
    {
      type: 'order',
      prompt: 'A question asks about box fill. Tap the fastest path.',
      items: [
        { label: 'Think of the key word: "box"', why: 'Pick the main noun.' },
        { label: 'Look it up in the index at the back (or recall: boxes = 314)', why: 'Index lists topics A–Z.' },
        { label: 'Go to the section: 314.16', why: 'Box fill.' },
        { label: 'Read the rule AND its exceptions', why: 'The answer may be in an exception.' },
      ],
      explain: 'Key word → index or table of contents → section → read the exceptions.',
    },
    {
      type: 'sort',
      prompt: 'Match the topic to the article you already know.',
      bins: ['210', '240', '250', '310', '314'],
      items: [
        { label: 'GFCI in a bathroom', bin: 0, why: '210.8.' },
        { label: 'Breaker for 12 AWG', bin: 1, why: '240.4(D).' },
        { label: 'Ground rods', bin: 2, why: '250.52, 250.53.' },
        { label: 'Wire ampacity table', bin: 3, why: 'Table 310.16.' },
        { label: 'Box fill', bin: 4, why: '314.16.' },
      ],
      explain: 'Many electricians put **tabs** on the most-used articles. Check that your exam allows tabbed books.',
    },
    {
      type: 'sort',
      prompt: 'Key tables. Where is it?',
      bins: ['Table 310.16', 'Chapter 9 Table 1', 'Table 314.16(B)', 'Table 250.122'],
      items: [
        { label: 'How many amps a wire can carry', bin: 0, why: 'Ampacity.' },
        { label: 'How full a conduit may be (40% for 3+ wires)', bin: 1, why: 'Percent fill.' },
        { label: 'Space per wire in a box', bin: 2, why: 'Volume per conductor.' },
        { label: 'Size of the equipment ground wire', bin: 3, why: 'Based on the breaker size.' },
      ],
      explain: 'Also handy: Annex C (how many wires fit in each conduit size), Chapter 9 Tables 4, 5 and 8.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Find', 'Where'],
      rows: [
        ['GFCI / AFCI', '210.8 / 210.12'],
        ['Breaker sizes for small wire', '240.4(D)'],
        ['Grounding', '250'],
        ['Ampacity', 'Table 310.16'],
        ['Box fill', '314.16'],
        ['Conduit fill', 'Chapter 9 Table 1, Annex C'],
      ],
      note: 'Key word → index → section → exceptions. Claude can be wrong on code: check your book.',
    },
  ],
  reference: {
    steps: [{ title: 'Find a rule fast', steps: ['Pick the key word', 'Check the index (or recall the article)', 'Go to the section', 'Read the rule and every exception', 'Check definitions in Article 100 if a word is unclear'] }],
    terms: [
      { term: 'Table 250.122', meaning: 'Size of the equipment grounding conductor, by breaker size.' },
      { term: 'Annex C', meaning: 'Conduit fill tables: how many wires fit in each conduit size.' },
      { term: 'Chapter 9 Table 1', meaning: 'Percent of conduit area wires may fill.' },
    ],
  },
  cards: [
    { id: 'finding-fast.open', type: 'pick', prompt: 'On an open-book exam, the key skill is…', options: ['Knowing where to look', 'Memorising every word', 'Reading it all', 'Guessing'], correct: 0 },
    { id: 'finding-fast.box', type: 'pick', prompt: 'Box fill is in…', options: ['314.16', '310.16', '210.8', '250.52'], correct: 0 },
    { id: 'finding-fast.amp', type: 'pick', prompt: 'Wire ampacity table:', options: ['310.16', '314.16', '250.122', '210.52'], correct: 0 },
    { id: 'finding-fast.egc', type: 'pick', prompt: 'Size of the equipment ground wire:', options: ['Table 250.122', 'Table 310.16', '210.8', '404.2'], correct: 0 },
    { id: 'finding-fast.conduit', type: 'pick', prompt: 'How many wires fit in a conduit:', options: ['Annex C', 'Article 90', 'Article 100', '210.12'], correct: 0 },
    { id: 'finding-fast.exceptions', type: 'pick', prompt: 'After finding the rule, always read…', options: ['The exceptions', 'Only the title', 'The cover', 'Nothing else'], correct: 0 },
    { id: 'finding-fast.index', type: 'type', prompt: 'The A–Z topic list at the back of the book is the …', answer: 'index' },
  ],
};
