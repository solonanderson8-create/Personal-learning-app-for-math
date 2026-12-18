// Chapter 2, section 6: live-dead-live (prove it dead) and lockout/tagout.
// Rules: NFPA 70E (Article 120, electrically safe work condition) and OSHA 29 CFR 1910.147
// (lockout/tagout). Paraphrased; the owner should check the real text. Claude can be wrong.

export const section = {
  id: 'live-dead-live',
  title: 'Live-dead-live + lockout/tagout',
  screens: [
    {
      type: 'choice',
      prompt: 'A breaker is labelled **Kitchen**. You switch it off. Is the kitchen outlet safe to touch now?',
      options: ['Not yet: labels are often wrong, so test it first', 'Yes: the breaker is off', 'Yes, if the lights went off'],
      correct: 0,
      why: {
        1: 'Panel labels are wrong all the time. And a box can hold wires from two circuits.',
        2: 'Lights and outlets are often on different circuits.',
      },
      explain: '**Test before you touch.** Every time. The breaker being off is a guess until your meter proves it.',
    },
    {
      type: 'order',
      prompt: 'Put the **live-dead-live** test in order.',
      items: [
        { label: 'Test your meter on a known live source: it shows volts', why: 'First, prove the meter can see voltage at all.' },
        { label: 'Test the circuit you will work on: it should show 0', why: 'You can’t trust a 0 until you know the meter works.' },
        { label: 'Test the meter on the known live source again: it shows volts', why: 'This one comes last: it proves the meter didn’t die during the middle test.' },
      ],
      explain: '**Live, dead, live.** The two live tests are bookends: they prove the meter worked before **and** after the "dead" reading.',
    },
    {
      type: 'choice',
      prompt: 'Step 1: known source reads **9.4 V**. Step 2: circuit reads **0.000**. Step 3: known source reads **0.000**. Is the circuit dead?',
      options: ['Can’t tell: the meter failed, so the 0 in step 2 means nothing', 'Yes, it read 0', 'Yes, two zeros make it sure'],
      correct: 0,
      why: {
        1: 'A broken meter also reads 0. Step 3 says the meter stopped working.',
        2: 'Two zeros from a dead meter prove nothing.',
      },
      explain: 'The last live test caught a failed meter (a blown fuse, a lead pulled out, a dead battery). Fix the meter and start again from step 1.',
    },
    {
      type: 'choice',
      prompt: 'What is a **known live source**?',
      options: ['Something you know has voltage, like a battery or a proving unit', 'Any wire in the wall', 'The circuit you just turned off'],
      correct: 0,
      why: {
        1: 'You don’t know if a random wire is live. That is the whole problem.',
        2: 'That is the thing you are testing, not the known source.',
      },
      explain: 'Pros carry a **proving unit**: a small box that makes a known voltage. For your home labs, a battery is your known source. Proving on wall power is for later, with a teacher.',
    },
    {
      type: 'choice',
      prompt: 'You are working on a circuit. Someone walks past the panel. What stops them turning it back on?',
      options: ['Your own padlock on the breaker and a tag with your name', 'A sticky note saying "don’t touch"', 'Telling a coworker to watch it'],
      correct: 0,
      why: {
        1: 'Notes fall off and get ignored.',
        2: 'Coworkers get called away.',
      },
      explain: '**Lockout/tagout (LOTO)**: your lock, your key, your name on the tag. Only you can take it off. OSHA’s rule for this is **29 CFR 1910.147**.',
    },
    {
      type: 'order',
      prompt: 'Put the **lockout/tagout** steps in order.',
      items: [
        { label: 'Tell the people affected that you are shutting it off', why: 'Warn people first, so nobody is surprised.' },
        { label: 'Switch the breaker off', why: 'Turn it off before you can lock it.' },
        { label: 'Put your lock and tag on it', why: 'Lock it once it is off, so it stays off.' },
        { label: 'Prove it dead: live-dead-live', why: 'Locked is not proven. Test before you touch.' },
        { label: 'Do the work', why: 'Work comes only after it is locked and proven dead.' },
      ],
      explain: 'Warn, off, lock, prove, work. When you finish, everyone stands clear, then **you** remove your own lock.',
    },
    {
      type: 'choice',
      prompt: 'Sam switches off the breaker, locks it, then starts cutting the cable. What did Sam skip?',
      options: ['Proving it dead with live-dead-live', 'Wearing a hat', 'Calling the boss'],
      correct: 0,
      why: {
        1: 'Not the point here.',
        2: 'Not the point here.',
      },
      explain: 'Locked is not the same as dead. Sam might have locked the **wrong** breaker, or the box might hold a second circuit. Test before you touch.',
    },
    {
      type: 'choice',
      prompt: 'Your meter shows **0.000** but the **HOLD** sign is on. Can you trust it?',
      options: ['No: HOLD froze an old number. Turn HOLD off and test again', 'Yes, 0 is 0', 'Yes, if it is on DC'],
      correct: 0,
      why: {
        1: 'A frozen 0 is old news, not a live reading.',
        2: 'DC or AC, a frozen number is still frozen.',
      },
      explain: 'Always check the screen for HOLD before trusting a "dead" reading.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['Rule', 'Why'],
      rows: [
        ['Test before you touch', 'Labels and breakers can be wrong'],
        ['Live-dead-live', 'Proves the meter worked before and after'],
        ['Lockout/tagout', 'Your lock, your key: nobody else turns it on'],
        ['Locked ≠ dead', 'Always prove it dead after locking'],
        ['Check for HOLD', 'A frozen screen can lie'],
      ],
      note: 'Rules: NFPA 70E (Article 120) and OSHA 1910.147. I paraphrased them. Check the real text, and know I can be wrong.',
    },
  ],
  // Resource page entries (show once the lesson is finished).
  reference: {
    terms: [
      { term: 'Test before you touch', meaning: 'Breaker labels are often wrong. Prove it dead every time.' },
      { term: 'Known live source', meaning: 'Something you know has voltage: a battery, or a proving unit.' },
      { term: 'Proving unit', meaning: 'A small box that makes a known voltage to check your meter.' },
      { term: 'Lockout/tagout (LOTO)', meaning: 'Your lock and your name tag on the breaker. Only you remove it. OSHA 29 CFR 1910.147.' },
      { term: 'Locked ≠ dead', meaning: 'Wrong breaker or a second circuit in the box. Still test.' },
    ],
    steps: [
      { title: 'Live-dead-live', steps: ['Test the meter on a known live source: it shows volts', 'Test the circuit: it should show 0', 'Test the known live source again: it shows volts', 'If step 3 fails, the 0 meant nothing. Fix the meter and start over'] },
      { title: 'Lockout/tagout', steps: ['Tell the people affected', 'Switch the breaker off', 'Put your lock and tag on', 'Prove it dead: live-dead-live', 'Do the work', 'Everyone clear, then remove your own lock'] },
    ],
  },
  cards: [
    { id: 'live-dead-live.order', type: 'pick', prompt: 'The live-dead-live order is…', options: ['Known live → circuit → known live', 'Circuit → known live → circuit', 'Circuit only', 'Known live → circuit'], correct: 0 },
    { id: 'live-dead-live.why-last', type: 'pick', prompt: 'Why test the known live source again at the end?', options: ['To prove the meter didn’t fail during the test', 'To use up time', 'To charge the meter', 'It isn’t needed'], correct: 0 },
    { id: 'live-dead-live.fail', type: 'pick', prompt: 'The final known-live test reads 0. What do you do?', options: ['Don’t trust the dead reading: fix the meter and start again', 'Start work', 'Call it dead', 'Press HOLD'], correct: 0 },
    { id: 'live-dead-live.label', type: 'pick', prompt: 'A panel label says "Kitchen". You turned it off. Next you…', options: ['Test before you touch', 'Start work', 'Trust the label', 'Flip it twice'], correct: 0 },
    { id: 'live-dead-live.loto', type: 'type', prompt: 'Putting your own lock and tag on a breaker is called lockout/…', answer: 'tagout' },
    { id: 'live-dead-live.prover', type: 'pick', prompt: 'A small box that makes a known voltage to check your meter is a…', options: ['Proving unit', 'Breaker', 'Fuse', 'Junction box'], correct: 0 },
    { id: 'live-dead-live.locked', type: 'pick', prompt: 'After locking out a breaker, the circuit is…', options: ['Not proven dead until you test it', 'Definitely dead', 'Safe for everyone', 'Live'], correct: 0 },
    { id: 'live-dead-live.loto-order', type: 'pick', prompt: 'Which comes right after putting your lock and tag on?', options: ['Prove it dead', 'Do the work', 'Remove the lock', 'Tell people'], correct: 0 },
  ],
};
