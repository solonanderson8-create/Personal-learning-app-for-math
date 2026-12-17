// A conductor tester: battery → bulb → two metal clips with a gap between them.
// Put something in the gap. If it lets electrons through (a conductor), the bulb lights.
// Battery-only, like the home labs: safe to copy with a real 9 V battery and bulb.
//
// State: material (an id from MATERIALS, or null), lit (true/false).

export const MATERIALS = {
  copper: { name: 'Copper wire', conducts: true },
  aluminum: { name: 'Aluminum foil', conducts: true },
  nail: { name: 'Steel nail', conducts: true },
  clip: { name: 'Paper clip', conducts: true },
  rubber: { name: 'Rubber band', conducts: false },
  straw: { name: 'Plastic straw', conducts: false },
  glass: { name: 'Glass', conducts: false },
  wood: { name: 'Dry wood', conducts: false },
};

const SVG = 'http://www.w3.org/2000/svg';

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

export function mount(host, initial, onChange = () => {}) {
  const state = { material: initial.material ?? null };
  const choices = initial.unlock?.includes('material') ? (initial.choices || Object.keys(MATERIALS)) : [];

  const wrap = document.createElement('div');
  wrap.className = 'visual tester';
  host.appendChild(wrap);
  const svg = el('svg', { viewBox: '0 0 600 220', role: 'img', 'aria-label': 'A battery, a bulb, and a gap between two clips' }, wrap);

  // Wires: battery (left) → top → bulb (top middle) → right → down → clip; other clip → bottom → battery.
  el('path', { d: 'M 70 60 V 30 H 560 V 120 H 380', class: 'circuit-wire' }, svg);
  el('path', { d: 'M 70 160 V 190 H 220 V 120', class: 'circuit-wire' }, svg);
  el('path', { d: 'M 220 120 H 250', class: 'circuit-wire' }, svg);
  el('rect', { x: 40, y: 60, width: 60, height: 100, rx: 8, class: 'battery' }, svg);
  el('text', { x: 70, y: 116, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = '9 V';

  const glow = el('circle', { cx: 330, cy: 30, r: 40, class: 'bulb-glow', opacity: 0 }, svg);
  const glass = el('circle', { cx: 330, cy: 30, r: 20, class: 'bulb-glass' }, svg);

  el('rect', { x: 240, y: 108, width: 20, height: 24, rx: 4, class: 'clip' }, svg);
  el('rect', { x: 360, y: 108, width: 20, height: 24, rx: 4, class: 'clip' }, svg);
  const sample = el('rect', { x: 260, y: 112, width: 100, height: 16, rx: 6, class: 'sample' }, svg);
  const sampleLabel = el('text', { x: 310, y: 160, class: 'svg-label', 'text-anchor': 'middle' }, svg);

  const controls = document.createElement('div');
  controls.className = 'controls chips';
  wrap.appendChild(controls);
  const buttons = choices.map((id) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = MATERIALS[id].name;
    b.addEventListener('click', () => { state.material = id; draw(); onChange(get()); });
    controls.appendChild(b);
    return { id, b };
  });

  const lit = () => !!(state.material && MATERIALS[state.material].conducts);
  const get = () => ({ ...state, lit: lit() });

  function draw() {
    const m = state.material && MATERIALS[state.material];
    sample.setAttribute('class', `sample ${m ? (m.conducts ? 'metal' : 'non-metal') : 'empty'}`);
    sampleLabel.textContent = m ? `${m.name} in the gap` : 'empty gap';
    glow.setAttribute('opacity', lit() ? 1 : 0);
    glass.classList.toggle('lit', lit());
    buttons.forEach(({ id, b }) => b.setAttribute('aria-pressed', String(id === state.material)));
  }

  draw();
  return {
    get,
    set: (next) => { if ('material' in next) { state.material = next.material; draw(); } },
    focus: () => buttons[0]?.b.focus(),
    destroy: () => {},
  };
}
