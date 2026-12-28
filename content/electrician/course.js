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
    {
      id: 'ch2',
      title: 'Safety + your meter',
      sections: [
        { id: 'shock', title: 'Why shock hurts', load: () => import('./ch2/shock.js') },
        { id: 'arc-flash', title: 'Arc flash and burns', load: () => import('./ch2/arc-flash.js') },
        { id: 'meter-parts', title: 'Meet your meter', load: () => import('./ch2/meter-parts.js') },
        { id: 'measure-volts', title: 'Measuring volts', load: () => import('./ch2/measure-volts.js') },
        { id: 'continuity', title: 'Continuity and resistance', load: () => import('./ch2/continuity.js') },
        { id: 'live-dead-live', title: 'Live-dead-live + lockout/tagout', load: () => import('./ch2/live-dead-live.js') },
        { id: 'home-lab', title: 'Safe home labs + shopping list', load: () => import('./ch2/home-lab.js') },
      ],
    },
    {
      id: 'ch3',
      title: 'Circuits',
      sections: [
        { id: 'circuit-basics', title: 'What a circuit is', load: () => import('./ch3/circuit-basics.js') },
        { id: 'open-closed', title: 'Open vs closed', load: () => import('./ch3/open-closed.js') },
        { id: 'series', title: 'Series circuits', load: () => import('./ch3/series.js') },
        { id: 'parallel', title: 'Parallel circuits', load: () => import('./ch3/parallel.js') },
        { id: 'short-overload', title: 'Short circuit vs overload', load: () => import('./ch3/short-overload.js') },
        { id: 'hot-neutral-ground', title: 'Hot, neutral, ground', load: () => import('./ch3/hot-neutral-ground.js') },
        { id: 'ground-faults', title: 'Ground faults', load: () => import('./ch3/ground-faults.js') },
      ],
    },
    {
      id: 'ch4',
      title: 'Switches, breakers, fuses, GFCI',
      sections: [
        { id: 'switch-types', title: 'Switch types', load: () => import('./ch4/switch-types.js') },
        { id: 'fuses', title: 'Fuses', load: () => import('./ch4/fuses.js') },
        { id: 'breakers', title: 'Why breakers trip', load: () => import('./ch4/breakers.js') },
        { id: 'breaker-sizing', title: 'Matching breaker to wire', load: () => import('./ch4/breaker-sizing.js') },
        { id: 'gfci', title: 'GFCI', load: () => import('./ch4/gfci.js') },
        { id: 'afci', title: 'AFCI', load: () => import('./ch4/afci.js') },
      ],
    },
    {
      id: 'ch5',
      title: 'Apprenticeship test prep',
      alongside: true, // runs in small doses next to later chapters; never locks Chapter 6 (owner, Dec 2026)
      sections: [
        { id: 'test-intro', title: 'What the test is like', load: () => import('./ch5/test-intro.js') },
        { id: 'fractions', title: 'Fractions and measuring', load: () => import('./ch5/fractions.js') },
        { id: 'percents', title: 'Percents', load: () => import('./ch5/percents.js') },
        { id: 'algebra', title: 'Solving for x', load: () => import('./ch5/algebra.js') },
        { id: 'patterns', title: 'Patterns and functions', load: () => import('./ch5/patterns.js') },
        { id: 'reading', title: 'Reading comprehension', load: () => import('./ch5/reading.js') },
      ],
    },
    {
      id: 'ch6',
      title: 'Wire, cords and plugs',
      sections: [
        { id: 'wire-types', title: 'Wire and cable types', load: () => import('./ch6/wire-types.js') },
        { id: 'wire-sizes', title: 'Wire sizes and ampacity', load: () => import('./ch6/wire-sizes.js') },
        { id: 'wire-colors', title: 'Wire colours and marking', load: () => import('./ch6/wire-colors.js') },
        { id: 'cords-plugs', title: 'Cords and plugs (NEMA)', load: () => import('./ch6/cords-plugs.js') },
        { id: 'low-voltage', title: 'Low voltage and data cables', load: () => import('./ch6/low-voltage.js') },
        { id: 'connections', title: 'Making connections', load: () => import('./ch6/connections.js') },
      ],
    },
    {
      id: 'ch7',
      title: 'Boxes, conduit and support',
      sections: [
        { id: 'box-types', title: 'Boxes: plastic vs steel', load: () => import('./ch7/box-types.js') },
        { id: 'box-fill', title: 'Box fill', load: () => import('./ch7/box-fill.js') },
        { id: 'conduit-types', title: 'Conduit: when and which', load: () => import('./ch7/conduit-types.js') },
        { id: 'bending', title: 'Bending conduit', load: () => import('./ch7/bending.js') },
        { id: 'support', title: 'Support and protection', load: () => import('./ch7/support.js') },
      ],
    },
    {
      id: 'ch8',
      title: 'How a house is wired',
      sections: [
        { id: 'service', title: 'Service: pole to panel', load: () => import('./ch8/service.js') },
        { id: 'panel', title: 'Inside the panel', load: () => import('./ch8/panel.js') },
        { id: 'branch-rules', title: 'Required circuits and outlets', load: () => import('./ch8/branch-rules.js') },
        { id: 'load-calc', title: 'Load calculation basics', load: () => import('./ch8/load-calc.js') },
        { id: 'grounding', title: 'Grounding and bonding', load: () => import('./ch8/grounding.js') },
      ],
    },
    {
      id: 'ch9',
      title: 'Changing voltage: transformers and power supplies',
      sections: [
        { id: 'transformer-basics', title: 'How a transformer works', load: () => import('./ch9/transformer-basics.js') },
        { id: 'turns-ratio', title: 'Turns ratio and amps', load: () => import('./ch9/turns-ratio.js') },
        { id: 'power-supplies', title: 'Power supplies: AC to DC', load: () => import('./ch9/power-supplies.js') },
      ],
    },
    {
      id: 'ch10',
      title: 'Commercial wiring',
      sections: [
        { id: 'three-phase', title: 'Three-phase power', load: () => import('./ch10/three-phase.js') },
        { id: 'commercial-methods', title: 'Commercial vs residential', load: () => import('./ch10/commercial-methods.js') },
        { id: 'voltage-drop', title: 'Voltage drop on long runs', load: () => import('./ch10/voltage-drop.js') },
      ],
    },
    {
      id: 'ch11',
      title: 'Motors, relays and controls',
      sections: [
        { id: 'motor-basics', title: 'How motors work', load: () => import('./ch11/motor-basics.js') },
        { id: 'relays', title: 'Relays and contactors', load: () => import('./ch11/relays.js') },
        { id: 'start-stop', title: 'Start-stop control', load: () => import('./ch11/start-stop.js') },
        { id: 'overloads', title: 'Motor overload protection', load: () => import('./ch11/overloads.js') },
      ],
    },
    {
      id: 'ch12',
      title: 'Enclosures and control panels',
      sections: [
        { id: 'nema-types', title: 'NEMA enclosure types', load: () => import('./ch12/nema-types.js') },
        { id: 'ip-ratings', title: 'IP ratings', load: () => import('./ch12/ip-ratings.js') },
        { id: 'control-panels', title: 'Inside a control panel', load: () => import('./ch12/control-panels.js') },
      ],
    },
    {
      id: 'ch13',
      title: 'Controllers: PLCs and Arduino (optional)',
      optional: true, // never locks Chapter 14; Start suggests it last
      sections: [
        { id: 'plc-basics', title: 'What a PLC does', load: () => import('./ch13/plc-basics.js') },
        { id: 'ladder-logic', title: 'Ladder logic', load: () => import('./ch13/ladder-logic.js') },
        { id: 'microcontrollers', title: 'Arduino and small electronics', load: () => import('./ch13/microcontrollers.js') },
      ],
    },
    {
      id: 'ch14',
      title: 'Finding things in the NEC',
      sections: [
        { id: 'which-edition', title: 'Which code book?', load: () => import('./ch14/which-edition.js') },
        { id: 'nec-layout', title: 'How the NEC is laid out', load: () => import('./ch14/nec-layout.js') },
        { id: 'reading-rules', title: 'Reading a code reference', load: () => import('./ch14/reading-rules.js') },
        { id: 'finding-fast', title: 'Finding rules fast', load: () => import('./ch14/finding-fast.js') },
      ],
    },
  ],
};

export function allSections() {
  return course.chapters.flatMap((ch) => ch.sections.map((s) => ({ ...s, chapter: ch })));
}

export function findSection(id) {
  return allSections().find((s) => s.id === id);
}
