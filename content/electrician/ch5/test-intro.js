// Chapter 5, section 1: what an apprenticeship aptitude test is like.

export const section = {
  id: 'test-intro',
  title: 'What the test is like',
  screens: [
    {
      type: 'choice',
      prompt: 'Most union electrical apprenticeships (run by a JATC with the IBEW and NECA) give an aptitude test. What does it usually cover?',
      options: ['Algebra and functions, plus reading comprehension', 'Wiring a panel', 'The NEC from memory'],
      correct: 0,
      why: { 1: 'They test whether you can learn the trade, not whether you already know it.', 2: 'The code comes later, in school.' },
      explain: 'The Electrical Training Alliance test has two parts: **algebra & functions** and **reading comprehension**. Non-union programs (ABC, IEC) use their own tests on similar skills.',
    },
    {
      type: 'sort',
      prompt: 'True or false about these tests? (Check your local program: rules vary.)',
      bins: ['Usually true', 'Usually false'],
      items: [
        { label: 'The test is timed', bin: 0, why: 'Yes. Speed matters, so practice in small timed doses later.' },
        { label: 'You can bring a calculator', bin: 1, why: 'Most do not allow one. Practise by hand.' },
        { label: 'Wrong answers lose extra points', bin: 1, why: 'Usually not, so never leave a blank: guess.' },
        { label: 'You can retake it after a waiting period', bin: 0, why: 'Often yes, after some months. Ask the program.' },
        { label: 'You must already know how to wire a house', bin: 1, why: 'No. That is what the apprenticeship teaches.' },
      ],
      explain: 'Ask your local JATC or program for its exact rules. Maine and Montana each have their own programs, and they may differ.',
    },
    {
      type: 'choice',
      prompt: 'You have 1 minute left and 3 questions you haven’t read. Best move?',
      options: ['Guess an answer on all 3', 'Leave them blank', 'Start the hardest one carefully'],
      correct: 0,
      why: { 1: 'Blank = zero for sure. A guess has a chance.', 2: 'You won’t finish it.' },
      explain: 'If wrong answers cost nothing extra, **never leave a blank**.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Test part', 'What it checks'],
      rows: [
        ['Algebra & functions', 'Fractions, percents, solving for x, patterns'],
        ['Reading comprehension', 'Main idea, details, meaning of words'],
        ['Format', 'Timed, usually no calculator'],
      ],
      note: 'This chapter runs alongside the others in small doses.',
    },
  ],
  reference: {
    terms: [
      { term: 'JATC', meaning: 'Joint Apprenticeship Training Committee: the IBEW + NECA program that runs union apprenticeships.' },
      { term: 'Aptitude test', meaning: 'A test of whether you can learn the trade: algebra and reading.' },
    ],
    steps: [{ title: 'Before the test', steps: ['Ask your program for its rules (calculator? retakes?)', 'Practise by hand, a little every day', 'On the day: never leave a blank'] }],
  },
  cards: [
    { id: 'test-intro.parts', type: 'pick', prompt: 'The union aptitude test covers…', options: ['Algebra and reading', 'Panel wiring', 'NEC by memory', 'Motor repair'], correct: 0 },
    { id: 'test-intro.calc', type: 'pick', prompt: 'On most aptitude tests, a calculator is…', options: ['Not allowed', 'Required', 'Given to you', 'Only for reading'], correct: 0 },
    { id: 'test-intro.blank', type: 'pick', prompt: 'When time is nearly up, you should…', options: ['Guess on the rest', 'Leave blanks', 'Stop', 'Erase answers'], correct: 0 },
    { id: 'test-intro.jatc', type: 'type', prompt: 'The union apprenticeship committee is called the … (4 letters)', answer: 'JATC' },
  ],
};
