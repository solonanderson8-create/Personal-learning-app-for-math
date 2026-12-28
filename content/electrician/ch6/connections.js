// Chapter 6, section 6: making connections. Strip, twist, tighten, contain.

export const section = {
  id: 'connections',
  title: 'Making connections',
  screens: [
    {
      type: 'choice',
      prompt: 'Where must a splice (wires joined together) be?',
      options: ['Inside a box or enclosure', 'Anywhere in the wall, taped', 'Under the carpet'],
      correct: 0,
      why: { 1: 'Tape in a wall is how fires start, and no one can find it later.', 2: 'Never.' },
      explain: 'Splices and connections go **in a box** that stays reachable (NEC 300.15, 314.29). The box contains sparks and lets people inspect it.',
    },
    {
      type: 'order',
      prompt: 'Join two wires with a twist-on wire connector. Tap in order (on a dead circuit).',
      items: [
        { label: 'Prove the circuit dead (live-dead-live)', why: 'Always first.' },
        { label: 'Strip the insulation to the length on the connector package', why: 'Too short = loose; too long = bare copper shows.' },
        { label: 'Hold the ends side by side, even', why: 'Even ends twist together well.' },
        { label: 'Twist the connector on clockwise until tight', why: 'Clockwise, like a bottle cap closing.' },
        { label: 'Tug each wire to check it holds', why: 'A pull test finds loose wires now, not later.' },
      ],
      explain: 'No bare copper should show below the connector. Use a connector **sized for that number and size of wires** (it is on the package).',
    },
    {
      type: 'choice',
      prompt: 'A wire goes under a screw terminal. Which way should the hook wrap around the screw?',
      options: ['Clockwise: the way the screw tightens', 'Counter-clockwise', 'It doesn’t matter'],
      correct: 0,
      why: { 1: 'Tightening would push the wire out.', 2: 'It does: one way pulls it in, the other pushes it out.' },
      explain: '**Clockwise**, so tightening pulls the loop in. Many devices now list a **torque** value: tighten to it with a torque screwdriver. Loose terminals heat up.',
    },
    {
      type: 'sort',
      prompt: 'Good connection or bad?',
      bins: ['Good', 'Bad'],
      items: [
        { label: 'Two coppers in a correct-size wire connector, tug-tested', bin: 0, why: 'Right size, tested.' },
        { label: 'Copper and aluminum twisted in a normal connector', bin: 1, why: 'Needs a connector listed for AL/CU.' },
        { label: 'Nicked copper from stripping too hard', bin: 1, why: 'A nick is a weak, hot spot. Cut and strip again.' },
        { label: 'Splice taped together inside a wall', bin: 1, why: 'Splices go in boxes.' },
        { label: 'Wire hooked clockwise and torqued to the label', bin: 0, why: 'Textbook.' },
      ],
      explain: 'Most electrical fires start at **bad connections**, not in the middle of a wire.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Rule', ''],
      rows: [
        ['Splices', 'Only inside boxes'],
        ['Strip length', 'As marked on the device or connector'],
        ['Screw hook', 'Clockwise'],
        ['Tighten', 'To the torque on the label'],
        ['Aluminum', 'AL/CU listed parts only'],
      ],
      note: 'Bad connections cause most electrical fires.',
    },
  ],
  reference: {
    steps: [{ title: 'Wire connector splice', steps: ['Prove dead', 'Strip to the marked length (no nicks)', 'Hold ends even', 'Twist the connector clockwise until tight', 'Tug-test each wire', 'No bare copper showing'] }],
    terms: [
      { term: 'Splice', meaning: 'Wires joined together. Must be inside a box.' },
      { term: 'Torque', meaning: 'How tight a screw must be. Many devices print it.' },
      { term: 'Wire connector ("wire nut")', meaning: 'A twist-on cap with a spring inside that joins wires.' },
    ],
  },
  cards: [
    { id: 'connections.box', type: 'pick', prompt: 'A splice must be…', options: ['Inside a box', 'Taped in the wall', 'Under insulation', 'Anywhere'], correct: 0 },
    { id: 'connections.hook', type: 'pick', prompt: 'Wrap a wire around a screw…', options: ['Clockwise', 'Counter-clockwise', 'Either way', 'Twice'], correct: 0 },
    { id: 'connections.nick', type: 'pick', prompt: 'A nicked wire should be…', options: ['Cut off and stripped again', 'Taped', 'Used anyway', 'Painted'], correct: 0 },
    { id: 'connections.fires', type: 'pick', prompt: 'Most electrical fires start at…', options: ['Bad connections', 'The middle of a wire', 'The meter', 'The plug label'], correct: 0 },
    { id: 'connections.tug', type: 'pick', prompt: 'After twisting on a connector you should…', options: ['Tug-test each wire', 'Tape it all', 'Cut the ends', 'Bend it hard'], correct: 0 },
    { id: 'connections.torque', type: 'type', prompt: 'The tightness value printed on a device is its …', answer: 'torque' },
  ],
};
