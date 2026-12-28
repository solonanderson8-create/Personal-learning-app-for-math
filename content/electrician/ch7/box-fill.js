// Chapter 7, section 2: box fill. Too many wires in a box = heat and damage.

export const section = {
  id: 'box-fill',
  title: 'Box fill',
  screens: [
    {
      type: 'choice',
      prompt: 'Stuffing too many clothes into a suitcase. What happens to the zip and the clothes?',
      options: ['They get crushed and strained', 'Nothing', 'They get cooler'],
      correct: 0,
      why: { 1: 'Something has to give.', 2: 'Packed tight means hotter, not cooler.' },
      explain: 'A crammed box crushes insulation, loosens connections and traps heat. The NEC limits how much goes in: **box fill** (314.16).',
    },
    {
      type: 'sort',
      prompt: 'How each thing counts in box fill (as "conductors"):',
      bins: ['Counts 1 each', 'Counts 2', 'All together count 1'],
      items: [
        { label: 'Each insulated wire that enters and ends or splices', bin: 0, why: 'Each one counts 1.' },
        { label: 'A switch or outlet (on its strap)', bin: 1, why: 'A device counts 2, based on the largest wire on it.' },
        { label: 'All the bare ground wires', bin: 2, why: 'All grounds together count 1.' },
        { label: 'Internal cable clamps (all of them)', bin: 2, why: 'All internal clamps together count 1.' },
      ],
      explain: 'Then multiply by the space each wire needs: **14 AWG = 2.0 in³, 12 AWG = 2.25 in³, 10 AWG = 2.5 in³** (Table 314.16(B)). Wire nuts and short jumpers inside the box don’t count.',
    },
    {
      type: 'choice',
      prompt: 'Two 14/2 cables with ground and one switch. How many "conductors"?',
      options: ['7', '6', '9'],
      correct: 0,
      why: { 1: 'Don’t forget the grounds count 1.', 2: 'Grounds count 1 all together, not 1 each.' },
      explain: '4 insulated wires + 2 for the switch + 1 for all grounds = **7**. 7 × 2.0 = **14 in³** needed.',
    },
    { type: 'number', prompt: 'Your turn: how big must the box be?', gen: 'box-fill', explain: 'Count, then multiply by the volume per wire.' },
    {
      type: 'choice',
      prompt: 'The box is stamped **18 cu in**. You need 20.25. What now?',
      options: ['Use a bigger box (or add an extension ring)', 'Squeeze them in', 'Remove the ground'],
      correct: 0,
      why: { 1: 'That is exactly what the rule prevents.', 2: 'Never remove a ground.' },
      explain: 'Plastic boxes print their volume inside. Steel box sizes are in Table 314.16(A). Too small? **Go bigger**.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Item', 'Counts as'],
      rows: [
        ['Each insulated wire', '1'],
        ['Each device (switch/outlet)', '2'],
        ['All grounds', '1'],
        ['All internal clamps', '1'],
        ['14 / 12 / 10 AWG', '2.0 / 2.25 / 2.5 in³ each'],
      ],
    },
  ],
  reference: {
    formulas: [
      { name: 'Box fill', formula: 'volume = (wires + 2 per device + 1 grounds + 1 clamps) × in³ per wire', example: '(4 + 2 + 1) × 2.0 = 14 in³' },
      { name: 'Volume per wire (314.16(B))', formula: '14 AWG 2.0 · 12 AWG 2.25 · 10 AWG 2.5 in³', example: '12 AWG × 8 = 18 in³' },
    ],
    steps: [{ title: 'Box fill check', steps: ['Count insulated wires', 'Add 2 for each device', 'Add 1 for all grounds', 'Add 1 if internal clamps', 'Multiply by in³ per wire', 'Compare with the box’s stamped volume'] }],
  },
  cards: [
    { id: 'box-fill.calc', type: 'number', gen: 'box-fill' },
    { id: 'box-fill.device', type: 'pick', prompt: 'In box fill, a switch counts as…', options: ['2', '1', '0', '4'], correct: 0 },
    { id: 'box-fill.grounds', type: 'pick', prompt: 'All the ground wires together count as…', options: ['1', '1 each', '2', '0'], correct: 0 },
    { id: 'box-fill.14', type: 'pick', prompt: 'Each 14 AWG wire needs…', options: ['2.0 in³', '2.25 in³', '2.5 in³', '1.5 in³'], correct: 0 },
    { id: 'box-fill.12', type: 'pick', prompt: 'Each 12 AWG wire needs…', options: ['2.25 in³', '2.0 in³', '3.0 in³', '1.75 in³'], correct: 0 },
    { id: 'box-fill.small', type: 'pick', prompt: 'The box is too small for the fill. You…', options: ['Use a bigger box', 'Squeeze them in', 'Cut the ground', 'Tape it shut'], correct: 0 },
  ],
};
