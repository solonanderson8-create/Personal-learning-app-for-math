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
        { id: 'vcr', title: 'Voltage, current, resistance', load: () => import('./ch1/voltage-current-resistance.js') },
        { id: 'atoms', title: 'Atoms and electrons' },
        { id: 'conductors', title: 'Conductors and insulators' },
        { id: 'watts', title: 'Power: watts' },
        { id: 'ohms-law', title: "Ohm's law" },
      ],
    },
    { id: 'ch2', title: 'Safety + your meter', sections: [] },
    { id: 'ch3', title: 'Circuits', sections: [] },
    { id: 'ch4', title: 'Switches, breakers, fuses', sections: [] },
    { id: 'ch5', title: 'Wire and parts', sections: [] },
    { id: 'ch6', title: 'How a house is wired', sections: [] },
    { id: 'ch7', title: 'Finding things in the NEC', sections: [] },
    { id: 'ch8', title: 'Apprenticeship test prep', sections: [] },
  ],
};

export function allSections() {
  return course.chapters.flatMap((ch) => ch.sections.map((s) => ({ ...s, chapter: ch })));
}

export function findSection(id) {
  return allSections().find((s) => s.id === id);
}
