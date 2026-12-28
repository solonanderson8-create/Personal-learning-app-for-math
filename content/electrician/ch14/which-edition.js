// Chapter 14, section 1: what the NEC is, editions, and who decides.
// Owner's states (Dec 2026): Maine (2023 NEC; board adopted 2026 for work from July 2026, check) and Montana (2020 NEC).

export const section = {
  id: 'which-edition',
  title: 'Which code book?',
  screens: [
    {
      type: 'choice',
      prompt: 'The NEC (NFPA 70) gets a new edition every…',
      options: ['3 years', 'Year', '10 years'],
      correct: 0,
      why: { 1: 'Too often for books and training.', 2: 'Too slow for new tech.' },
      explain: 'Editions: 2017, 2020, 2023, 2026… The NEC is not law by itself. A **state or city adopts** an edition, sometimes with changes (amendments).',
    },
    {
      type: 'sort',
      prompt: 'Your plans: Maine and Montana. Which edition did each use when this lesson was written (Dec 2026)?',
      bins: ['2023 NEC', '2020 NEC'],
      items: [
        { label: 'Maine (from July 2024; the board has moved to 2026 for newer work, so check)', bin: 0, why: 'Maine adopted the 2023 NEC for installations from July 1, 2024, and has listed 2026 from July 1, 2026.' },
        { label: 'Montana (statewide since 2022)', bin: 1, why: 'Montana adopted the 2020 NEC in 2022.' },
      ],
      explain: '**Always check** the state electrical board’s website before buying a book or taking an exam. Claude can be wrong, and adoptions change.',
    },
    {
      type: 'choice',
      prompt: 'The NEC says one thing; the local inspector says another. Who has the final say on the job?',
      options: ['The AHJ (authority having jurisdiction): usually the inspector', 'The homeowner', 'The supply house'],
      correct: 0,
      why: { 1: 'No.', 2: 'No.' },
      explain: 'The **AHJ** interprets and enforces the code (Article 90). Ask questions politely, and bring the code section.',
    },
    {
      type: 'choice',
      prompt: 'Do licenses and apprenticeship hours carry from Montana to Maine?',
      options: ['Not automatically: check with each state board', 'Always', 'Never'],
      correct: 0,
      why: { 1: 'States set their own rules.', 2: 'Some states have agreements. Ask.' },
      explain: 'Keep a **log of your hours** with dates, employer and work type, signed by your supervisor. It helps in any state.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Fact', ''],
      rows: [
        ['NEC = NFPA 70', 'New edition every 3 years'],
        ['Adopted by', 'States and cities'],
        ['Maine', '2023 (2026 for newer work: check)'],
        ['Montana', '2020'],
        ['Final say', 'The AHJ'],
      ],
      note: 'Check your state board. Log your hours.',
    },
  ],
  reference: {
    terms: [
      { term: 'NEC', meaning: 'National Electrical Code, NFPA 70. New edition every 3 years.' },
      { term: 'AHJ', meaning: 'Authority having jurisdiction: the inspector or office that enforces the code.' },
      { term: 'Adoption', meaning: 'A state or city making an NEC edition law, often with amendments.' },
    ],
    steps: [{ title: 'Before you buy a code book', steps: ['Find the state electrical board website', 'Look for "adopted codes"', 'Check local amendments', 'Buy that edition'] }],
  },
  cards: [
    { id: 'which-edition.3', type: 'pick', prompt: 'A new NEC edition comes out every…', options: ['3 years', 'Year', '5 years', '10 years'], correct: 0 },
    { id: 'which-edition.ahj', type: 'pick', prompt: 'The final say on a job belongs to…', options: ['The AHJ', 'The homeowner', 'The helper', 'The supply house'], correct: 0 },
    { id: 'which-edition.montana', type: 'pick', prompt: 'Montana’s adopted NEC (Dec 2026):', options: ['2020', '2023', '2017', '2026'], correct: 0 },
    { id: 'which-edition.nfpa', type: 'pick', prompt: 'The NEC’s other name is…', options: ['NFPA 70', 'UL 508A', 'NEMA 1', 'OSHA 10'], correct: 0 },
    { id: 'which-edition.hours', type: 'pick', prompt: 'Apprentice hours between states…', options: ['Don’t transfer automatically', 'Always transfer', 'Never count', 'Are not tracked'], correct: 0 },
    { id: 'which-edition.word', type: 'type', prompt: 'The authority having jurisdiction is the … (3 letters)', answer: 'AHJ' },
  ],
};
