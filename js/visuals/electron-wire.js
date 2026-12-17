// A copper wire seen up close: copper atoms in a row, with loose electrons between them.
// A battery and switch on the left, a bulb on the right.
// Switch on: every electron starts drifting at once (slowly!), and the bulb lights straight away.
// Like a pipe already full of marbles: push one in at one end and one pops out the other end at once.
//
// State: on (true/false). `unlock: ['switch']` shows a switch button.

const SVG = 'http://www.w3.org/2000/svg';
const ATOMS = 9;
const ELECTRONS = 18;
const DRIFT = 14; // px per second while on: slow on purpose

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

export function mount(host, initial, onChange = () => {}) {
  const state = { on: !!initial.on };

  const wrap = document.createElement('div');
  wrap.className = 'visual electron-wire';
  host.appendChild(wrap);
  const svg = el('svg', { viewBox: '0 0 600 220', role: 'img', 'aria-label': 'Electrons inside a copper wire, with a battery, a switch and a bulb' }, wrap);

  // Return wire: bulb → back along the bottom → battery +. A circuit is always a full loop.
  el('path', { d: 'M 540 134 V 200 H 45 V 150', class: 'circuit-wire thin' }, svg);
  el('text', { x: 300, y: 194, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = 'return wire';

  // Battery (left): electrons leave the − end (top) and come back to the + end (bottom).
  el('rect', { x: 20, y: 70, width: 50, height: 80, rx: 8, class: 'battery' }, svg);
  el('text', { x: 45, y: 97, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = '−';
  el('text', { x: 45, y: 140, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = '+';
  el('text', { x: 45, y: 60, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = 'battery';
  const sw = el('line', { x1: 70, y1: 110, x2: 110, y2: 110, class: 'switch-arm' }, svg);
  el('text', { x: 92, y: 165, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = 'switch';

  // Wire (middle)
  el('rect', { x: 110, y: 80, width: 380, height: 60, rx: 30, class: 'wire-body' }, svg);
  for (let i = 0; i < ATOMS; i++) {
    const x = 140 + i * 40;
    el('circle', { cx: x, cy: 110, r: 13, class: 'cu-atom' }, svg);
    el('text', { x, y: 115, class: 'cu-label', 'text-anchor': 'middle' }, svg).textContent = 'Cu';
  }
  const dots = Array.from({ length: ELECTRONS }, (_, i) => ({
    x: 120 + (i * 360) / ELECTRONS,
    y: i % 2 ? 94 : 126,
    node: el('circle', { r: 5, class: 'electron-dot' }, svg),
  }));
  el('text', { x: 300, y: 165, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = 'inside a copper wire (zoomed in)';

  // Bulb (right), joined to the wire
  el('path', { d: 'M 490 110 H 516', class: 'circuit-wire thin' }, svg);
  const glow = el('circle', { cx: 540, cy: 110, r: 46, class: 'bulb-glow', opacity: 0 }, svg);
  el('circle', { cx: 540, cy: 110, r: 24, class: 'bulb-glass' }, svg);
  el('text', { x: 540, y: 160, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = 'bulb';

  const controls = document.createElement('div');
  controls.className = 'controls';
  wrap.appendChild(controls);
  let button = null;
  if ((initial.unlock || []).includes('switch')) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'switch-btn';
    button.addEventListener('click', () => { state.on = !state.on; draw(); onChange(get()); });
    controls.appendChild(button);
  }

  function draw() {
    sw.setAttribute('y2', state.on ? 110 : 84); // the switch arm lifts up when off
    glow.setAttribute('opacity', state.on ? 1 : 0);
    if (button) button.textContent = state.on ? 'Switch: ON — tap to turn off' : 'Switch: OFF — tap to turn on';
  }

  let last = performance.now();
  let t = 0;
  let frame = requestAnimationFrame(function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    dots.forEach((d, i) => {
      if (state.on) d.x += DRIFT * dt;
      if (d.x > 480) d.x -= 360; // round the loop and back in
      // Electrons jiggle randomly all the time, even with the switch off.
      const jx = Math.sin(t * 7 + i * 1.7) * 3;
      const jy = Math.cos(t * 6 + i * 2.3) * 3;
      d.node.setAttribute('cx', d.x + jx);
      d.node.setAttribute('cy', d.y + jy);
    });
    frame = requestAnimationFrame(tick);
  });

  const get = () => ({ ...state });
  draw();
  return {
    get,
    set: (next) => { if ('on' in next) { state.on = next.on; draw(); } },
    focus: () => button?.focus(),
    destroy: () => cancelAnimationFrame(frame),
  };
}
