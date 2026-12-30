// Chapter 8, section 1: the service. From the pole to the panel.
// https://www.nfpa.org/education-and-research/electrical/reorganization-of-the-national-electrical-code

export const section = {
  id: 'service',
  title: 'Service: pole to panel',
  screens: [
    {
      type: 'order',
      prompt: 'Power comes to a house. Tap the parts in order, from the street.',
      items: [
        { label: 'Utility transformer (on a pole or a green box)', why: 'Steps high voltage down to 120/240 V.' },
        { label: 'Service drop (overhead) or lateral (underground)', why: 'The utility’s wires to the house.' },
        { label: 'Meter', why: 'Counts the energy used.' },
        { label: 'Main breaker (service disconnect)', why: 'One switch that shuts off the whole house.' },
        { label: 'Panel bus bars and branch breakers', why: 'Split power into circuits.' },
      ],
      explain: 'Like a city water main: the big pipe in the street, a meter at the house, a main valve, then branches to each tap.',
    },
    {
      type: 'choice',
      prompt: 'A house has **120/240 V split-phase** service. What wires come in?',
      options: ['Two hots and a neutral', 'One hot and a neutral', 'Three hots'],
      correct: 0,
      why: { 1: 'That would give only 120 V. Houses also need 240 V for dryers and ranges.', 2: 'Three hots is 3-phase, for commercial (Chapter 10).' },
      explain: 'Hot to neutral = **120 V**. Hot to hot = **240 V**. Like two pumps pushing opposite ways: between them, twice the push.',
    },
    {
      type: 'choice',
      prompt: 'Common house service sizes are…',
      options: ['100 A, 150 A, 200 A', '15 A and 20 A', '1000 A and up'],
      correct: 0,
      why: { 1: 'Those are branch circuits.', 2: 'That is large commercial.' },
      explain: 'New homes are often **200 A**. Electric heat and EV chargers can increase demand. For the **load calculation**, see Article 120 in the 2026 NEC or Article 220 in the 2020 and 2023 NEC.',
    },
    {
      type: 'choice',
      prompt: 'Who owns and works on the wires before the meter?',
      options: ['The utility (power company)', 'The homeowner', 'Any electrician'],
      correct: 0,
      why: { 1: 'Homeowners don’t touch utility equipment.', 2: 'Not without the utility. Most meter work needs the utility to pull the meter or cut power.' },
      explain: 'The utility’s line ends at the **point of service** (often the meter or the weatherhead). The NEC starts after that. Never cut a utility seal.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job'],
      rows: [
        ['Transformer', 'Steps down to 120/240 V'],
        ['Drop / lateral', 'Utility wires to the house'],
        ['Meter', 'Counts energy'],
        ['Main breaker', 'Shuts off everything'],
        ['Panel', 'Splits power into circuits'],
      ],
      note: 'Split-phase: hot–neutral 120 V, hot–hot 240 V.',
    },
  ],
  reference: {
    terms: [
      { term: 'Service', meaning: 'The wires and equipment that bring utility power into a building (NEC Article 230).' },
      { term: 'Service drop / lateral', meaning: 'Overhead / underground utility wires to the building.' },
      { term: 'Service disconnect', meaning: 'The main switch or breaker that shuts off the whole building.' },
      { term: 'Split-phase', meaning: '120/240 V: two hots and a neutral. Normal for US houses.' },
    ],
  },
  cards: [
    { id: 'service.split', type: 'pick', prompt: 'Hot to hot in a house panel measures about…', options: ['240 V', '120 V', '480 V', '24 V'], correct: 0 },
    { id: 'service.hotneutral', type: 'pick', prompt: 'Hot to neutral in a house measures about…', options: ['120 V', '240 V', '208 V', '12 V'], correct: 0 },
    { id: 'service.size', type: 'pick', prompt: 'A typical new house service is…', options: ['200 A', '20 A', '2000 A', '15 A'], correct: 0 },
    { id: 'service.order', type: 'pick', prompt: 'After the meter comes the…', options: ['Main breaker', 'Transformer', 'Service drop', 'Pole'], correct: 0 },
    { id: 'service.utility', type: 'pick', prompt: 'Wires before the meter belong to…', options: ['The utility', 'The homeowner', 'The plumber', 'The NEC'], correct: 0 },
    { id: 'service.article', type: 'pick', prompt: 'NEC article on services:', options: ['230', '210', '310', '404'], correct: 0 },
  ],
};
