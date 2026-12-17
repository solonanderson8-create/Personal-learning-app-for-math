// The water-loop picture: a pump pushes water round a loop of pipe with one narrow part.
//   pump push      = voltage (volts)
//   narrow pipe    = resistance (ohms)
//   water flowing  = current (amps)
// Dots move at the same speed all the way round, because current is the same
// everywhere in a single loop (true for electricity too).

export const RANGES = {
  volts: { min: 0, max: 12, step: 1 },
  ohms: { min: 1, max: 6, step: 1 },
};

// Ohm's law and power. Kept here (and pure) so tests can check them.
export const ampsFor = (volts, ohms) => volts / ohms;
export const wattsFor = (volts, ohms) => volts * ampsFor(volts, ohms);
const BRIGHTEST = 72; // watts at which the bulb glows fully

const SVG = 'http://www.w3.org/2000/svg';
const LOOP = 'M 110 50 H 490 A 30 30 0 0 1 520 80 V 200 A 30 30 0 0 1 490 230 H 110 A 30 30 0 0 1 80 200 V 80 A 30 30 0 0 1 110 50 Z';
const DOTS = 28;
const SPEED = 22; // pixels per second, per amp

const fmt = (n) => { const r = Math.round(n * 10) / 10; return Number.isInteger(r) ? String(r) : r.toFixed(1); };

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

// Builds the picture inside `host`. Returns { set(state), get(), destroy() }.
// onChange(state) is called when the owner moves a slider.
export function mount(host, initial, onChange = () => {}) {
  const state = { volts: initial.volts, ohms: initial.ohms };
  const unlock = new Set(initial.unlock || []);
  // `hide: ['amps']` shows "?" instead of a number, so the owner must work it out first.
  const hidden = new Set(initial.hide || []);

  const wrap = document.createElement('div');
  wrap.className = 'visual flow-loop';
  host.appendChild(wrap);

  const svg = el('svg', { viewBox: '0 0 600 280', role: 'img', 'aria-label': 'A pump pushing water round a loop of pipe' }, wrap);
  el('path', { d: LOOP, class: 'pipe-wall' }, svg);
  el('path', { d: LOOP, class: 'pipe-water' }, svg);
  // The narrow part: two blocks that squeeze in from each side of the right-hand pipe.
  const squeezeL = el('rect', { x: 502, y: 100, width: 0, height: 80, class: 'pipe-squeeze' }, svg);
  const squeezeR = el('rect', { x: 538, y: 100, width: 0, height: 80, class: 'pipe-squeeze' }, svg);
  el('text', { x: 552, y: 145, class: 'svg-label', 'text-anchor': 'start' }, svg).textContent = 'narrow';

  const loopPath = el('path', { d: LOOP, fill: 'none', stroke: 'none' }, svg);
  const dots = Array.from({ length: DOTS }, () => el('circle', { r: 6, class: 'water-dot' }, svg));

  const pump = el('g', {}, svg);
  el('circle', { cx: 80, cy: 140, r: 42, class: 'pump-body' }, pump);
  const blades = el('g', {}, pump);
  for (let i = 0; i < 4; i++) {
    el('rect', { x: 77, y: 104, width: 6, height: 36, rx: 3, class: 'pump-blade', transform: `rotate(${i * 90} 80 140)` }, blades);
  }
  el('text', { x: 135, y: 146, class: 'svg-label', 'text-anchor': 'start' }, svg).textContent = '← pump';

  // `lamp: true` adds a light bulb that glows with the power (watts) going through the loop.
  let glow = null;
  if (initial.lamp) {
    // The bulb sits in the top pipe, so the water (current) has to go through it.
    glow = el('circle', { cx: 300, cy: 50, r: 62, class: 'bulb-glow', opacity: 0 }, svg);
    el('circle', { cx: 300, cy: 50, r: 28, class: 'bulb-glass' }, svg);
    el('path', { d: 'M 288 56 L 294 42 L 302 56 L 308 42', class: 'bulb-wire' }, svg);
    el('text', { x: 300, y: 104, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = 'bulb';
  }

  const readouts = document.createElement('div');
  readouts.className = 'readouts';
  wrap.appendChild(readouts);

  const controls = document.createElement('div');
  controls.className = 'controls';
  wrap.appendChild(controls);

  const rows = {
    volts: readout('Push', 'voltage'),
    ohms: readout('Narrow pipe', 'resistance'),
    amps: readout('Flow', 'current'),
    ...(initial.lamp ? { watts: readout('Power', 'watts') } : {}),
  };
  function readout(label, word) {
    const row = document.createElement('div');
    row.className = 'readout';
    row.innerHTML = `<span class="r-label">${label} <small>(${word})</small></span><strong class="r-value"></strong>`;
    readouts.appendChild(row);
    return row.querySelector('.r-value');
  }

  const sliders = {};
  for (const key of ['volts', 'ohms']) {
    if (!unlock.has(key)) continue;
    const label = document.createElement('label');
    label.className = 'slider';
    label.textContent = key === 'volts' ? 'Push' : 'Narrow pipe';
    const input = document.createElement('input');
    Object.assign(input, { type: 'range', ...RANGES[key], value: state[key] });
    input.addEventListener('input', () => {
      state[key] = Number(input.value);
      draw();
      onChange(get());
    });
    label.appendChild(input);
    controls.appendChild(label);
    sliders[key] = input;
  }

  const get = () => ({ ...state, amps: ampsFor(state.volts, state.ohms), watts: wattsFor(state.volts, state.ohms) });

  function draw() {
    const { volts, ohms, amps } = get();
    rows.volts.textContent = hidden.has('volts') ? '?' : `${fmt(volts)} V`;
    rows.ohms.textContent = hidden.has('ohms') ? '?' : `${fmt(ohms)} Ω`;
    rows.amps.textContent = hidden.has('amps') ? '?' : `${fmt(amps)} A`;
    const { watts } = get();
    if (rows.watts) rows.watts.textContent = hidden.has('watts') ? '?' : `${fmt(watts)} W`;
    if (glow) glow.setAttribute('opacity', String(Math.min(1, watts / BRIGHTEST)));
    // More ohms = narrower opening. The water channel is 36px wide (502..538).
    const opening = 36 / ohms; // 1 ohm: fully open; 6 ohms: 6px
    const squeeze = (36 - opening) / 2;
    squeezeL.setAttribute('width', squeeze);
    squeezeR.setAttribute('x', 538 - squeeze);
    squeezeR.setAttribute('width', squeeze);
  }

  // Animation: dots slide along the loop at a speed set by the current.
  const length = loopPath.getTotalLength();
  let offset = 0;
  let angle = 0;
  let last = performance.now();
  let frame = requestAnimationFrame(function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const amps = ampsFor(state.volts, state.ohms);
    offset = (offset + amps * SPEED * dt) % length;
    angle = (angle + amps * SPEED * 2.2 * dt) % 360;
    dots.forEach((dot, i) => {
      const p = loopPath.getPointAtLength((offset + (i * length) / DOTS) % length);
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
    });
    blades.setAttribute('transform', `rotate(${angle} 80 140)`);
    frame = requestAnimationFrame(tick);
  });

  // Smoothly move to a new state (used after a right answer).
  function set(next) {
    const from = { ...state };
    const start = performance.now();
    const ease = (t) => 1 - (1 - t) ** 3;
    requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / 900);
      for (const key of ['volts', 'ohms']) {
        if (next[key] === undefined) continue;
        const v = from[key] + (next[key] - from[key]) * ease(t);
        state[key] = t < 1 ? v : next[key];
        if (sliders[key]) sliders[key].value = state[key];
      }
      draw();
      if (t < 1) requestAnimationFrame(step);
    });
  }

  draw();
  return {
    set,
    get,
    focus: () => Object.values(sliders)[0]?.focus(),
    reveal: () => { hidden.clear(); draw(); },
    destroy: () => cancelAnimationFrame(frame),
  };
}
