// Chapter 2, section 7: safe home lab rules and the shopping list.
// Home labs: batteries only (about 12 V or less, and never a car battery). Never a panel or outlet.

export const section = {
  id: 'home-lab',
  title: 'Safe home labs + shopping list',
  screens: [
    {
      type: 'choice',
      prompt: 'What is the most your home labs will ever use?',
      options: ['Small batteries: about 12 V or less', '120 V from the wall, if careful', 'Whatever the meter can read'],
      correct: 0,
      why: {
        1: 'Wall power can kill. That is for later, with a teacher or journeyman beside you.',
        2: 'Your meter reads up to 1000 V. That doesn’t make 1000 V safe to play with.',
      },
      explain: '**Batteries only.** Never open a panel, outlet or switch box for a lab. Real house wiring comes in an apprenticeship, with supervision.',
    },
    {
      type: 'sort',
      prompt: 'OK for a home lab?',
      bins: ['OK', 'Not for home labs'],
      items: [
        { label: '9 V battery', bin: 0, why: 'Low push: safe to hold.' },
        { label: 'AA batteries', bin: 0, why: 'Low push: safe to hold.' },
        { label: 'Alligator clip leads', bin: 0, why: 'They hold parts together so your hands stay free.' },
        { label: 'A wall outlet', bin: 1, why: '120 V can drive deadly current through you.' },
        { label: 'Inside the breaker panel', bin: 1, why: 'Deadly voltage, and arc flash risk. Never for labs.' },
        { label: 'A car battery', bin: 1, why: 'Only 12 V, but it can push hundreds of amps into a short: burns, melted tools, even an explosion.' },
      ],
      explain: 'Low volts **and** low current. A car battery is low volts but huge current, so it stays out.',
    },
    {
      type: 'choice',
      prompt: 'You join the **+** and **−** of a 9 V battery with a bare wire. What happens?',
      options: ['A short: the wire and battery get hot', 'Nothing happens', 'The battery charges up'],
      correct: 0,
      why: {
        1: 'No resistance means lots of current. Current makes heat.',
        2: 'You can’t charge a battery with itself.',
      },
      explain: 'Even a "safe" battery can burn you through a short. Keep 9 V batteries away from coins and keys in a pocket or drawer: tape the ends or keep the cap on.',
    },
    {
      type: 'sort',
      prompt: 'Good habit or bad habit?',
      bins: ['Good habit', 'Bad habit'],
      items: [
        { label: 'Set the dial before the probes touch anything', bin: 0, why: 'Choose the job first, then measure.' },
        { label: 'Turn the dial while the probes are on something', bin: 1, why: 'You can pass through amps settings on the way. Lift the probes first.' },
        { label: 'Check the leads for cracks', bin: 0, why: 'Damaged leads can put you in the loop.' },
        { label: 'Leave the red lead in the 10A hole', bin: 1, why: 'Next time you measure volts, that is a short through the meter.' },
        { label: 'Work on a dry table', bin: 0, why: 'Dry means higher resistance and fewer surprises.' },
        { label: 'Turn the dial to OFF when done', bin: 0, why: 'Saves the meter’s battery.' },
      ],
      explain: 'Good habits at 9 V become automatic. That is what keeps you safe at 240 V later.',
    },
    {
      type: 'recap',
      prompt: 'Your shopping list (prices are rough)',
      columns: ['Item', 'Why', 'About'],
      rows: [
        ['9 V battery', 'Measuring volts; known live source', '$3–5'],
        ['AA batteries (4-pack)', 'Measuring volts; later circuits', '$4–6'],
        ['Alligator clip test leads', 'Hold parts together hands-free', '$6–10'],
        ['2×AA battery holder with wires (optional)', 'Easy battery hookup', '$3–6 (often online only)'],
      ],
      note: 'Home Depot has the batteries and usually alligator test leads. A battery holder may be online only. Chapter 3 will add a few small parts (bulbs, resistors), and I’ll list them then.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Home lab limit', meaning: 'Small batteries only, about 12 V or less. Never a panel or an outlet.' },
      { term: 'Car battery', meaning: 'Only 12 V, but hundreds of amps into a short. Not for home labs.' },
      { term: 'Shorted 9 V battery', meaning: 'Gets hot. Keep it away from coins and keys; tape the ends.' },
    ],
    steps: [
      { title: 'Lab habits', steps: ['Check the leads for cracks', 'Set the dial before the probes touch anything', 'Lift the probes before turning the dial', 'Red lead back in VΩ when done', 'Dial to OFF'] },
    ],
  },
  cards: [
    { id: 'home-lab.limit', type: 'pick', prompt: 'Home labs use at most…', options: ['Small batteries, about 12 V or less', '120 V from the wall', '240 V', 'Whatever the meter reads'], correct: 0 },
    { id: 'home-lab.car', type: 'pick', prompt: 'Why is a 12 V car battery NOT for home labs?', options: ['It can push hundreds of amps into a short', 'It is AC', 'Its voltage is deadly', 'It has no terminals'], correct: 0 },
    { id: 'home-lab.short', type: 'pick', prompt: 'A wire across a 9 V battery’s + and − makes…', options: ['A short: things get hot', 'Nothing', 'A charge', 'An open circuit'], correct: 0 },
    { id: 'home-lab.pocket', type: 'pick', prompt: 'Why keep 9 V batteries away from coins and keys?', options: ['Metal can short the terminals and get hot', 'They lose charge', 'They rust', 'They get heavy'], correct: 0 },
    { id: 'home-lab.dial', type: 'pick', prompt: 'When should you turn the meter’s dial?', options: ['With the probes off everything', 'While measuring', 'Only on AC', 'Never'], correct: 0 },
    { id: 'home-lab.panel', type: 'pick', prompt: 'For a home lab, opening the breaker panel is…', options: ['Never OK', 'OK if the main is off', 'OK with gloves', 'OK on weekends'], correct: 0 },
    { id: 'home-lab.off', type: 'pick', prompt: 'When you finish measuring, turn the dial to…', options: ['OFF', 'V', 'A', 'NCV'], correct: 0 },
  ],
};
