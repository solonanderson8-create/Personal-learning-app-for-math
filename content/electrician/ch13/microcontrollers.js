// Chapter 13, section 3: Arduino and plug-and-play electronics.

export const section = {
  id: 'microcontrollers',
  title: 'Arduino and small electronics',
  screens: [
    {
      type: 'choice',
      prompt: 'An Arduino is a small board that runs a program, like a mini PLC. It works at about…',
      options: ['5 V (or 3.3 V) DC', '120 V AC', '480 V'],
      correct: 0,
      why: { 1: 'Never connect house power to it.', 2: 'Way too high.' },
      explain: 'Arduinos are **hobby and prototype** tools: cheap, low-voltage, great for learning. PLCs are built tough for factories.',
    },
    {
      type: 'choice',
      prompt: 'An Arduino pin gives about 20 milliamps. Can it run a 12 V motor directly?',
      options: ['No: use a relay module or a transistor driver', 'Yes', 'Only on Fridays'],
      correct: 0,
      why: { 1: 'The pin would be destroyed.', 2: 'No.' },
      explain: 'Same idea as Chapter 11: a **small signal drives a relay**, and the relay switches the bigger load. Keep any mains-voltage switching to listed, enclosed products.',
    },
    {
      type: 'sort',
      prompt: 'PLC or Arduino?',
      bins: ['PLC', 'Arduino'],
      items: [
        { label: 'Running a factory conveyor all year', bin: 0, why: 'Industrial-grade.' },
        { label: 'Learning to code with blinking LEDs', bin: 1, why: 'Perfect for it.' },
        { label: 'Mounted on DIN rail with 24 V inputs', bin: 0, why: 'Industrial.' },
        { label: 'A plant-watering gadget at home on a 9 V battery', bin: 1, why: 'Hobby.' },
      ],
      explain: 'If you want, you can try Arduino at home later: it fits the batteries-only rule.',
    },
    {
      type: 'recap',
      prompt: 'Recap',
      columns: ['', 'PLC', 'Arduino'],
      rows: [
        ['Use', 'Factories', 'Learning, prototypes'],
        ['Voltage', '24 V DC common, 120 V too', '5 V / 3.3 V'],
        ['Drives big loads', 'Through relays/contactors', 'Through relay modules'],
      ],
    },
  ],
  reference: {
    terms: [
      { term: 'Arduino', meaning: 'A small, low-voltage programmable board for learning and prototypes.' },
      { term: 'Relay module', meaning: 'A board with a relay that a small pin can switch.' },
      { term: 'Microcontroller', meaning: 'A tiny computer on one chip that runs one program.' },
    ],
  },
  cards: [
    { id: 'microcontrollers.volts', type: 'pick', prompt: 'An Arduino works at about…', options: ['5 V DC', '120 V AC', '240 V', '480 V'], correct: 0 },
    { id: 'microcontrollers.motor', type: 'pick', prompt: 'To run a motor from an Arduino, use…', options: ['A relay module or driver', 'The pin directly', 'A bigger pin', 'A fuse'], correct: 0 },
    { id: 'microcontrollers.factory', type: 'pick', prompt: 'For a factory line, use a…', options: ['PLC', 'Arduino', 'Phone', 'Doorbell'], correct: 0 },
    { id: 'microcontrollers.pin', type: 'pick', prompt: 'An Arduino pin gives about…', options: ['20 milliamps', '20 amps', '2 amps', '200 amps'], correct: 0 },
  ],
};
