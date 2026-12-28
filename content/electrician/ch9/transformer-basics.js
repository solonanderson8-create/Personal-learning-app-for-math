// Chapter 9, section 1: how a transformer works. Magnetism, coils, AC only.

export const section = {
  id: 'transformer-basics',
  title: 'How a transformer works',
  screens: [
    {
      type: 'choice',
      prompt: 'A transformer is two coils of wire around one iron core. They don’t touch. How does power cross from one coil to the other?',
      options: ['Through a changing magnetic field in the iron', 'Through sparks', 'Through the air as heat'],
      correct: 0,
      why: { 1: 'No sparks: that would be a fault.', 2: 'Heat is a loss, not the way it works.' },
      explain: 'Current in coil 1 makes the iron a magnet. When that magnet **changes**, it pushes current in coil 2. Like two gears linked by a chain you can’t see.',
    },
    {
      type: 'choice',
      prompt: 'You connect a battery (DC) to a transformer. What comes out the other side?',
      options: ['Nothing (after a tiny blip)', 'Higher DC', 'AC'],
      correct: 0,
      why: { 1: 'DC is steady, so the magnet doesn’t change.', 2: 'There is nothing changing to make AC.' },
      explain: 'Transformers need a **changing** field, so they work on **AC** only. That is a big reason the grid uses AC: it is easy to step up and down.',
    },
    {
      type: 'sort',
      prompt: 'Primary or secondary?',
      bins: ['Primary', 'Secondary'],
      items: [
        { label: 'The coil the power comes IN on', bin: 0, why: 'Primary = in.' },
        { label: 'The coil the power goes OUT on', bin: 1, why: 'Secondary = out.' },
        { label: 'On a doorbell transformer: the 120 V side', bin: 0, why: 'House power goes in.' },
        { label: 'On a doorbell transformer: the 16 V side', bin: 1, why: 'Low voltage comes out to the bell.' },
      ],
      explain: '**Step-down**: fewer turns on the secondary, less voltage out. **Step-up**: more turns, more voltage.',
    },
    {
      type: 'choice',
      prompt: 'Where do you see transformers in daily life?',
      options: ['All of these: utility poles, doorbells, thermostats (HVAC), old wall chargers', 'Only power plants', 'Only in cars'],
      correct: 0,
      why: { 1: 'They are everywhere.', 2: 'Cars run on DC batteries.' },
      explain: 'The pole transformer steps ~7,200 V down to 120/240 V. A doorbell transformer steps 120 V down to ~16 V.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Idea', ''],
      rows: [
        ['How', 'Changing magnetism links two coils'],
        ['Only on', 'AC'],
        ['Primary', 'In'],
        ['Secondary', 'Out'],
        ['Step-down', 'Fewer secondary turns → lower volts'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Transformer', meaning: 'Two coils on an iron core that change AC voltage up or down using magnetism.' },
      { term: 'Primary', meaning: 'The coil power comes in on.' },
      { term: 'Secondary', meaning: 'The coil power goes out on.' },
      { term: 'Step-down / step-up', meaning: 'Lowers / raises the voltage.' },
    ],
  },
  cards: [
    { id: 'transformer-basics.ac', type: 'pick', prompt: 'Transformers work on…', options: ['AC only', 'DC only', 'Both equally', 'Batteries'], correct: 0 },
    { id: 'transformer-basics.how', type: 'pick', prompt: 'Power crosses a transformer through…', options: ['A changing magnetic field', 'Sparks', 'Water', 'The ground wire'], correct: 0 },
    { id: 'transformer-basics.primary', type: 'pick', prompt: 'The coil power comes IN on is the…', options: ['Primary', 'Secondary', 'Neutral', 'Core'], correct: 0 },
    { id: 'transformer-basics.down', type: 'pick', prompt: 'A step-down transformer has … turns on the secondary', options: ['Fewer', 'More', 'The same', 'No'], correct: 0 },
    { id: 'transformer-basics.secondary', type: 'type', prompt: 'The coil power goes OUT on is the …', answer: 'secondary' },
  ],
};
