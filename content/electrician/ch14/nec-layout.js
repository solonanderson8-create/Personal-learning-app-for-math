// Chapter 14, section 2: how the NEC is laid out.
// https://www.nfpa.org/education-and-research/electrical/reorganization-of-the-national-electrical-code
// Chapter 8: https://secure.utah.gov/ce-public/files/objectives/14379.pdf

export const section = {
  id: 'nec-layout',
  title: 'How the NEC is laid out',
  screens: [
    {
      type: 'choice',
      prompt: 'The NEC has 9 chapters. Chapters 1–4 apply…',
      options: ['To all installations', 'Only to hospitals', 'Only to motors'],
      correct: 0,
      why: { 1: 'Hospitals are a special occupancy (Chapter 5).', 2: 'Motors are Article 430 in Chapter 4.' },
      explain: 'Chapters **1–4** give the general rules. Chapters **5–7** add to or change them. Chapter **8** (communications) stood alone in the 2020 and 2023 NEC, but not in 2026. Chapter **9** is tables.',
    },
    {
      type: 'sort',
      prompt: 'Which chapter covers it?',
      bins: ['Ch 1 General', 'Ch 2 Wiring & protection', 'Ch 3 Wiring methods', 'Ch 4 Equipment'],
      items: [
        { label: 'Definitions (Article 100)', bin: 0, why: 'Chapter 1.' },
        { label: 'Working space around panels (110.26)', bin: 0, why: 'Article 110.' },
        { label: 'Branch circuits, GFCI (210)', bin: 1, why: 'Chapter 2.' },
        { label: 'Grounding and bonding (250)', bin: 1, why: 'Chapter 2.' },
        { label: 'Boxes (314) and EMT (358)', bin: 2, why: 'Chapter 3: wiring methods and materials.' },
        { label: 'Motors (430) and transformers (450)', bin: 3, why: 'Chapter 4: equipment.' },
      ],
      explain: 'Article numbers tell you the chapter: **2**10 is Chapter 2, **3**14 is Chapter 3, **4**30 is Chapter 4.',
    },
    {
      type: 'choice',
      prompt: 'Where do you look up a word like "accessible" or "dwelling unit"?',
      options: ['Article 100 (definitions)', 'Article 430', 'Chapter 9'],
      correct: 0,
      why: { 1: 'Motors.', 2: 'Tables.' },
      explain: 'Code words have **exact** meanings. Since 2023 almost all definitions live together in Article 100.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Chapter', 'What'],
      rows: [
        ['1', 'General (100, 110). Load calculations: Article 120 in the 2026 NEC.'],
        ['2', 'Wiring and protection (210, 230, 240, 250). Load calculations: Article 220 in the 2020 and 2023 NEC.'],
        ['3', 'Wiring methods (300, 310, 314, 334, 358)'],
        ['4', 'Equipment (404, 406, 408, 410, 430, 450)'],
        ['5–7', 'Special: modify 1–4'],
        ['8', 'Communications. Stands alone in 2020 and 2023, not in 2026.'],
        ['9', 'Tables'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Article 90', meaning: 'Introduction: purpose and scope of the NEC.' },
      { term: 'Article 100', meaning: 'Definitions.' },
      { term: 'Article 110', meaning: 'General requirements (working space, labels, terminations).' },
      { term: 'Load calculations', meaning: 'Article 120 in the 2026 NEC. Article 220 in the 2020 and 2023 NEC.' },
      { term: 'Chapters 5–7', meaning: 'Special occupancies, equipment and conditions. They modify Chapters 1–4.' },
      { term: 'Chapter 9', meaning: 'Tables (conduit fill, conductor properties).' },
    ],
  },
  cards: [
    { id: 'nec-layout.general', type: 'pick', prompt: 'NEC Chapters 1–4 apply to…', options: ['All installations', 'Hospitals only', 'Data only', 'Nothing'], correct: 0 },
    { id: 'nec-layout.special', type: 'pick', prompt: 'Chapters 5–7…', options: ['Modify Chapters 1–4', 'Are tables', 'Stand alone', 'Are definitions'], correct: 0 },
    { id: 'nec-layout.defs', type: 'pick', prompt: 'Definitions are in Article…', options: ['100', '90', '110', '310'], correct: 0 },
    { id: 'nec-layout.tables', type: 'pick', prompt: 'NEC Chapter 9 holds…', options: ['Tables', 'Motors', 'Definitions', 'Pools'], correct: 0 },
    { id: 'nec-layout.430', type: 'pick', prompt: 'Article 430 is in Chapter…', options: ['4', '3', '2', '1'], correct: 0 },
    { id: 'nec-layout.comm', type: 'pick', prompt: 'In the 2020 and 2023 NEC, Chapter 8 (communications)…', options: ['Stands alone', 'Modifies Chapter 1', 'Is tables', 'Is motors'], correct: 0, explain: 'In the 2026 NEC, Chapter 8 no longer stands alone.' },
  ],
};
