// Chapter 14, section 3: reading a code reference and code language.

export const section = {
  id: 'reading-rules',
  title: 'Reading a code reference',
  screens: [
    {
      type: 'order',
      prompt: 'Break down **210.8(A)(1)**. Tap from biggest to smallest.',
      items: [
        { label: '210 = the article (branch circuits)', why: 'The article is the big topic.' },
        { label: '.8 = the section (GFCI protection)', why: 'After the dot.' },
        { label: '(A) = the first-level subdivision (dwelling units)', why: 'Capital letter in brackets.' },
        { label: '(1) = the list item (bathrooms)', why: 'Number in brackets.' },
      ],
      explain: 'Like an address: state → town → street → house number.',
    },
    {
      type: 'sort',
      prompt: 'Code language. Rule or not?',
      bins: ['A rule you must follow', 'Not a rule by itself'],
      items: [
        { label: '"shall"', bin: 0, why: 'Shall = must.' },
        { label: '"shall not"', bin: 0, why: 'Must not.' },
        { label: '"shall be permitted"', bin: 0, why: 'You are allowed to (a choice the code gives you).' },
        { label: 'Informational Note', bin: 1, why: 'Explanation only, not enforceable.' },
        { label: 'Informative Annex', bin: 1, why: 'Help, not rules, unless the AHJ adopts it.' },
      ],
      explain: '**Exceptions** are rules too: they follow the main rule and change it for a special case. Read them.',
    },
    {
      type: 'choice',
      prompt: 'The 3% voltage-drop number lives in an Informational Note. Must you follow it?',
      options: ['Not by the NEC alone; it is a recommendation', 'Yes, always', 'Only on Mondays'],
      correct: 0,
      why: { 1: 'Notes aren’t enforceable, though good practice and some local codes require it.', 2: 'No.' },
      explain: 'Notes give advice. But energy codes or the AHJ may require it. Good electricians follow it anyway.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Means'],
      rows: [
        ['210.8(A)(1)', 'Article.section(subdivision)(item)'],
        ['shall', 'Must'],
        ['shall be permitted', 'Allowed'],
        ['Exception', 'A rule for a special case'],
        ['Informational Note', 'Advice, not a rule'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Shall', meaning: 'Must. A required rule.' },
      { term: 'Shall be permitted', meaning: 'Allowed: an option the code gives you.' },
      { term: 'Exception', meaning: 'A rule that changes the main rule for a special case.' },
      { term: 'Informational Note', meaning: 'Explanation only. Not enforceable by itself.' },
    ],
  },
  cards: [
    { id: 'reading-rules.article', type: 'pick', prompt: 'In 210.8(A)(1), the article is…', options: ['210', '8', 'A', '1'], correct: 0 },
    { id: 'reading-rules.section', type: 'pick', prompt: 'In 210.8(A)(1), the section is…', options: ['.8', '210', '(A)', '(1)'], correct: 0 },
    { id: 'reading-rules.shall', type: 'pick', prompt: '"Shall" in the NEC means…', options: ['Must', 'Maybe', 'Should think about', 'Never'], correct: 0 },
    { id: 'reading-rules.permitted', type: 'pick', prompt: '"Shall be permitted" means…', options: ['Allowed', 'Required', 'Forbidden', 'Recommended'], correct: 0 },
    { id: 'reading-rules.note', type: 'pick', prompt: 'An Informational Note is…', options: ['Advice, not a rule', 'A strict rule', 'A table', 'A fine'], correct: 0 },
    { id: 'reading-rules.exception', type: 'type', prompt: 'A rule that changes the main rule for a special case is an …', answer: 'exception' },
  ],
};
