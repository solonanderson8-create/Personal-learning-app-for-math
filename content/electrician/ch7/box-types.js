// Chapter 7, section 1: electrical boxes. Plastic vs steel, new vs old work, ceiling boxes.

export const section = {
  id: 'box-types',
  title: 'Boxes: plastic vs steel',
  screens: [
    {
      type: 'choice',
      prompt: 'Why does every switch, outlet and splice sit in a box?',
      options: ['The box contains sparks and heat, holds the device, and protects the wires', 'It looks neater', 'To save wire'],
      correct: 0,
      why: { 1: 'Looks are a bonus. Safety is the reason.', 2: 'Boxes use more wire, not less.' },
      explain: 'A box is a small fireproof room for connections. If something arcs, the box keeps it in.',
    },
    {
      type: 'sort',
      prompt: 'Plastic (nonmetallic) or steel box?',
      bins: ['Plastic is common', 'Steel is needed or common'],
      items: [
        { label: 'House wired with NM-B cable', bin: 0, why: 'Plastic boxes are cheap and common with NM cable.' },
        { label: 'Wiring in metal conduit (EMT)', bin: 1, why: 'Metal conduit goes into metal boxes; the conduit can be the ground path.' },
        { label: 'Commercial building with MC cable', bin: 1, why: 'Steel boxes are standard in commercial work.' },
        { label: 'Box that might get hit (garage wall, exposed)', bin: 1, why: 'Steel is tougher.' },
      ],
      explain: 'A **steel box must be grounded** (the ground wire screws to it). A plastic box can’t conduct, so it needs no bonding, but the device still gets grounded.',
    },
    {
      type: 'choice',
      prompt: 'Adding an outlet to a finished wall, with no open studs. What box?',
      options: ['An old-work (remodel) box with clamps or wings', 'A new-work box nailed to the stud', 'No box: just the outlet'],
      correct: 0,
      why: { 1: 'You can’t reach the stud to nail it without tearing the wall open.', 2: 'Never. Always a box.' },
      explain: '**New-work** boxes nail to studs before drywall. **Old-work** boxes grip the drywall from behind with wings or clamps.',
    },
    {
      type: 'choice',
      prompt: 'A heavy ceiling fan goes where a light was. The old box is plain plastic. OK?',
      options: ['No: use a box marked for fan support', 'Yes', 'Yes, with extra screws'],
      correct: 0,
      why: { 1: 'A spinning fan wobbles and pulls. A plain box can fail and drop it.', 2: 'Screws don’t change the box’s rating.' },
      explain: 'Fans need a box **listed for fan support** (NEC 314.27(C)). A ceiling light box must hold at least 50 lb (heavier fixtures need their own support).',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Box', 'Use'],
      rows: [
        ['Plastic (nonmetallic)', 'Houses with NM cable'],
        ['Steel', 'Conduit, MC, commercial; must be grounded'],
        ['New-work', 'Nailed to open studs'],
        ['Old-work', 'Grips finished drywall'],
        ['Fan-rated', 'Ceiling fans'],
      ],
      note: 'Every splice and device lives in a box.',
    },
  ],
  reference: {
    terms: [
      { term: 'Device box', meaning: 'Holds a switch or outlet.' },
      { term: 'Octagon / round box', meaning: 'Usually ceiling lights.' },
      { term: '4-square box', meaning: 'A big square box, common with conduit; takes a mud ring.' },
      { term: 'New-work box', meaning: 'Nails to studs before the drywall goes up.' },
      { term: 'Old-work box', meaning: 'Mounts in finished drywall using wings or clamps.' },
      { term: 'Fan-rated box', meaning: 'Listed to hold a ceiling fan (NEC 314.27(C)).' },
    ],
  },
  cards: [
    { id: 'box-types.why', type: 'pick', prompt: 'A box’s main job is to…', options: ['Contain sparks and protect connections', 'Look neat', 'Save wire', 'Cool the wire'], correct: 0 },
    { id: 'box-types.steel', type: 'pick', prompt: 'A steel box must be…', options: ['Grounded', 'Painted', 'Plastic-lined', 'Empty'], correct: 0 },
    { id: 'box-types.old', type: 'pick', prompt: 'For a finished wall, use a…', options: ['Old-work box', 'New-work box', 'No box', 'Fan box'], correct: 0 },
    { id: 'box-types.fan', type: 'pick', prompt: 'A ceiling fan needs a box that is…', options: ['Listed for fan support', 'Any plastic box', 'Painted white', 'Extra deep only'], correct: 0 },
    { id: 'box-types.50', type: 'pick', prompt: 'A ceiling light box must hold at least…', options: ['50 lb', '5 lb', '500 lb', '10 lb'], correct: 0 },
  ],
};
