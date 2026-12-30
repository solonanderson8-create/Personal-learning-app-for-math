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
  ft: { word: 'feet', accept: ['ft', 'foot', 'feet'] },
  VA: { word: 'volt-amps', accept: ['va', 'volt-amps', 'voltamps', 'volt-amperes'] },
  pct: { word: 'percent', accept: ['%', 'percent', 'pct'] },
  n: { word: '', accept: [] },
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
// Chapter 3+ generators (series/parallel, breakers, test-prep math, transformers, 3-phase, motors).
const R = (rand, list) => pick(list, rand);
Object.assign(generators, {
  // series: total ohms = add them up
  'series-ohms': (rand = Math.random) => {
    const parts = Array.from({ length: between(2, 3, rand) }, () => between(2, 30, rand));
    const total = parts.reduce((a, b) => a + b, 0);
    return {
      prompt: `Resistors of ${parts.join(', ')} ohms are wired in **series**. What is the total resistance in **ohms**?`,
      answer: total, unit: 'Ω',
      steps: ['Series: one path, so the resistances add up', `total = ${parts.join(' + ')}`, `total = ${total}`],
    };
  },
  // series current: amps = volts ÷ (R1 + R2)
  'series-amps': (rand = Math.random) => {
    const amps = between(1, 4, rand); const r1 = between(1, 6, rand); const r2 = between(1, 6, rand);
    const volts = amps * (r1 + r2);
    return {
      prompt: `A ${volts}-volt battery feeds ${r1} Ω and ${r2} Ω in **series**. How many **amps** flow?`,
      answer: amps, unit: 'A',
      steps: ['Series: add the resistances first', `total = ${r1} + ${r2} = ${r1 + r2} Ω`, `amps = volts ÷ ohms = ${volts} ÷ ${r1 + r2}`, `amps = ${amps}`],
    };
  },
  // parallel, equal resistors: total = R ÷ count
  'parallel-equal': (rand = Math.random) => {
    const count = between(2, 5, rand); const each = count * between(2, 12, rand);
    return {
      prompt: `${count} equal resistors of ${each} ohms each are wired in **parallel**. What is the total resistance in **ohms**?`,
      answer: each / count, unit: 'Ω',
      steps: ['Parallel, all equal: total = one resistor ÷ how many', `total = ${each} ÷ ${count}`, `total = ${each / count}`],
    };
  },
  // parallel, two resistors: product over sum (numbers picked to come out whole)
  'parallel-two': (rand = Math.random) => {
    const [a, b] = R(rand, [[6, 3], [12, 6], [4, 12], [20, 5], [10, 15], [30, 6], [12, 4], [24, 8], [6, 12], [60, 20]]);
    const t = (a * b) / (a + b);
    return {
      prompt: `${a} Ω and ${b} Ω are wired in **parallel**. What is the total resistance in **ohms**?`,
      answer: t, unit: 'Ω',
      steps: ['Two in parallel: total = (A × B) ÷ (A + B)', `total = (${a} × ${b}) ÷ (${a} + ${b}) = ${a * b} ÷ ${a + b}`, `total = ${t}`],
    };
  },
  // parallel loads on one 120 V circuit: add the branch amps
  'branch-amps': (rand = Math.random) => {
    const loads = [['a lamp', 60], ['a TV', 120], ['a vacuum', 1200], ['a toaster', 840], ['a fan', 120], ['a laptop charger', 60], ['a space heater', 1440], ['a hair dryer', 1200]];
    const chosen = []; while (chosen.length < 2 + Math.floor(rand() * 2)) { const l = R(rand, loads); if (!chosen.includes(l)) chosen.push(l); }
    const total = chosen.reduce((a, [, w]) => a + w / 120, 0);
    return {
      prompt: `On one 120-volt circuit: ${chosen.map(([n, w]) => `${n} (${num(w)} W)`).join(', ')}. All on at once. How many **amps** in total?`,
      answer: Math.round(total * 10) / 10, unit: 'A',
      steps: ['Each load: amps = watts ÷ 120', ...chosen.map(([n, w]) => `${n}: ${num(w)} ÷ 120 = ${Math.round((w / 120) * 10) / 10}`), `Parallel branches add up: total = ${Math.round(total * 10) / 10}`],
    };
  },
  // continuous loads: no more than 80% of the breaker
  'breaker-80': (rand = Math.random) => {
    const br = R(rand, [15, 20, 30, 40, 50]);
    const ans = (br * 80) / 100;
    return {
      prompt: `A **continuous** load (on 3 hours or more) on a ${br}-amp breaker should stay at or under 80%. How many **amps** is that?`,
      answer: ans, unit: 'A',
      steps: ['80% = 0.8', `${br} × 0.8`, `= ${ans}`],
    };
  },
  // test prep: fraction of a length
  'fraction-of': (rand = Math.random) => {
    const [top, bottom] = R(rand, [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [3, 8], [5, 8]]);
    const whole = bottom * between(2, 12, rand);
    const ans = (whole * top) / bottom;
    return {
      prompt: `A roll holds ${whole} feet of wire. You use **${top}/${bottom}** of it. How many **feet** did you use?`,
      answer: ans, unit: 'ft',
      steps: [`${top}/${bottom} of ${whole} = ${whole} ÷ ${bottom} × ${top}`, `${whole} ÷ ${bottom} = ${whole / bottom}`, `${whole / bottom} × ${top} = ${ans}`],
    };
  },
  // test prep: percent of a number
  'percent-of': (rand = Math.random) => {
    const pct = R(rand, [10, 20, 25, 50, 75, 15, 5]);
    const base = 20 * between(1, 20, rand);
    const ans = (base * pct) / 100;
    return {
      prompt: `A box of ${base} wire nuts. **${pct}%** are used on one job. How many is that? (type just the number)`,
      answer: ans, unit: 'n',
      steps: [`${pct}% = ${pct} ÷ 100 = ${pct / 100}`, `${base} × ${pct / 100}`, `= ${ans}`],
    };
  },
  // test prep: solve for x (ax + b = c)
  'solve-x': (rand = Math.random) => {
    const x = between(1, 12, rand); const a = between(2, 9, rand); const b = between(1, 20, rand);
    const c = a * x + b;
    return {
      prompt: `Solve for x: **${a}x + ${b} = ${c}** (type just the number)`,
      answer: x, unit: 'n',
      steps: [`Take ${b} off both sides: ${a}x = ${c} − ${b} = ${c - b}`, `Divide both sides by ${a}: x = ${c - b} ÷ ${a}`, `x = ${x}`],
    };
  },
  // test prep: inches to feet
  'inches-feet': (rand = Math.random) => {
    const ft = between(2, 20, rand) + R(rand, [0, 0.5]);
    const inches = ft * 12;
    return {
      prompt: `A wire run is ${inches} inches long. How many **feet** is that?`,
      answer: ft, unit: 'ft',
      steps: ['12 inches = 1 foot, so divide by 12', `${inches} ÷ 12`, `= ${ft}`],
    };
  },
  // 2023 NEC example: general lighting load for a house, 3 VA per square foot.
  'lighting-va': (rand = Math.random) => {
    const sq = 100 * between(8, 40, rand);
    return {
      prompt: `2023 NEC example: a house is ${num(sq)} square feet. Use **3 volt-amps per square foot** for general lighting. How many **volt-amps**?`,
      answer: sq * 3, unit: 'VA',
      steps: ['load = square feet × 3', `${num(sq)} × 3`, `= ${num(sq * 3)}`],
    };
  },
  // transformer: volts follow the turns ratio
  'xfmr-volts': (rand = Math.random) => {
    const [vin, ratio] = R(rand, [[120, 10], [240, 10], [120, 5], [480, 4], [240, 2], [120, 20], [480, 2]]);
    return {
      prompt: `A transformer has a **${ratio}:1** turns ratio (step-down). ${vin} volts go in. How many **volts** come out?`,
      answer: vin / ratio, unit: 'V',
      steps: ['Volts out = volts in ÷ ratio', `${vin} ÷ ${ratio}`, `= ${vin / ratio}`],
    };
  },
  // transformer: power in = power out, so amps go the other way
  'xfmr-amps': (rand = Math.random) => {
    const [vin, vout] = R(rand, [[480, 240], [240, 120], [480, 120], [120, 24], [120, 12]]);
    const ampsIn = between(1, 5, rand); const ampsOut = ampsIn * (vin / vout);
    return {
      prompt: `An ideal transformer takes ${vin} V at ${amp(ampsIn)} and gives ${vout} V. How many **amps** come out? (power in = power out)`,
      answer: ampsOut, unit: 'A',
      steps: [`Power in = ${vin} × ${ampsIn} = ${num(vin * ampsIn)} W`, `Power out is the same: amps = ${num(vin * ampsIn)} ÷ ${vout}`, `= ${ampsOut}`],
    };
  },
  // 3-phase power: watts = volts × amps × 1.732
  'three-phase-watts': (rand = Math.random) => {
    const volts = R(rand, [208, 480]); const amps = between(5, 40, rand);
    const w = Math.round(volts * amps * 1.732);
    return {
      prompt: `A 3-phase heater: ${volts} V, ${amps} A. Watts = volts × amps × **1.732**. How many **watts**? (round to a whole number)`,
      answer: w, unit: 'W',
      steps: ['3-phase: watts = volts × amps × 1.732 (the square root of 3)', `${volts} × ${amps} × 1.732 = ${(volts * amps * 1.732).toFixed(2)}`, `rounded: ${num(w)}`],
    };
  },
  // motors: 1 horsepower = 746 watts
  'hp-watts': (rand = Math.random) => {
    const hp = R(rand, [0.5, 1, 2, 3, 5, 10, 0.25]);
    const w = hp * 746;
    return {
      prompt: `A ${hp} horsepower motor. 1 horsepower = **746 watts**. How many **watts** of output is that?`,
      answer: w, unit: 'W',
      steps: ['watts = horsepower × 746', `${hp} × 746`, `= ${num(w)}`],
    };
  },
  // test prep: a function's value, f(x) = ax + b
  'func-value': (rand = Math.random) => {
    const a = between(2, 9, rand); const b = between(1, 15, rand); const x = between(1, 10, rand);
    return {
      prompt: `If **f(x) = ${a}x + ${b}**, what is **f(${x})**? (type just the number)`,
      answer: a * x + b, unit: 'n',
      steps: [`Put ${x} in place of x: f(${x}) = ${a} × ${x} + ${b}`, `${a} × ${x} = ${a * x}`, `${a * x} + ${b} = ${a * x + b}`],
    };
  },
  // test prep: the next number in a pattern that adds the same amount each time
  'next-in-pattern': (rand = Math.random) => {
    const start = between(1, 20, rand); const step = between(2, 9, rand);
    const seq = Array.from({ length: 4 }, (_, i) => start + i * step);
    return {
      prompt: `What number comes next? **${seq.join(', ')}, …** (type just the number)`,
      answer: start + 4 * step, unit: 'n',
      steps: [`Each step adds ${step}: ${seq[1]} − ${seq[0]} = ${step}`, `${seq[3]} + ${step} = ${start + 4 * step}`],
    };
  },
  // box fill (NEC Table 314.16(B)): conductors × volume each, devices count 2, all grounds count 1
  'box-fill': (rand = Math.random) => {
    const [awg, vol] = R(rand, [[14, 2], [12, 2.25]]);
    const cables = between(1, 3, rand); const wires = R(rand, [2, 3]);
    const device = rand() < 0.7; const clamps = rand() < 0.4;
    const count = cables * wires + (device ? 2 : 0) + 1 + (clamps ? 1 : 0);
    const ans = count * vol;
    return {
      prompt: `A box holds ${cables} cable${cables > 1 ? 's' : ''} of ${awg}/${wires} with ground${device ? ', 1 switch' : ''}${clamps ? ', and internal cable clamps' : ''}. Each ${awg} AWG counts **${vol} cubic inches**. How many cubic inches does the box need? (type just the number)`,
      answer: ans, unit: 'n',
      steps: [`Insulated wires: ${cables} × ${wires} = ${cables * wires}`, ...(device ? ['A device (switch) counts as 2'] : []), 'All the grounds together count as 1', ...(clamps ? ['Internal clamps count as 1'] : []), `Total ${count} × ${vol} = ${ans}`],
    };
  },
  // conduit bending: stub-up mark = stub height − take-up
  'bend-stub': (rand = Math.random) => {
    const [size, take] = R(rand, [['1/2', 5], ['3/4', 6], ['1', 8]]);
    const stub = between(10, 30, rand);
    return {
      prompt: `You need a **${stub}-inch** stub-up in ${size}-inch EMT. Your bender’s take-up is **${take} inches**. Where do you put the mark, measured from the end? (inches, just the number)`,
      answer: stub - take, unit: 'n',
      steps: ['Mark = stub height − take-up', `${stub} − ${take}`, `= ${stub - take}`],
    };
  },
  // offsets: distance between bends = offset depth × multiplier
  'bend-offset': (rand = Math.random) => {
    const [deg, mult] = R(rand, [[30, 2], [45, 1.4], [22.5, 2.6], [10, 6]]);
    const depth = between(2, 10, rand);
    const ans = Math.round(depth * mult * 10) / 10;
    return {
      prompt: `An offset **${depth} inches** deep with two **${deg}°** bends. The multiplier for ${deg}° is **${mult}**. How far apart are the bend marks? (inches, just the number)`,
      answer: ans, unit: 'n',
      steps: ['Distance between bends = offset depth × multiplier', `${depth} × ${mult}`, `= ${ans}`],
    };
  },
});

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
