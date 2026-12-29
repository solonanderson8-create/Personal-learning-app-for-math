// A virtual copy of the owner's meter (Kaiweets HT118E): screen, four buttons, the dial and
// the four jacks, laid out like the real one so practice carries over.
//
// Options: dial, mode, red, black (jack ids or null), target, flipped, choices (target ids),
//          unlock: ['dial', 'func', 'leads', 'target', 'flip'].
// State (for goals): dial, mode, red, black, target, flipped, value (number | 'OL' | null),
//                    beep (true/false), warn (null | 'short' | 'live' | 'later').
// hint(target) says what to fix next when a goal isn't met yet.

const SVG = 'http://www.w3.org/2000/svg';

// Dial positions, in order from OFF (lower left) round the top to NCV (lower right).
export const DIAL = [
  { id: 'off', label: 'OFF', say: 'OFF', color: 'red' },
  { id: 'v', label: 'V', say: 'V (volts)', modes: ['dc', 'ac'], color: 'grey' },
  { id: 'mv', label: 'mV', say: 'mV (millivolts)', modes: ['dc', 'ac'], color: 'grey' },
  { id: 'hz', label: 'Hz%', say: 'Hz% (frequency)', color: 'orange' },
  { id: 'ohm', label: 'Ω', say: 'Ω (ohms, beep and diode)', modes: ['ohm', 'beep', 'diode'], color: 'orange' },
  { id: 'cap', label: '⊣⊢', say: 'capacitance', color: 'orange' },
  { id: 'temp', label: '°C/°F', say: 'temperature', color: 'orange' },
  { id: 'ua', label: 'µA', say: 'µA (microamps)', color: 'grey' },
  { id: 'ma', label: 'mA', say: 'mA (milliamps)', color: 'grey' },
  { id: 'a', label: 'A', say: 'A (amps)', color: 'grey' },
  { id: 'ncv', label: 'NCV', say: 'NCV (no-contact voltage)', color: 'red' },
];
const dialOf = (id) => DIAL.find((d) => d.id === id);

export const JACKS = {
  '10a': { label: '10A', long: '10A' },
  ma: { label: 'mA', long: 'mA' },
  v: { label: 'VΩ', long: 'VΩHz%Live' },
  com: { label: 'COM', long: 'COM' },
};

// Things the probes can touch. Batteries have volts; everything else has ohms (Infinity = no path).
// `look` picks the picture drawn beside the meter. Wires A, B and C share one look on purpose:
// the break in Wire B is hidden inside the insulation.
export const TARGETS = {
  none: { name: 'Nothing (air)', ohms: Infinity, look: 'air' },
  probes: { name: 'Each other', ohms: 0.1, look: 'together' },
  '9v': { name: '9 V battery', volts: 9.38, look: 'nine', label: '9 V' },
  aa: { name: 'AA battery', volts: 1.56, look: 'aa', label: 'AA 1.5 V' },
  oldaa: { name: 'Old AA battery', volts: 1.12, look: 'aa', label: 'Old AA' },
  wire: { name: 'Copper wire', ohms: 0.3, look: 'copper' },
  broken: { name: 'Broken wire', ohms: Infinity, look: 'broken' },
  'wire-a': { name: 'Wire A', ohms: 0.3, look: 'cable', label: 'A' },
  'wire-b': { name: 'Wire B', ohms: Infinity, look: 'cable', label: 'B' },
  'wire-c': { name: 'Wire C', ohms: 0.4, look: 'cable', label: 'C' },
  res: { name: '100 Ω resistor', ohms: 99.6, look: 'res', label: '100 Ω' },
};

// Which probe touches which side of the thing. The + end of a battery is always drawn on the left.
export function probeSides(s) {
  return s.flipped ? { left: 'black', right: 'red' } : { left: 'red', right: 'black' };
}

export const BEEP_BELOW = 50; // ohms; many meters beep below roughly 30–50 Ω
const LATER = ['hz', 'cap', 'temp', 'ua', 'ma', 'a', 'ncv'];
const MODE_TEXT = { dc: 'DC ⎓', ac: 'AC ~', ohm: 'Ω', beep: '•)))', diode: '▸|' };

export function defaultMode(dial) { return dialOf(dial)?.modes?.[0] ?? null; }

// What the screen shows. Pure, so it can be tested.
export function read(s) {
  const out = { value: null, text: '', unit: '', mode: '', beep: false, warn: null };
  if (s.dial === 'off') return out;
  const t = TARGETS[s.target] || TARGETS.none;
  const battery = 'volts' in t;
  out.mode = MODE_TEXT[s.mode] || dialOf(s.dial).label;

  // A red lead in an amps jack makes the meter a plain wire between the probes.
  if (battery && s.black === 'com' && (s.red === '10a' || s.red === 'ma')) {
    return { ...out, text: 'SHORT', warn: 'short' };
  }
  if (LATER.includes(s.dial)) return { ...out, text: '----', warn: 'later' };

  const straight = s.red === 'v' && s.black === 'com';
  const swapped = s.red === 'com' && s.black === 'v';
  const connected = straight || swapped;
  const sign = (s.flipped ? -1 : 1) * (swapped ? -1 : 1);

  if (s.dial === 'v' || s.dial === 'mv') {
    let volts = connected && battery && s.mode === 'dc' ? t.volts * sign : 0;
    if (s.dial === 'mv') {
      out.unit = 'mV';
      if (Math.abs(volts) >= 0.2) return { ...out, value: 'OL', text: 'OL' };
      return { ...out, value: 0, text: '0.00' };
    }
    volts = Math.round(volts * 1000) / 1000;
    return { ...out, unit: 'V', value: volts, text: volts.toFixed(3) };
  }

  // Ohms, beep and diode: the meter sends its own tiny current, so the thing must be dead.
  if (battery && connected) return { ...out, unit: 'Ω', text: 'Err', warn: 'live' };
  const ohms = connected ? t.ohms : Infinity;
  if (s.mode === 'diode') {
    return ohms < 1 ? { ...out, unit: 'V', value: 0, text: '0.000' } : { ...out, unit: 'V', value: 'OL', text: 'OL' };
  }
  if (ohms === Infinity) return { ...out, unit: 'Ω', value: 'OL', text: 'OL' };
  return { ...out, unit: 'Ω', value: ohms, text: ohms.toFixed(1), beep: s.mode === 'beep' && ohms < BEEP_BELOW };
}

// What to fix next, in the order a person would set up a meter.
export function hint(s, target) {
  const r = read(s);
  const wants = (k) => k in target && s[k] !== target[k];
  if (r.warn === 'short') return 'The red lead is in an **amps** hole (10A or mA). Touching a battery like that makes a **short circuit** through the meter: a real meter could blow its fuse. Move red to **VΩ**.';
  if (wants('dial') && s.dial === 'off') return 'The meter is off. Turn the dial first.';
  if (wants('black')) return 'The black lead goes in **COM**. Always.';
  if (wants('red')) {
    if (s.red === '10a' || s.red === 'ma') return 'The red lead is in an **amps** hole. For volts, ohms and beeps, red goes in **VΩ** (VΩHz%Live).';
    return 'Plug the red lead into **VΩ** (VΩHz%Live).';
  }
  if (wants('dial')) return `Turn the dial to **${dialOf(target.dial).say}**.`;
  if (wants('mode')) {
    return {
      dc: 'The screen says **AC**. A battery makes **DC**. Press **FUNC** to switch.',
      ac: 'Press **FUNC** to switch to AC.',
      beep: 'Press **FUNC** until the screen shows the beep sign **•)))**.',
      ohm: 'Press **FUNC** until the screen shows plain **Ω** (no beep sign).',
      diode: 'Press **FUNC** until the screen shows **▸|**.',
    }[target.mode];
  }
  if (wants('target')) return `Touch the probes to the **${TARGETS[target.target].name}**.`;
  if (wants('flipped') || (typeof target.value === 'number' && typeof r.value === 'number' && r.value === -target.value)) {
    return 'The minus sign means red is on the **−** end. Swap the probes.';
  }
  if ('beep' in target && r.beep !== target.beep) return target.beep ? 'No beep yet. Check the dial, FUNC and what the probes touch.' : 'It is still beeping.';
  return null;
}

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

const CX = 150; const CY = 250; const R1 = 70; const R2 = 108;
const angleOf = (i) => 200 - 22 * i; // degrees, maths style (anticlockwise from →)
const polar = (r, deg) => [CX + r * Math.cos((deg * Math.PI) / 180), CY - r * Math.sin((deg * Math.PI) / 180)];

function segment(i) {
  const a = angleOf(i);
  const [x1, y1] = polar(R2, a + 11); const [x2, y2] = polar(R2, a - 11);
  const [x3, y3] = polar(R1, a - 11); const [x4, y4] = polar(R1, a + 11);
  return `M ${x1} ${y1} A ${R2} ${R2} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${R1} ${R1} 0 0 0 ${x4} ${y4} Z`;
}

// The thing under the probes, drawn in a 400 × 160 box. Returns where the two probe tips land.
const LOOKS = {
  air: () => [[140, 80], [260, 80]],
  together: () => [[198, 50], [202, 50]],
  nine: (g, t) => {
    el('rect', { x: 150, y: 58, width: 100, height: 88, rx: 8, class: 't-body' }, g);
    el('rect', { x: 150, y: 58, width: 100, height: 22, rx: 6, class: 't-band' }, g);
    el('rect', { x: 166, y: 44, width: 18, height: 16, rx: 3, class: 't-metal' }, g);
    el('rect', { x: 212, y: 44, width: 26, height: 16, rx: 6, class: 't-metal' }, g);
    text(g, 175, 76, '+', 't-sign on-band'); text(g, 225, 76, '−', 't-sign on-band');
    text(g, 200, 124, t.label, 't-label big');
    return [[175, 46], [225, 46]];
  },
  aa: (g, t) => {
    el('rect', { x: 108, y: 70, width: 12, height: 20, rx: 3, class: 't-metal' }, g);
    el('rect', { x: 118, y: 52, width: 170, height: 56, rx: 8, class: 't-body' }, g);
    el('rect', { x: 118, y: 52, width: 30, height: 56, rx: 6, class: 't-band' }, g);
    el('rect', { x: 286, y: 60, width: 6, height: 40, rx: 2, class: 't-metal' }, g);
    text(g, 133, 88, '+', 't-sign on-band'); text(g, 270, 88, '−', 't-sign');
    text(g, 204, 87, t.label, 't-label');
    return [[108, 80], [292, 80]];
  },
  copper: (g) => {
    el('path', { d: 'M 110 80 C 150 50, 170 110, 200 80 S 250 50, 290 80', class: 't-copper' }, g);
    return [[110, 80], [290, 80]];
  },
  broken: (g) => {
    el('path', { d: 'M 110 80 C 140 60, 160 100, 186 84', class: 't-copper' }, g);
    el('path', { d: 'M 214 76 C 240 60, 260 100, 290 80', class: 't-copper' }, g);
    text(g, 200, 128, 'gap', 't-caption');
    return [[110, 80], [290, 80]];
  },
  cable: (g, t) => {
    el('path', { d: 'M 110 80 H 290', class: 't-copper' }, g);
    el('rect', { x: 130, y: 68, width: 140, height: 24, rx: 6, class: 't-jacket' }, g);
    text(g, 200, 87, t.label, 't-label');
    return [[110, 80], [290, 80]];
  },
  res: (g, t) => {
    el('path', { d: 'M 110 80 H 290', class: 't-lead' }, g);
    el('rect', { x: 150, y: 62, width: 100, height: 36, rx: 14, class: 't-res' }, g);
    [168, 186, 204, 228].forEach((x, i) => el('rect', { x, y: 62, width: 8, height: 36, class: `t-stripe s${i}` }, g));
    text(g, 200, 128, t.label, 't-caption');
    return [[110, 80], [290, 80]];
  },
};

function text(g, x, y, words, cls) {
  el('text', { x, y, 'text-anchor': 'middle', class: cls }, g).textContent = words;
}

// One probe: metal tip at (x, y), handle running out to its side, cable to the edge.
function drawProbe(g, lead, side, [x, y], plugged, look) {
  const dir = side === 'left' ? -1 : 1;
  const reach = look === 'together' ? 90 : 110;
  const hx = side === 'left' ? Math.max(48, x - reach) : Math.min(352, x + reach);
  const hy = look === 'together' ? 100 : 80;
  const edge = side === 'left' ? 4 : 396;
  const p = el('g', { class: `t-probe ${lead}` }, g);
  const end = plugged ? edge : edge - dir * 14;
  el('path', { d: `M ${hx} ${hy} C ${hx + dir * 30} ${hy}, ${end - dir * 20} ${hy + 30}, ${end} ${hy + 30}`, class: 'm-cable ' + lead }, p);
  if (!plugged) el('circle', { cx: end, cy: hy + 30, r: 7, class: `m-plug ${lead}` }, p);
  el('path', { d: `M ${hx} ${hy} L ${x} ${y}`, class: 't-tip' }, p);
  const len = Math.hypot(x - hx, y - hy);
  const k = 1 - Math.min(30, len * 0.45) / len;
  el('path', { d: `M ${hx} ${hy} L ${hx + (x - hx) * k} ${hy + (y - hy) * k}`, class: 't-handle' }, p);
  text(g, hx, hy - 20, lead === 'red' ? 'Red' : 'Black', 't-caption');
}

function drawTarget(svg, s) {
  svg.innerHTML = '';
  const t = TARGETS[s.target] || TARGETS.none;
  const g = el('g', { class: `t-thing ${t.look}` }, svg);
  const [left, right] = LOOKS[t.look](g, t);
  const sides = probeSides(s);
  drawProbe(svg, sides.left, 'left', left, !!s[sides.left], t.look);
  drawProbe(svg, sides.right, 'right', right, !!s[sides.right], t.look);
  if (t.look === 'air') text(g, 200, 140, 'In the air', 't-caption');
  if (t.look === 'together') text(g, 200, 140, 'Tips touching', 't-caption');
  const what = 'volts' in t
    ? `${t.name}. Red probe on ${s.flipped ? 'minus' : 'plus'}, black probe on ${s.flipped ? 'plus' : 'minus'}.`
    : `Probes on: ${t.name}.`;
  svg.setAttribute('aria-label', what);
}

let audio = null;
function beepSound() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(); const g = audio.createGain();
    o.frequency.value = 2700; g.gain.value = 0.05;
    o.connect(g); g.connect(audio.destination);
    o.start(); o.stop(audio.currentTime + 0.35);
  } catch { /* no sound: the screen still shows BEEP */ }
}

export function mount(host, initial, onChange = () => {}) {
  const unlock = new Set(initial.unlock || []);
  const state = {
    dial: initial.dial ?? 'off',
    mode: initial.mode ?? defaultMode(initial.dial ?? 'off'),
    red: initial.red === undefined ? 'v' : initial.red,
    black: initial.black === undefined ? 'com' : initial.black,
    target: initial.target ?? 'none',
    flipped: !!initial.flipped,
  };
  const choices = initial.choices || ['none', 'probes', '9v', 'aa', 'wire', 'broken', 'res'];
  let locked = false;

  const wrap = document.createElement('div');
  wrap.className = 'visual meter';
  host.appendChild(wrap);
  const svg = el('svg', { viewBox: '0 0 300 440', role: unlock.has('dial') || unlock.has('func') ? 'group' : 'img', 'aria-label': 'Your multimeter' }, wrap);

  el('rect', { x: 8, y: 4, width: 284, height: 428, rx: 34, class: 'm-body' }, svg);
  // Screen
  el('rect', { x: 42, y: 20, width: 216, height: 84, rx: 8, class: 'm-screen' }, svg);
  const modeText = el('text', { x: 52, y: 40, class: 'm-small' }, svg);
  const digits = el('text', { x: 236, y: 86, 'text-anchor': 'end', class: 'm-digits' }, svg);
  const unitText = el('text', { x: 250, y: 96, 'text-anchor': 'end', class: 'm-small' }, svg);
  const beepText = el('text', { x: 248, y: 40, 'text-anchor': 'end', class: 'm-small m-beep' }, svg);
  // Buttons: light, MAX/MIN, HOLD, FUNC (FUNC works when unlocked)
  [['☀', 24, 'red'], ['MAX/MIN', 88, ''], ['HOLD', 152, ''], ['FUNC', 216, 'red']].forEach(([t, x, c]) => {
    const g = el('g', { class: `m-btn ${c}` }, svg);
    el('rect', { x, y: 114, width: 58, height: 24, rx: 8 }, g);
    el('text', { x: x + 29, y: 131, 'text-anchor': 'middle' }, g).textContent = t;
    if (t === 'FUNC' && unlock.has('func')) {
      g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', 'FUNC button');
      g.classList.add('live');
      g.addEventListener('click', () => pressFunc());
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pressFunc(); } });
    }
  });
  // Dial ring
  const segs = DIAL.map((d, i) => {
    const g = el('g', { class: `m-seg ${d.color}` }, svg);
    el('path', { d: segment(i) }, g);
    const [lx, ly] = polar((R1 + R2) / 2, angleOf(i));
    el('text', { x: lx, y: ly + 5, 'text-anchor': 'middle', class: d.label.length > 3 ? 'tiny' : '' }, g).textContent = d.label;
    if (unlock.has('dial')) {
      g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', `Turn the dial to ${d.say}`);
      g.classList.add('live');
      g.addEventListener('click', () => turnTo(d.id));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turnTo(d.id); } });
    }
    return { id: d.id, g };
  });
  el('circle', { cx: CX, cy: CY, r: 62, class: 'm-knob' }, svg);
  const pointer = el('g', {}, svg);
  el('rect', { x: CX - 58, y: CY - 13, width: 116, height: 26, rx: 12, class: 'm-grip' }, pointer);
  el('circle', { cx: CX + 47, cy: CY, r: 6, class: 'm-mark' }, pointer);
  // Jacks: 10A over mA on the left, VΩ over COM on the right (as on the real meter)
  const jackPos = { '10a': [46, 355], ma: [46, 400], v: [254, 355], com: [254, 400] };
  for (const [id, [x, y]] of Object.entries(jackPos)) {
    el('circle', { cx: x, cy: y, r: 13, class: `m-jack ${id === 'com' ? 'com' : ''}` }, svg);
    const left = x < CX;
    el('text', { x: left ? x + 19 : x - 19, y: y + 5, 'text-anchor': left ? 'start' : 'end', class: 'm-jack-label' }, svg).textContent = JACKS[id].long;
  }
  const leadLayer = el('g', {}, svg);

  // Controls (HTML, so they work with keyboard, mouse and touch)
  const controls = document.createElement('div');
  controls.className = 'meter-controls';
  wrap.appendChild(controls);
  const row = (label) => {
    const r = document.createElement('div'); r.className = 'm-row';
    r.innerHTML = `<span class="m-row-label">${label}</span><span class="chips"></span>`;
    controls.appendChild(r);
    return r.querySelector('.chips');
  };
  const chip = (parent, text, onClick, aria) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = text;
    if (aria) b.setAttribute('aria-label', aria);
    b.addEventListener('click', onClick); parent.appendChild(b); return b;
  };
  const buttons = [];
  let dialLabel = null;
  if (unlock.has('dial')) {
    const r = row('Dial');
    buttons.push(chip(r, '◀', () => step(-1), 'Turn the dial back'));
    dialLabel = document.createElement('span'); dialLabel.className = 'm-dial-now'; r.appendChild(dialLabel);
    buttons.push(chip(r, '▶', () => step(1), 'Turn the dial forward'));
  }
  if (unlock.has('func')) buttons.push(chip(row('Button'), 'FUNC', () => pressFunc()));
  const leadChips = {};
  if (unlock.has('leads')) {
    for (const lead of ['red', 'black']) {
      const r = row(lead === 'red' ? 'Red lead' : 'Black lead');
      leadChips[lead] = Object.keys(JACKS).map((j) => ({ j, b: chip(r, JACKS[j].label, () => plug(lead, j), `${lead} lead into ${JACKS[j].long}`) }));
      buttons.push(...leadChips[lead].map((x) => x.b));
    }
  }
  const targetChips = unlock.has('target')
    ? (() => { const r = row('Probes on'); return choices.map((id) => ({ id, b: chip(r, TARGETS[id].name, () => touch(id)) })); })()
    : [];
  buttons.push(...targetChips.map((x) => x.b));
  let flipChip = null;
  if (unlock.has('flip')) { flipChip = chip(row('Probes'), 'Swap red and black', () => { if (!locked) { state.flipped = !state.flipped; changed(); } }); buttons.push(flipChip); }
  // The picture of what the probes touch (only on screens where the probes touch something).
  const bench = el('svg', { viewBox: '0 0 400 160', role: 'img', class: 'm-bench' }, controls);
  const note = document.createElement('p');
  note.className = 'm-note'; note.setAttribute('aria-live', 'polite');
  controls.appendChild(note);
  if (!unlock.has('target')) {
    const p = document.createElement('p'); p.className = 'm-note';
    p.textContent = `Probes on: ${TARGETS[state.target].name}${state.flipped ? ' (red on −)' : ''}`;
    controls.insertBefore(p, note);
  }

  function changed(sound = true) {
    const before = lastBeep;
    draw();
    if (sound && lastBeep && !before) beepSound();
    onChange(get());
  }
  function turnTo(id) { if (locked || state.dial === id) return; state.dial = id; state.mode = defaultMode(id); changed(); }
  function step(d) { const i = DIAL.findIndex((x) => x.id === state.dial); turnTo(DIAL[Math.max(0, Math.min(DIAL.length - 1, i + d))].id); }
  function pressFunc() {
    if (locked) return;
    const modes = dialOf(state.dial).modes;
    if (!modes) { note.textContent = 'FUNC does nothing on this setting.'; return; }
    state.mode = modes[(modes.indexOf(state.mode) + 1) % modes.length];
    changed();
  }
  function plug(lead, jack) {
    if (locked) return;
    const other = lead === 'red' ? 'black' : 'red';
    if (state[other] === jack) state[other] = null; // one plug per hole
    state[lead] = jack;
    changed();
  }
  function touch(id) { if (locked) return; state.target = id; changed(); }

  let lastBeep = false;
  const get = () => { const r = read(state); return { ...state, value: r.value, beep: r.beep, warn: r.warn }; };

  function draw() {
    const r = read(state);
    lastBeep = r.beep;
    digits.textContent = r.text;
    unitText.textContent = r.unit;
    modeText.textContent = r.mode;
    beepText.textContent = r.beep ? 'BEEP ♪' : '';
    digits.classList.toggle('warn', !!r.warn && r.warn !== 'later');
    pointer.setAttribute('transform', `rotate(${-angleOf(DIAL.findIndex((d) => d.id === state.dial))} ${CX} ${CY})`);
    segs.forEach(({ id, g }) => g.classList.toggle('on', id === state.dial));
    if (dialLabel) dialLabel.textContent = dialOf(state.dial).say;
    leadLayer.innerHTML = '';
    for (const lead of ['red', 'black']) {
      const j = state[lead];
      if (!j) continue;
      const [x, y] = jackPos[j];
      const out = x < CX ? 0 : 300;
      el('path', { d: `M ${x} ${y} C ${x} ${y + 30}, ${out} ${y}, ${out} ${y + 34}`, class: `m-cable ${lead}` }, leadLayer);
      el('circle', { cx: x, cy: y, r: 9, class: `m-plug ${lead}` }, leadLayer);
    }
    for (const lead of ['red', 'black']) (leadChips[lead] || []).forEach(({ j, b }) => b.setAttribute('aria-pressed', String(state[lead] === j)));
    targetChips.forEach(({ id, b }) => b.setAttribute('aria-pressed', String(id === state.target)));
    const showBench = unlock.has('target') || state.target !== 'none';
    bench.style.display = showBench ? '' : 'none';
    if (showBench) drawTarget(bench, state);
    flipChip?.setAttribute('aria-pressed', String(state.flipped));
    note.textContent = {
      short: '⚠ Short circuit through the meter! The red lead is in an amps hole.',
      live: '⚠ Ohms on a live battery: the reading means nothing.',
      later: 'This setting is for a later chapter.',
    }[r.warn] || '';
    svg.setAttribute('aria-label', `Your multimeter. Dial: ${dialOf(state.dial).say}. Screen: ${r.text || 'blank'} ${r.unit} ${r.mode}${r.beep ? ', beeping' : ''}.`);
  }

  draw();
  return {
    get,
    set: (next) => { Object.assign(state, next); draw(); },
    hint: (target) => hint(state, target),
    lock: () => { locked = true; buttons.forEach((b) => { b.disabled = true; }); },
    focus: () => buttons[0]?.focus({ preventScroll: true }),
    destroy: () => {},
  };
}
