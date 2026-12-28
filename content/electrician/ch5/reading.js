// Chapter 5, section 6: reading comprehension. Short passages, test-style questions.

const P1 = '“Copper is the most common metal used for building wire. It conducts electricity well, bends without cracking, and resists corrosion. Aluminum is lighter and cheaper, so it is often used for large service cables. However, aluminum expands more when it heats up, so its connections must be made with parts rated for aluminum.”';
const P2 = '“Before any work begins, the apprentice must check that the circuit is de-energized. A non-contact tester is useful for a quick check, but it can miss a live wire. The final proof is a meter test, done after the meter has been checked on a known live source.”';
const P3 = '“Many new electricians are surprised by how much of the job is planning. Before a single wire is pulled, someone must read the drawings, count the boxes, and order the material. A crew that plans well spends less time waiting and makes fewer trips to the supply house.”';

export const section = {
  id: 'reading',
  title: 'Reading comprehension',
  screens: [
    {
      type: 'choice',
      passage: P1,
      prompt: 'What is the **main idea**?',
      options: ['Copper and aluminum both work as wire, but each has trade-offs', 'Aluminum should never be used', 'Copper is the cheapest metal'],
      correct: 0,
      why: { 1: 'The passage says aluminum IS used, with the right parts.', 2: 'It says aluminum is cheaper.' },
      explain: 'The main idea covers the **whole** passage, not one detail. Tip: read the question first, then the passage.',
    },
    {
      type: 'choice',
      passage: P1,
      prompt: 'Why must aluminum connections use parts rated for aluminum?',
      options: ['Aluminum expands more when it heats up', 'Aluminum is heavier', 'Aluminum doesn’t conduct'],
      correct: 0,
      why: { 1: 'The passage says it is lighter.', 2: 'It is used for cables, so it conducts.' },
      explain: 'A **detail** question: the answer is written in the passage. Point to the sentence before you pick.',
    },
    {
      type: 'choice',
      passage: P2,
      prompt: 'In this passage, **de-energized** most nearly means…',
      options: ['Has no power', 'Is brand new', 'Is very strong'],
      correct: 0,
      why: { 1: 'New or old isn’t the point. Check the next sentences: they are about testing for live wires.', 2: 'The opposite.' },
      explain: '**Words in context**: use the sentences around it. They talk about checking for live wires, so de-energized = **no power**.',
    },
    {
      type: 'choice',
      passage: P2,
      prompt: 'What can you **infer** (work out) from the passage?',
      options: ['A non-contact tester alone is not enough proof', 'Meters are never needed', 'Non-contact testers are always right'],
      correct: 0,
      why: { 1: 'It says the meter test is the final proof.', 2: 'It says they can miss a live wire.' },
      explain: 'An **inference** is not written word for word, but the passage supports it. (This is live-dead-live from Chapter 2.)',
    },
    {
      type: 'choice',
      passage: P3,
      prompt: 'The author’s main point is that…',
      options: ['Planning is a big and valuable part of the job', 'Supply houses are far away', 'New electricians are lazy'],
      correct: 0,
      why: { 1: 'A small detail, not the point.', 2: 'The passage never says that.' },
      explain: 'Watch for answers that are true-sounding but **not in the passage**, or too narrow.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Question type', 'How to answer'],
      rows: [
        ['Main idea', 'Covers the whole passage'],
        ['Detail', 'Find the sentence that says it'],
        ['Word in context', 'Use the sentences around it'],
        ['Inference', 'Not written, but the passage backs it up'],
      ],
      note: 'Read the question first. Then the passage.',
    },
  ],
  reference: {
    steps: [{ title: 'Reading questions', steps: ['Read the question first', 'Read the passage', 'Point to the sentence that proves your answer', 'Cross out answers not in the passage'] }],
    terms: [
      { term: 'Main idea', meaning: 'What the whole passage is about.' },
      { term: 'Inference', meaning: 'Something the passage supports without saying it word for word.' },
    ],
  },
  cards: [
    { id: 'reading.main', type: 'pick', prompt: 'The main idea of a passage…', options: ['Covers the whole passage', 'Is the first word', 'Is one small detail', 'Is never written'], correct: 0 },
    { id: 'reading.first', type: 'pick', prompt: 'Good test habit:', options: ['Read the question first', 'Skip the passage', 'Answer before reading', 'Read only the last line'], correct: 0 },
    { id: 'reading.infer', type: 'pick', prompt: 'An inference is…', options: ['Supported by the passage, not word for word', 'A spelling mistake', 'Always in the title', 'A guess with no reason'], correct: 0 },
    { id: 'reading.context', type: 'pick', prompt: 'To guess a new word’s meaning, use…', options: ['The sentences around it', 'The longest answer', 'The first letter', 'Nothing'], correct: 0 },
    { id: 'reading.deenergized', type: 'pick', prompt: 'De-energized means…', options: ['Has no power', 'Brand new', 'Very strong', 'Grounded'], correct: 0 },
  ],
};
