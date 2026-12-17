// The electrician course: chapters and their sections, in teaching order.
// A section with `load` is ready to learn; one without it shows as "coming soon".
// Section ids are permanent: progress and (later) flashcards are saved under them.

export const course = {
  id: 'electrician',
  title: 'Becoming an Electrician',
  chapters: [
    {
      id: 'ch1',
      title: 'What electricity is',
      sections: [
        { id: 'atoms', title: 'Atoms and electrons', load: () => import('./ch1/atoms.js') },
        { id: 'conductors', title: 'Conductors and insulators', load: () => import('./ch1/conductors.js') },
        { id: 'vcr', title: 'Voltage, current, resistance', load: () => import('./ch1/voltage-current-resistance.js') },
        { id: 'watts', title: 'Power: watts', load: () => import('./ch1/watts.js') },
        { id: 'ohms-law', title: "Ohm's law", load: () => import('./ch1/ohms-law.js') },
      ],
    },
    { id: 'ch2', title: 'Safety + your meter', sections: [] },
    { id: 'ch3', title: 'Circuits', sections: [] },
    { id: 'ch4', title: 'Switches, breakers, fuses, GFCI', sections: [] },
    { id: 'ch5', title: 'Wire, cords and plugs', sections: [] },
    { id: 'ch6', title: 'Boxes, conduit and support', sections: [] },
    { id: 'ch7', title: 'How a house is wired', sections: [] },
    { id: 'ch8', title: 'Commercial wiring', sections: [] },
    { id: 'ch9', title: 'Changing voltage: transformers and power supplies', sections: [] },
    { id: 'ch10', title: 'Motors, relays and controls', sections: [] },
    { id: 'ch11', title: 'Enclosures and control panels', sections: [] },
    { id: 'ch12', title: 'Controllers: PLCs and Arduino (optional)', sections: [] },
    { id: 'ch13', title: 'Finding things in the NEC', sections: [] },
    { id: 'ch14', title: 'Apprenticeship test prep', sections: [] },
  ],
};

export function allSections() {
  return course.chapters.flatMap((ch) => ch.sections.map((s) => ({ ...s, chapter: ch })));
}

export function findSection(id) {
  return allSections().find((s) => s.id === id);
}
