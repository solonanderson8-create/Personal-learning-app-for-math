// Number problems for Ohm's law and power. Code picks the numbers and works out the answer
// and the steps, so answers are never typed in by hand.
//
// Each generator returns { prompt, answer, unit, steps } where unit is one of UNITS.
// `rand` can be swapped for a seeded one in tests.

export const UNITS = {
  A: { word: 'amps', accept: ['a', 'amp', 'amps', 'ampere', 'amperes'] },
  V: { word: 'volts', accept: ['v', 'volt', 'volts'] },
  Ω: { word: 'ohms', accept: ['ω', 'ohm', 'ohms', 'Ω'] },
  W: { word: 'watts', accept: ['w', 'watt', 'watts'] },
  mA: { word: 'milliamps', accept: ['ma', 'milliamp', 'milliamps'] },
};

const pick = (list, rand) => list[Math.floor(rand() * list.length)];
const between = (lo, hi, rand) => lo + Math.floor(rand() * (hi - lo + 1));
const num = (n) => n.toLocaleString('en-US');
const amp = (n) => (n === 1 ? '1 amp' : `${n} amps`); // "1 amp", never "1 amps"

export const generators = {
  // Current through a body: milliamps = volts ÷ ohms × 1,000 (OSHA skin numbers)
  'shock-ma': (rand = Math.random) => {
    const volts = pick([120, 240], rand);
    const [ohms, skin] = pick([[1000, 'wet skin'], [2000, 'damp skin'], [10000, 'sweaty skin'], [100000, 'dry skin']], rand);
    const amps = volts / ohms;
    const mA = (volts * 1000) / ohms;
    return {
      prompt: `${volts} volts push through a body with ${skin} (about ${num(ohms)} ohms). How many **milliamps** flow?`,
      answer: mA,
      unit: 'mA',
      steps: ['amps = volts ÷ ohms', `amps = ${volts} ÷ ${num(ohms)} = ${amps}`, 'milliamps = amps × 1,000 (1 amp = 1,000 milliamps)', `milliamps = ${num(mA)}`],
    };
  },

  // amps = volts ÷ ohms
  'ohm-amps': (rand = Math.random) => {
    const ohms = between(2, 12, rand);
    const amps = between(1, 10, rand);
    const volts = amps * ohms;
    const thing = pick(['a heater coil', 'a toy motor', 'a light bulb', 'a resistor'], rand);
    return {
      prompt: `${volts} volts push through ${thing} with ${ohms} ohms of resistance. How many **amps** flow?`,
      answer: amps,
      unit: 'A',
      steps: ['Ohm’s law: amps = volts ÷ ohms', `amps = ${volts} ÷ ${ohms}`, `amps = ${amps}`],
    };
  },

  // volts = amps × ohms
  'ohm-volts': (rand = Math.random) => {
    const ohms = between(2, 12, rand);
    const amps = between(1, 10, rand);
    const volts = amps * ohms;
    return {
      prompt: `${amp(amps)} ${amps === 1 ? 'flows' : 'flow'} through ${ohms} ohms of resistance. How many **volts** are pushing?`,
      answer: volts,
      unit: 'V',
      steps: ['Ohm’s law: volts = amps × ohms', `volts = ${amps} × ${ohms}`, `volts = ${volts}`],
    };
  },

  // ohms = volts ÷ amps
  'ohm-ohms': (rand = Math.random) => {
    const ohms = between(2, 12, rand);
    const amps = between(1, 10, rand);
    const volts = amps * ohms;
    return {
      prompt: `${volts} volts push ${amp(amps)} through a heater coil. How many **ohms** of resistance does it have?`,
      answer: ohms,
      unit: 'Ω',
      steps: ['Ohm’s law: ohms = volts ÷ amps', `ohms = ${volts} ÷ ${amps}`, `ohms = ${ohms}`],
    };
  },

  // watts = volts × amps, at a US outlet (120 V)
  'watts-from-amps': (rand = Math.random) => {
    const amps = between(1, 15, rand);
    const watts = 120 * amps;
    const thing = pick(['a space heater', 'a toaster', 'a vacuum cleaner', 'a window fan'], rand);
    return {
      prompt: `${thing[0].toUpperCase()}${thing.slice(1)} on a 120-volt outlet draws ${amp(amps)}. How many **watts** does it use?`,
      answer: watts,
      unit: 'W',
      steps: ['Power: watts = volts × amps', `watts = 120 × ${amps}`, `watts = ${num(watts)}`],
    };
  },

  // amps = watts ÷ volts, at a US outlet (120 V)
  'amps-from-watts': (rand = Math.random) => {
    const amps = between(2, 15, rand);
    const watts = 120 * amps;
    const thing = pick(['hair dryer', 'microwave', 'coffee maker', 'kettle'], rand);
    return {
      prompt: `A ${num(watts)}-watt ${thing} plugs into a 120-volt outlet. How many **amps** does it draw?`,
      answer: amps,
      unit: 'A',
      steps: ['Power: amps = watts ÷ volts', `amps = ${num(watts)} ÷ 120`, `amps = ${amps}`],
    };
  },
};

// Checks a typed answer like "6", "6 A", "6amps", "1,200 W".
// Returns { ok, reason } — reason is 'number' (wrong number), 'unit' (right number, wrong unit),
// or 'unreadable'. The unit may be left off; if typed, it must be the right one.
export function checkNumber(typed, answer, unit) {
  const text = String(typed).trim().toLowerCase().replace(/,/g, '');
  const m = text.match(/^(-?\d+(?:\.\d+)?)\s*([a-zω]*)\.?$/i);
  if (!m) return { ok: false, reason: 'unreadable' };
  const value = Number(m[1]);
  const typedUnit = m[2];
  if (Math.abs(value - answer) > 1e-9) return { ok: false, reason: 'number' };
  if (typedUnit) {
    const accepted = UNITS[unit].accept.map((u) => u.toLowerCase());
    if (!accepted.includes(typedUnit)) return { ok: false, reason: 'unit' };
  }
  return { ok: true };
}
