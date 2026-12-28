// Chapter 12, section 1: NEMA enclosure types.

export const section = {
  id: 'nema-types',
  title: 'NEMA enclosure types',
  screens: [
    {
      type: 'choice',
      prompt: 'An enclosure is a box for equipment. Why do enclosures have **type ratings**?',
      options: ['To say what they keep out: dust, rain, hose water, corrosion', 'For the price tag', 'To pick a colour'],
      correct: 0,
      why: { 1: 'Price follows the rating, not the other way.', 2: 'No.' },
      explain: 'Like a raincoat vs a wetsuit: each is made for a certain amount of water. **NEMA type numbers** say how tough the box is (NEC 110.28 lists them).',
    },
    {
      type: 'sort',
      prompt: 'Match the NEMA type to the place.',
      bins: ['Type 1', 'Type 3R', 'Type 4', 'Type 4X', 'Type 12'],
      items: [
        { label: 'Indoor, clean and dry office', bin: 0, why: 'Type 1: basic indoor, keeps fingers out.' },
        { label: 'Outdoor, rain and snow (e.g. AC disconnect)', bin: 1, why: '3R: rainproof. R = rain.' },
        { label: 'Washed down with a hose', bin: 2, why: 'Type 4: watertight against hose water.' },
        { label: 'Food plant washdown with chemicals, or seaside', bin: 3, why: '4X: like 4, plus corrosion-resistant (often stainless or plastic). X = corrosion.' },
        { label: 'Indoor factory with dust, oil and drips', bin: 4, why: 'Type 12: industrial indoor.' },
      ],
      explain: 'Memory hooks: **1** inside, **3R** rain, **4** hose, **4X** hose + corrosion, **12** dusty factory.',
    },
    {
      type: 'choice',
      prompt: 'A NEMA 1 box is mounted outside next to an AC unit. What is wrong?',
      options: ['Type 1 is indoor only: use at least 3R outdoors', 'Nothing', 'It should be painted'],
      correct: 0,
      why: { 1: 'Rain will get in.', 2: 'Paint doesn’t make it rainproof.' },
      explain: 'Outdoors = **wet location**. Use an enclosure rated for it.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['NEMA type', 'For'],
      rows: [
        ['1', 'Indoor, clean'],
        ['3R', 'Outdoor rain'],
        ['4', 'Hose-down'],
        ['4X', 'Hose-down + corrosion'],
        ['12', 'Indoor dust and drips'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'NEMA 1', meaning: 'Indoor, general purpose.' },
      { term: 'NEMA 3R', meaning: 'Outdoor, rainproof.' },
      { term: 'NEMA 4 / 4X', meaning: 'Watertight against hose water; 4X also resists corrosion.' },
      { term: 'NEMA 12', meaning: 'Indoor industrial: dust, oil, dripping.' },
    ],
  },
  cards: [
    { id: 'nema-types.3r', type: 'pick', prompt: 'An outdoor rainproof enclosure is NEMA…', options: ['3R', '1', '12', '7'], correct: 0 },
    { id: 'nema-types.4x', type: 'pick', prompt: 'Washdown with chemicals needs NEMA…', options: ['4X', '1', '3R', '12'], correct: 0 },
    { id: 'nema-types.1', type: 'pick', prompt: 'NEMA 1 is for…', options: ['Indoor, clean places', 'Outdoors', 'Hose-down', 'Under water'], correct: 0 },
    { id: 'nema-types.12', type: 'pick', prompt: 'A dusty, oily indoor factory: NEMA…', options: ['12', '3R', '1', '4X'], correct: 0 },
    { id: 'nema-types.x', type: 'pick', prompt: 'The X in 4X means…', options: ['Corrosion resistant', 'Extra large', 'Explosion proof', 'Extended'], correct: 0 },
  ],
};
