// Chapter 4, section 1: switch types, and why switches go on the hot.

export const section = {
  id: 'switch-types',
  title: 'Switch types',
  screens: [
    {
      type: 'choice',
      prompt: 'A switch can open the hot or the neutral. Both turn the light off. Which one must it open?',
      options: ['The hot', 'The neutral', 'The ground'],
      correct: 0,
      why: { 1: 'Light off, but the bulb socket is still connected to 120 V. Change the bulb and you can get shocked.', 2: 'Ground carries no normal current. Switching it does nothing useful.' },
      explain: 'Switch the **hot**. Then "off" means the light fixture has no push in it. The NEC says a switch must not open the neutral alone (Article 404).',
    },
    {
      type: 'sort',
      prompt: 'Match each switch to its job.',
      bins: ['Single-pole', '3-way', '4-way', 'Double-pole'],
      items: [
        { label: 'One switch controls one light', bin: 0, why: 'The basic on/off switch. ON/OFF printed on the toggle.' },
        { label: 'A light controlled from the top AND bottom of the stairs', bin: 1, why: 'Two 3-way switches, one at each end. No ON/OFF printed.' },
        { label: 'A hallway light controlled from 3 places', bin: 2, why: 'A 4-way goes in the middle, between two 3-ways.' },
        { label: 'A 240 V water heater switch', bin: 3, why: 'Double-pole opens both hots at once.' },
      ],
      explain: 'Count the places you switch from: 1 → single-pole. 2 → two 3-ways. 3 or more → two 3-ways plus 4-ways in the middle.',
    },
    {
      type: 'goal',
      prompt: 'Like a switch in series with its light: open the loop so both bulbs go off.',
      visual: { kind: 'circuit', layout: 'parallel', n: 2, closed: true, unlock: ['switch'] },
      target: { closed: false },
      explain: 'The switch is in **series** with everything after it. Open it and the whole loop stops.',
    },
    {
      type: 'choice',
      prompt: 'How many terminal screws (not counting the green ground screw) does a **3-way** switch have?',
      options: ['3: one common, two travelers', '2', '4'],
      correct: 0,
      why: { 1: '2 is a single-pole.', 2: '4 is a 4-way.' },
      explain: 'A 3-way has a **common** (darker screw) and two **travelers**. It flips the current between the two travelers, like a railway track switch.',
    },
    {
      type: 'choice',
      prompt: 'A switch is stamped **15A 120V**. You want it on a 20 A circuit. OK?',
      options: ['No: use a switch rated at least 20 A', 'Yes, any switch works', 'Yes, if you flip it gently'],
      correct: 0,
      why: { 1: 'Every device has a rating. Under-rated parts overheat.', 2: 'How you flip it doesn’t change its rating.' },
      explain: 'Parts must be rated for the circuit: **amps and volts** at least as high as the circuit.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Switch', 'Use', 'Screws (+ ground)'],
      rows: [
        ['Single-pole', 'One place', '2'],
        ['3-way', 'Two places (pair)', '3'],
        ['4-way', 'Middle places (3+)', '4'],
        ['Double-pole', '240 V loads', '4'],
      ],
      note: 'Switches open the hot. Check the rating.',
    },
  ],
  reference: {
    terms: [
      { term: 'Single-pole switch', meaning: 'Controls a load from one place. 2 screws + ground.' },
      { term: '3-way switch', meaning: 'Used in pairs to control from two places. Common + 2 travelers.' },
      { term: '4-way switch', meaning: 'Goes between two 3-ways for 3+ places.' },
      { term: 'Double-pole switch', meaning: 'Opens two hots at once (240 V loads).' },
      { term: 'Traveler', meaning: 'The wires between 3-way and 4-way switches.' },
    ],
    steps: [{ title: 'Pick a switch', steps: ['Count places to switch from', '1 = single-pole; 2 = two 3-ways; 3+ = two 3-ways + 4-way(s)', '240 V load = double-pole', 'Match the amp and volt rating to the circuit'] }],
  },
  cards: [
    { id: 'switch-types.hot', type: 'pick', prompt: 'A switch must open the…', options: ['Hot', 'Neutral', 'Ground', 'Box'], correct: 0 },
    { id: 'switch-types.stairs', type: 'pick', prompt: 'A light switched from top and bottom of stairs uses…', options: ['Two 3-way switches', 'One single-pole', 'One 4-way', 'A double-pole'], correct: 0 },
    { id: 'switch-types.three-places', type: 'pick', prompt: 'Switching from 3 places needs…', options: ['Two 3-ways and a 4-way', 'Three single-poles', 'Three 3-ways', 'One double-pole'], correct: 0 },
    { id: 'switch-types.traveler', type: 'type', prompt: 'The wires between two 3-way switches are called …', answer: 'travelers', accept: ['traveler', 'travellers', 'traveller'] },
    { id: 'switch-types.240', type: 'pick', prompt: 'A 240 V load switch is usually a…', options: ['Double-pole', 'Single-pole', '3-way', 'Dimmer'], correct: 0 },
    { id: 'switch-types.rating', type: 'pick', prompt: 'A 15 A switch on a 20 A circuit is…', options: ['Wrong: rating too low', 'Fine', 'Better', 'Required'], correct: 0 },
  ],
};
