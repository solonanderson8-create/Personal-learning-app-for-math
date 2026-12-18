// Chapter 2, section 2: shorts, arc flash and arc blast, and the gear that protects you.
// Workplace safety rules live in NFPA 70E (not the NEC) and OSHA. Paraphrased, not copied.

export const section = {
  id: 'arc-flash',
  title: 'Arc flash and burns',
  screens: [
    {
      type: 'choice',
      prompt: 'A screwdriver slips and touches two live parts at once. Current takes the screwdriver as a shortcut. What is that called?',
      options: ['A short circuit', 'An open circuit', 'A light switch'],
      correct: 0,
      why: {
        1: 'Open means the path is **broken**, so nothing flows. This is the opposite: a new, easy path.',
        2: 'A switch is meant to be there. A slipping screwdriver is not.',
      },
      explain: 'A **short circuit** is a shortcut with almost no resistance. The current skips the load (the bulb, the heater) and rushes through the shortcut.',
    },
    {
      type: 'goal',
      prompt: 'A short has almost no resistance. Squeeze the resistance down to the **lowest** it goes, then Check. Watch the flow.',
      visual: { kind: 'flow-loop', volts: 12, ohms: 6, unlock: ['ohms'] },
      target: { ohms: 1 },
      explain: 'Less resistance, more flow. In a real short the resistance is nearly zero, so the current can jump to **thousands of amps** until a breaker or fuse stops it.',
    },
    {
      type: 'choice',
      prompt: 'With thousands of amps, the metal melts and the **air itself** carries current in a blinding blast. That is called…',
      options: ['An arc flash', 'Static electricity', 'A ground'],
      correct: 0,
      why: {
        1: 'Static is a tiny zap with almost no current. This is the opposite.',
        2: 'Ground is a safe path back. An arc is current jumping through the air.',
      },
      explain: 'An **arc flash** can reach about **35,000 °F**, hotter than the surface of the sun. It happens in a split second.',
    },
    {
      type: 'choice',
      prompt: 'What does an arc flash do to a person standing in front of it?',
      options: ['Burns, a pressure blast, flying molten metal, blinding light and noise', 'Only a small tingle', 'Nothing if they stand still'],
      correct: 0,
      why: {
        1: 'A tingle is a tiny shock. An arc flash is an explosion of heat.',
        2: 'Standing still does not help. Distance, gear and turning power off do.',
      },
      explain: 'The heat burns skin and sets clothes on fire. The **arc blast** (pressure wave) can throw you and spray melted copper. The light can hurt your eyes and the bang your ears.',
    },
    {
      type: 'sort',
      prompt: 'Does it protect you from an arc flash?',
      bins: ['Protects', 'Does not'],
      items: [
        { label: 'Arc-rated (AR) clothing', bin: 0, why: 'AR clothing is tested not to catch fire or melt.' },
        { label: 'Face shield and safety glasses', bin: 0, why: 'They guard your eyes and face from light and flying metal.' },
        { label: 'Rated rubber insulating gloves', bin: 0, why: 'They stop shock and, with leather covers, protect your hands.' },
        { label: 'Polyester shirt', bin: 1, why: 'Polyester melts and sticks to your skin. Very bad in a flash.' },
        { label: 'Metal ring or watch', bin: 1, why: 'Metal conducts and can make a short itself. Take it off.' },
      ],
      explain: 'This gear is called **PPE** (personal protective equipment). The workplace rules for it are in **NFPA 70E**, a different book from the NEC.',
    },
    {
      type: 'choice',
      prompt: 'Why do electricians take off rings and watches before work?',
      options: ['Metal across two live parts makes a short and gets red hot', 'They might get scratched', 'It is a dress code'],
      correct: 0,
      why: {
        1: 'Scratches are the least of it.',
        2: 'It is about safety, not looks.',
      },
      explain: 'A ring is a little loop of metal. Across a battery or live parts it becomes a short: it can heat up enough to burn a finger badly, even on a 12 V car battery.',
    },
    {
      type: 'choice',
      prompt: 'What is the **best** way to avoid an arc flash?',
      options: ['Turn the power off and prove it is off before working', 'Work quickly', 'Wear thick winter gloves'],
      correct: 0,
      why: {
        1: 'Speed causes slips. Slips cause shorts.',
        2: 'Winter gloves are not rated. They can melt or burn.',
      },
      explain: 'No power, no arc. NFPA 70E says to make it **dead and prove it dead** first (that is the next sections). PPE is the backup for when something goes wrong.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Word', 'What it means'],
      rows: [
        ['Short circuit', 'A shortcut with almost no resistance: huge current'],
        ['Arc flash', 'Current jumping through air: heat up to ~35,000 °F'],
        ['Arc blast', 'The pressure wave and flying molten metal'],
        ['PPE', 'Arc-rated clothes, face shield, rated gloves'],
        ['NFPA 70E', 'The workplace electrical safety rules'],
      ],
      note: 'Best protection: power off and proven off. PPE is the backup.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Short circuit', meaning: 'A shortcut with almost no resistance. Current skips the load and jumps very high.' },
      { term: 'Arc flash', meaning: 'Current jumping through air in a blinding blast. Up to about 35,000 °F.' },
      { term: 'Arc blast', meaning: 'The pressure wave and flying melted metal from an arc flash.' },
      { term: 'PPE', meaning: 'Personal protective equipment: arc-rated clothes, face shield, rated gloves.' },
      { term: 'NFPA 70E', meaning: 'The workplace electrical safety rules (a different book from the NEC).' },
      { term: 'Rings and watches', meaning: 'Take them off: metal across live parts makes a short and burns.' },
    ],
  },
  cards: [
    { id: 'arc-flash.short', type: 'type', prompt: 'A shortcut path with almost no resistance is a short…', answer: 'circuit' },
    { id: 'arc-flash.amps', type: 'pick', prompt: 'In a short, the resistance is nearly zero, so the current…', options: ['Jumps very high', 'Drops to zero', 'Stays the same', 'Turns to AC'], correct: 0 },
    { id: 'arc-flash.name', type: 'pick', prompt: 'Current jumping through the air in a blinding, hot blast is an…', options: ['Arc flash', 'Open circuit', 'Ground fault', 'Static zap'], correct: 0 },
    { id: 'arc-flash.temp', type: 'pick', prompt: 'An arc flash can reach about…', options: ['35,000 °F', '350 °F', '3,500 °F', '100 °F'], correct: 0 },
    { id: 'arc-flash.ppe-word', type: 'type', prompt: 'Protective gear is called (3 letters)…', answer: 'ppe' },
    { id: 'arc-flash.polyester', type: 'pick', prompt: 'Why is a polyester shirt bad near an arc flash?', options: ['It melts onto your skin', 'It conducts', 'It is too heavy', 'It is too bright'], correct: 0 },
    { id: 'arc-flash.ring', type: 'pick', prompt: 'Why take off rings before electrical work?', options: ['Metal can short live parts and burn you', 'They get dirty', 'Dress code', 'They slow you down'], correct: 0 },
    { id: 'arc-flash.book', type: 'pick', prompt: 'Which book holds the workplace electrical safety rules?', options: ['NFPA 70E', 'The NEC', 'The phone book', 'The meter manual'], correct: 0 },
    { id: 'arc-flash.best', type: 'pick', prompt: 'The best way to avoid an arc flash is to…', options: ['Turn power off and prove it off', 'Work fast', 'Wear winter gloves', 'Stand to one side'], correct: 0 },
  ],
};
