// Chapter 7, section 3: conduit types and when to use conduit.

export const section = {
  id: 'conduit-types',
  title: 'Conduit: when and which',
  screens: [
    {
      type: 'choice',
      prompt: 'Conduit is a pipe that wires are pulled through. When do you choose it over cable?',
      options: ['Where wires could be damaged, are exposed, wet, or must be changed later', 'Never', 'Only in bedrooms'],
      correct: 0,
      why: { 1: 'Conduit is everywhere in commercial work.', 2: 'Bedrooms usually use cable.' },
      explain: 'Like armour for wires. Exposed basement walls, garages, outdoors, underground and most commercial buildings use conduit. You can also pull new wires later.',
    },
    {
      type: 'sort',
      prompt: 'Rigid or flexible?',
      bins: ['Rigid (holds its shape)', 'Flexible'],
      items: [
        { label: 'EMT: thin steel tube, bent with a hand bender', bin: 0, why: 'The most common conduit indoors.' },
        { label: 'RMC (rigid metal): thick, threaded steel', bin: 0, why: 'Toughest. Outdoors, services, heavy damage risk.' },
        { label: 'PVC: gray plastic, glued joints', bin: 0, why: 'Rigid plastic. Underground and wet places.' },
        { label: 'FMC ("Greenfield"): spiral metal', bin: 1, why: 'Flexible metal, dry places.' },
        { label: 'Liquidtight (LFMC): flexible with a plastic coat', bin: 1, why: 'Flexible and wet-rated. Motors and AC units outside.' },
      ],
      explain: 'Rigid for the long runs. A short **flexible whip** at the end for things that vibrate or move (motors, AC units).',
    },
    {
      type: 'sort',
      prompt: 'Pick the best conduit for the job.',
      bins: ['EMT', 'PVC', 'Liquidtight'],
      items: [
        { label: 'Exposed run along a dry warehouse wall', bin: 0, why: 'EMT: cheap, light, strong enough indoors.' },
        { label: 'Buried run out to a detached garage', bin: 1, why: 'PVC doesn’t rust underground.' },
        { label: 'Last 3 feet to a vibrating AC condenser outside', bin: 2, why: 'Flexible and wet-rated.' },
        { label: 'Car wash wall (constantly wet, corrosive)', bin: 1, why: 'PVC doesn’t corrode.' },
      ],
      explain: 'Ask: Is it wet? Buried? Exposed to damage? Does it move? The answers pick the conduit.',
    },
    {
      type: 'choice',
      prompt: 'Conduit sizes are named in inches like **1/2", 3/4", 1"**. What decides the size you need?',
      options: ['How many and how big the wires are (conduit fill)', 'The colour of the wires', 'The length of the run'],
      correct: 0,
      why: { 1: 'Colour doesn’t take space.', 2: 'Length affects pulling, not the fill rule.' },
      explain: 'Wires may fill only part of the pipe (usually **40%** for 3+ wires) so they can be pulled and stay cool. Tables in NEC **Chapter 9** and **Annex C** give the counts.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Conduit', 'Typical use'],
      rows: [
        ['EMT', 'Indoor exposed and commercial'],
        ['RMC / IMC', 'Heavy damage, outdoors, services'],
        ['PVC', 'Underground, wet, corrosive'],
        ['FMC', 'Short flexible runs, dry'],
        ['Liquidtight', 'Motors and AC units, wet'],
      ],
      note: 'Fill: usually max 40% (Chapter 9, Annex C).',
    },
  ],
  reference: {
    terms: [
      { term: 'EMT', meaning: 'Electrical metallic tubing: thin-wall steel conduit, bent by hand.' },
      { term: 'RMC', meaning: 'Rigid metal conduit: thick, threaded, toughest.' },
      { term: 'PVC conduit', meaning: 'Rigid plastic, glued. Underground and wet.' },
      { term: 'FMC', meaning: 'Flexible metal conduit ("Greenfield").' },
      { term: 'Liquidtight', meaning: 'Flexible conduit with a waterproof jacket.' },
      { term: 'Conduit fill', meaning: 'How full a conduit may be: usually 40% for 3+ wires (NEC Chapter 9).' },
    ],
  },
  cards: [
    { id: 'conduit-types.emt', type: 'pick', prompt: 'The most common indoor conduit, bent with a hand bender:', options: ['EMT', 'PVC', 'RMC', 'Liquidtight'], correct: 0 },
    { id: 'conduit-types.buried', type: 'pick', prompt: 'Best for a buried run:', options: ['PVC', 'FMC', 'EMT indoors type', 'NM cable'], correct: 0 },
    { id: 'conduit-types.ac', type: 'pick', prompt: 'The flexible whip to an outdoor AC unit:', options: ['Liquidtight', 'EMT', 'NM-B', 'PVC'], correct: 0 },
    { id: 'conduit-types.fill', type: 'pick', prompt: 'With 3 or more wires, conduit fill is usually limited to…', options: ['40%', '100%', '10%', '80%'], correct: 0 },
    { id: 'conduit-types.when', type: 'pick', prompt: 'Conduit is chosen where wires…', options: ['Could be damaged or wet', 'Are in a bedroom wall', 'Are low voltage only', 'Are short'], correct: 0 },
    { id: 'conduit-types.word', type: 'type', prompt: 'A pipe that protects wires is called …', answer: 'conduit' },
  ],
};
