// Chapter 4, section 3: circuit breakers. Heat for overloads, magnets for shorts, and a reset.

export const section = {
  id: 'breakers',
  title: 'Why breakers trip',
  screens: [
    {
      type: 'choice',
      prompt: 'A breaker is a switch that flips itself off. What makes it flip?',
      options: ['Too much current', 'Too little current', 'A timer'],
      correct: 0,
      why: { 1: 'Low current is normal: a lamp on a 15 A circuit is fine.', 2: 'Breakers have no timer.' },
      explain: 'Too much current. Unlike a fuse, a breaker can be **reset** and used again.',
    },
    {
      type: 'sort',
      prompt: 'A breaker has two trip parts. Which one acts?',
      bins: ['Heat strip (thermal, slow)', 'Magnet (magnetic, instant)'],
      items: [
        { label: 'A bit too much load for 10 minutes', bin: 0, why: 'A metal strip slowly bends as it warms, then trips.' },
        { label: 'A dead short: hot touches neutral', bin: 1, why: 'The huge current makes a strong magnet that yanks it open instantly.' },
        { label: 'Space heater on a full circuit, trips after a while', bin: 0, why: 'Overload: heat builds up.' },
        { label: 'Bang the moment a nail hits a cable', bin: 1, why: 'Short: instant magnetic trip.' },
      ],
      explain: 'Thermal (a bending strip, like a thermostat) for **overloads**. Magnetic for **shorts**. Together they make an **inverse-time** curve: the more over, the faster it trips.',
    },
    {
      type: 'goal',
      prompt: 'Trip this 1.5 A breaker with a short.',
      visual: { kind: 'circuit', layout: 'series', n: 2, closed: true, breaker: 1.5, unlock: ['short'] },
      target: { tripped: true },
      explain: 'Instant. Now the job is to **find the short**, not just to reset it.',
    },
    {
      type: 'choice',
      prompt: 'How do you reset a tripped house breaker?',
      options: ['Push the handle firmly to OFF, then back to ON', 'Just flick it to ON', 'Tap it gently'],
      correct: 0,
      why: { 1: 'A tripped handle sits in the middle. Most need to go fully OFF first to re-latch.', 2: 'Tapping does nothing.' },
      explain: 'Tripped breakers rest in the middle. **OFF first, then ON.** If it trips again at once, stop: there is a fault. (In this course you learn it. Panel work comes later, with a licensed electrician.)',
    },
    {
      type: 'choice',
      prompt: 'A 240 V dryer needs both hot legs. What breaker?',
      options: ['A double-pole (2-pole) breaker', 'Two single-pole breakers anywhere', 'A 15 A single-pole'],
      correct: 0,
      why: { 1: 'Two loose ones could leave one hot live when the other trips. They must be tied together.', 2: 'One pole gives only 120 V.' },
      explain: 'A **2-pole** breaker takes two spaces and trips **both** hots together. Common: dryer 30 A, range 40–50 A, water heater 30 A.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Breaker part', 'Trips for', 'Speed'],
      rows: [
        ['Thermal strip', 'Overload', 'Slow (seconds to minutes)'],
        ['Magnet', 'Short circuit', 'Instant'],
        ['Reset', 'OFF, then ON', ''],
        ['2-pole', '240 V loads', 'Trips both hots'],
      ],
      note: 'Trips again right away? There is a fault. Find it.',
    },
  ],
  reference: {
    terms: [
      { term: 'Circuit breaker', meaning: 'A switch that opens itself on too much current. Resettable.' },
      { term: 'Thermal trip', meaning: 'A metal strip bends as it heats. Slow. For overloads.' },
      { term: 'Magnetic trip', meaning: 'A magnet yanks it open on huge current. Instant. For shorts.' },
      { term: 'Inverse time', meaning: 'The more over the limit, the faster it trips.' },
      { term: '2-pole breaker', meaning: 'Takes two spaces, feeds 240 V, trips both hots together.' },
    ],
    steps: [{ title: 'Reset a breaker', steps: ['Find the tripped one (handle in the middle)', 'Push it firmly to OFF', 'Then to ON', 'Trips again at once? Stop: there is a fault'] }],
  },
  cards: [
    { id: 'breakers.why', type: 'pick', prompt: 'A breaker trips because of…', options: ['Too much current', 'Too little current', 'A timer', 'Low voltage'], correct: 0 },
    { id: 'breakers.thermal', type: 'pick', prompt: 'The thermal part of a breaker trips for…', options: ['Overloads', 'Shorts', 'Ground faults only', 'Lightning'], correct: 0 },
    { id: 'breakers.magnetic', type: 'pick', prompt: 'The magnetic part of a breaker trips for…', options: ['Shorts (instant)', 'Overloads', 'Arcing', 'Open circuits'], correct: 0 },
    { id: 'breakers.reset', type: 'pick', prompt: 'To reset a tripped breaker…', options: ['OFF first, then ON', 'Just ON', 'Tap it', 'Wait a day'], correct: 0 },
    { id: 'breakers.two-pole', type: 'pick', prompt: 'A 240 V dryer uses a…', options: ['2-pole breaker', '1-pole 15 A', 'GFCI outlet', 'Fuse'], correct: 0 },
    { id: 'breakers.vs-fuse', type: 'pick', prompt: 'A breaker beats a fuse because it…', options: ['Can be reset', 'Never trips', 'Is bigger', 'Needs no wire'], correct: 0 },
  ],
};
