// Chapter 5, section 3: percents.

export const section = {
  id: 'percents',
  title: 'Percents',
  screens: [
    {
      type: 'choice',
      prompt: '"Percent" means "out of 100". What is **25%** as a decimal?',
      options: ['0.25', '25', '2.5'],
      correct: 0,
      why: { 1: '25 would be 2,500%.', 2: '2.5 would be 250%.' },
      explain: 'Move the decimal point **2 places left**: 25% → 0.25. (Divide by 100.)',
    },
    {
      type: 'choice',
      prompt: '20% of 50?',
      options: ['10', '20', '2.5'],
      correct: 0,
      why: { 1: 'That is 40%.', 2: 'Too small: 2.5 is 5%.' },
      explain: '50 × 0.20 = **10**. Quick trick: 10% = move the point one place (5), then double it for 20%.',
    },
    { type: 'number', prompt: 'Your turn.', gen: 'percent-of', explain: 'Change the percent to a decimal, then multiply.' },
    { type: 'number', prompt: 'Electricians use 80% a lot (continuous loads).', gen: 'breaker-80', explain: '× 0.8.' },
    {
      type: 'choice',
      prompt: 'A $40 tool is 25% off. What do you pay?',
      options: ['$30', '$10', '$35'],
      correct: 0,
      why: { 1: '$10 is the discount, not the price.', 2: '$35 would be 12.5% off.' },
      explain: '25% of 40 = 10. Then **40 − 10 = $30**. Read carefully: "off" means take it away.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Rule', 'Example'],
      rows: [
        ['% → decimal', '÷ 100: 25% = 0.25'],
        ['% of a number', 'number × decimal: 20% of 50 = 10'],
        ['10% trick', 'Move the point one place left'],
        ['"% off"', 'Find the %, then subtract'],
      ],
    },
  ],
  reference: {
    formulas: [
      { name: 'Percent of a number', formula: 'number × (percent ÷ 100)', example: '20% of 50 = 50 × 0.2 = 10' },
      { name: 'Price after % off', formula: 'price − (price × percent ÷ 100)', example: '$40 − 25% = $40 − $10 = $30' },
      { name: '10% trick', formula: 'move the decimal point 1 place left', example: '10% of 350 = 35' },
    ],
  },
  cards: [
    { id: 'percents.of', type: 'number', gen: 'percent-of' },
    { id: 'percents.decimal', type: 'pick', prompt: '25% as a decimal is…', options: ['0.25', '25', '2.5', '0.025'], correct: 0 },
    { id: 'percents.off', type: 'pick', prompt: 'A $40 tool, 25% off. You pay…', options: ['$30', '$10', '$35', '$15'], correct: 0 },
    { id: 'percents.ten', type: 'pick', prompt: '10% of 350 is…', options: ['35', '3.5', '350', '10'], correct: 0 },
    { id: 'percents.80', type: 'number', gen: 'breaker-80' },
  ],
};
