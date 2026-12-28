// Chapter 12, section 3: control panels. DIN rail, terminal blocks, wire duct, labels.

export const section = {
  id: 'control-panels',
  title: 'Inside a control panel',
  screens: [
    {
      type: 'choice',
      prompt: 'Inside a control cabinet, parts snap onto a metal rail 35 mm wide. It is called…',
      options: ['DIN rail', 'Bus bar', 'Conduit'],
      correct: 0,
      why: { 1: 'Bus bars carry current in panels.', 2: 'Conduit is a pipe for wires.' },
      explain: '**DIN rail** is a standard top-hat rail. Relays, terminal blocks, small breakers and power supplies all clip on, like LEGO on a base plate.',
    },
    {
      type: 'sort',
      prompt: 'Match the part to its job.',
      bins: ['Terminal block', 'Wire duct', 'Wire labels'],
      items: [
        { label: 'Field wires land here, then jumpers go to the parts', bin: 0, why: 'A clean hand-off point.' },
        { label: 'Slotted plastic channel that hides and guides wires', bin: 1, why: 'Wire duct (or "panduit").' },
        { label: 'Each wire end marked with a number matching the drawing', bin: 2, why: 'So anyone can trace it.' },
      ],
      explain: 'A good panel looks like a neat map: power at the top, controls in the middle, field terminals at the bottom.',
    },
    {
      type: 'choice',
      prompt: 'Industrial control panels in the US are often built and labelled to which standard?',
      options: ['UL 508A', 'NEMA 5-15', 'IP67'],
      correct: 0,
      why: { 1: 'That is an outlet shape.', 2: 'That is a water rating.' },
      explain: '**UL 508A** is the standard many shops build to. The NEC covers industrial machinery in **Article 409** (panels) and **670**.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Part', 'Job'],
      rows: [
        ['DIN rail', 'Mounting rail (35 mm)'],
        ['Terminal blocks', 'Where field wires land'],
        ['Wire duct', 'Guides and hides wires'],
        ['Labels', 'Match the drawing'],
        ['UL 508A', 'Panel build standard'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'DIN rail', meaning: 'Standard 35 mm metal rail that control parts clip onto.' },
      { term: 'Terminal block', meaning: 'A clamp point where wires connect, mounted on DIN rail.' },
      { term: 'Wire duct', meaning: 'Slotted channel that holds wires in a panel.' },
      { term: 'UL 508A', meaning: 'Standard for building industrial control panels.' },
    ],
  },
  cards: [
    { id: 'control-panels.din', type: 'pick', prompt: 'Control parts clip onto…', options: ['DIN rail', 'Bus bar', 'Conduit', 'Romex'], correct: 0 },
    { id: 'control-panels.tb', type: 'pick', prompt: 'Field wires usually land on…', options: ['Terminal blocks', 'The door', 'The ground rod', 'Wire nuts'], correct: 0 },
    { id: 'control-panels.duct', type: 'pick', prompt: 'Slotted plastic channel for wires in a panel:', options: ['Wire duct', 'EMT', 'DIN rail', 'Sleeving'], correct: 0 },
    { id: 'control-panels.ul', type: 'pick', prompt: 'A common panel-building standard:', options: ['UL 508A', 'IP65', 'NEMA 5-20', 'AWG 12'], correct: 0 },
    { id: 'control-panels.din-word', type: 'type', prompt: 'The 35 mm mounting rail is called … rail', answer: 'DIN' },
  ],
};
