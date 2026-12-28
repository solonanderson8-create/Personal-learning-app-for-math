// Chapter 11, section 1: how a motor works, horsepower, the nameplate.

export const section = {
  id: 'motor-basics',
  title: 'How motors work',
  screens: [
    {
      type: 'choice',
      prompt: 'Two magnets: like poles push apart, opposite poles pull together. A motor uses this to…',
      options: ['Spin a shaft by pushing and pulling magnets around a circle', 'Heat water', 'Store power'],
      correct: 0,
      why: { 1: 'That is a heater.', 2: 'That is a battery.' },
      explain: 'Coils make magnetic fields that keep "chasing" the rotor round, like a donkey after a carrot on a stick. Electricity in → turning shaft out.',
    },
    {
      type: 'choice',
      prompt: 'Motor size is often given in **horsepower**. 1 hp is about…',
      options: ['746 watts', '100 watts', '10,000 watts'],
      correct: 0,
      why: { 1: 'Too small.', 2: 'Too big.' },
      explain: '1 hp = **746 W** of mechanical output. The motor draws a bit more than that, because some is lost as heat.',
    },
    { type: 'number', prompt: 'Horsepower to watts.', gen: 'hp-watts', explain: 'hp × 746.' },
    {
      type: 'sort',
      prompt: 'What does the motor **nameplate** tell you?',
      bins: ['On the nameplate', 'Not on it'],
      items: [
        { label: 'Volts and phase', bin: 0, why: 'e.g. 230/460 V, 3 phase.' },
        { label: 'FLA: full-load amps', bin: 0, why: 'Amps at full load.' },
        { label: 'RPM: speed', bin: 0, why: 'e.g. 1750 RPM.' },
        { label: 'Horsepower', bin: 0, why: 'Size.' },
        { label: 'The breaker brand to use', bin: 1, why: 'Not there. The breaker is sized by NEC 430.' },
      ],
      explain: 'For sizing wire and breakers the NEC mostly uses its **own tables** (430.248, 430.250), not the nameplate FLA. The nameplate sizes the overload.',
    },
    {
      type: 'choice',
      prompt: 'A motor starting up draws much more current than when running. About how much?',
      options: ['Often 5–7 times the running current, for a few seconds', 'Half', 'Exactly the same'],
      correct: 0,
      why: { 1: 'Starting is the hard part: it draws more.', 2: 'No: like pushing a stalled car, the start is hardest.' },
      explain: 'That **inrush** is why motor breakers are allowed to be sized larger than the wire (NEC 430.52), and why lights dim when a big motor starts.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Idea', ''],
      rows: [
        ['Motor', 'Magnets chasing round → spin'],
        ['1 hp', '746 W'],
        ['Nameplate', 'Volts, phase, FLA, RPM, hp'],
        ['Start-up', 'Big inrush, 5–7×'],
        ['Rules', 'NEC Article 430'],
      ],
    },
  ],
  reference: {
    formulas: [{ name: 'Horsepower', formula: 'W = hp × 746', example: '2 hp × 746 = 1,492 W' }],
    terms: [
      { term: 'FLA', meaning: 'Full-load amps: current at full load (on the nameplate).' },
      { term: 'Inrush', meaning: 'The big burst of current when a motor starts.' },
      { term: 'RPM', meaning: 'Revolutions per minute: motor speed.' },
    ],
  },
  cards: [
    { id: 'motor-basics.hp', type: 'number', gen: 'hp-watts' },
    { id: 'motor-basics.746', type: 'pick', prompt: '1 horsepower is about…', options: ['746 W', '100 W', '1,000 W', '120 W'], correct: 0 },
    { id: 'motor-basics.fla', type: 'pick', prompt: 'FLA on a nameplate means…', options: ['Full-load amps', 'Fast lock action', 'Flat line amps', 'Fuse level'], correct: 0 },
    { id: 'motor-basics.inrush', type: 'pick', prompt: 'A motor starting draws about … running current', options: ['5–7×', '½×', '1×', '100×'], correct: 0 },
    { id: 'motor-basics.article', type: 'pick', prompt: 'NEC article for motors:', options: ['430', '450', '250', '210'], correct: 0 },
    { id: 'motor-basics.rpm', type: 'type', prompt: 'Motor speed is given in … (3 letters)', answer: 'RPM' },
  ],
};
