// A person touching a power source with one hand and the ground with the other: the body
// becomes the loop. Ohm's law gives the current through the body; a scale shows what it does.
//
// Options: source ('120' | '240'), skin ('dry' | 'sweaty' | 'wet'), unlock: ['source', 'skin'].
// State: source, skin, volts, ohms, mA, band (an id from BANDS).
// Numbers: OSHA's textbook values (dry skin ~100,000 Ω, wet ~1,000 Ω; 'sweaty' is in between).
// Real bodies vary a lot, and the screens say so.

export const SOURCES = { 120: { name: '120 V outlet', volts: 120 }, 240: { name: '240 V dryer', volts: 240 } };
export const SKINS = {
  dry: { name: 'Dry skin', ohms: 100000 },
  sweaty: { name: 'Sweaty skin', ohms: 10000 },
  wet: { name: 'Wet skin', ohms: 1000 },
};
// Rough bands (OSHA). `below` is in milliamps.
export const BANDS = [
  { id: 'none', below: 1, name: 'Can’t feel it' },
  { id: 'tingle', below: 5, name: 'Tingle' },
  { id: 'painful', below: 10, name: 'Painful shock' },
  { id: 'cant-let-go', below: 50, name: 'Muscles lock: can’t let go' },
  { id: 'deadly', below: Infinity, name: 'Can stop breathing and the heart' },
];

export const milliamps = (volts, ohms) => (volts * 1000) / ohms;
export const bandFor = (mA) => BANDS.find((b) => mA < b.below);

const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

export function mount(host, initial, onChange = () => {}) {
  const unlock = new Set(initial.unlock || []);
  const state = { source: String(initial.source ?? '120'), skin: initial.skin ?? 'dry' };
  const get = () => {
    const volts = SOURCES[state.source].volts;
    const ohms = SKINS[state.skin].ohms;
    const mA = milliamps(volts, ohms);
    return { ...state, volts, ohms, mA, band: bandFor(mA).id };
  };

  const wrap = document.createElement('div');
  wrap.className = 'visual shock';
  host.appendChild(wrap);
  const svg = el('svg', { viewBox: '0 0 640 230', role: 'img' }, wrap);

  // Outlet / source on the left, person in the middle, ground under the feet.
  el('rect', { x: 30, y: 40, width: 80, height: 110, rx: 10, class: 'shock-source' }, svg);
  const srcLabel = el('text', { x: 70, y: 175, 'text-anchor': 'middle', class: 'svg-label' }, svg);
  el('rect', { x: 52, y: 70, width: 8, height: 22, rx: 3, class: 'shock-slot' }, svg);
  el('rect', { x: 80, y: 70, width: 8, height: 22, rx: 3, class: 'shock-slot' }, svg);
  el('line', { x1: 0, y1: 212, x2: 640, y2: 212, class: 'shock-ground' }, svg);
  el('text', { x: 300, y: 228, 'text-anchor': 'middle', class: 'svg-label' }, svg).textContent = 'ground';
  // Person (stick figure): head, body, arm reaching to the source, legs to ground
  const body = el('g', { class: 'shock-person' }, svg);
  el('circle', { cx: 220, cy: 50, r: 18 }, body);
  el('path', { d: 'M 220 68 V 140 M 220 85 L 110 92 M 220 85 L 260 120 M 220 140 L 195 210 M 220 140 L 245 210' }, body);
  // Current path: source → arm → body → legs → ground (dashes flow when there is current)
  const path = el('path', { d: 'M 110 92 L 220 85 L 220 140 L 245 210', class: 'shock-path' }, svg);

  // Scale on the right (log scale 0.1 → 1000 mA)
  const sx = 320; const sw = 300; const sy = 60;
  const xOf = (mA) => sx + (sw * (Math.log10(Math.max(0.1, Math.min(1000, mA))) + 1)) / 4;
  let left = sx;
  BANDS.forEach((b, i) => {
    const right = xOf(Math.min(b.below, 1000));
    el('rect', { x: left, y: sy, width: right - left, height: 26, class: `shock-band b${i}` }, svg);
    left = right;
  });
  [1, 5, 10, 50].forEach((m) => {
    el('text', { x: xOf(m), y: sy + 44, 'text-anchor': 'middle', class: 'svg-label small' }, svg).textContent = `${m}`;
  });
  el('text', { x: sx + sw, y: sy + 44, 'text-anchor': 'end', class: 'svg-label small' }, svg).textContent = 'mA';
  const marker = el('path', { class: 'shock-marker' }, svg);
  const mAText = el('text', { x: sx, y: 40, class: 'shock-number' }, svg);
  const bandText = el('text', { x: sx, y: sy + 78, class: 'shock-band-name' }, svg);
  const ohmText = el('text', { x: sx, y: sy + 110, class: 'svg-label' }, svg);

  const controls = document.createElement('div');
  controls.className = 'controls';
  wrap.appendChild(controls);
  const chipsRow = (label, options, key) => {
    const r = document.createElement('div'); r.className = 'm-row';
    r.innerHTML = `<span class="m-row-label">${label}</span><span class="chips"></span>`;
    controls.appendChild(r);
    return Object.entries(options).map(([id, o]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = o.name;
      b.addEventListener('click', () => { if (locked) return; state[key] = id; draw(); onChange(get()); });
      r.querySelector('.chips').appendChild(b);
      return { id, key, b };
    });
  };
  const chips = [
    ...(unlock.has('source') ? chipsRow('Source', SOURCES, 'source') : []),
    ...(unlock.has('skin') ? chipsRow('Skin', SKINS, 'skin') : []),
  ];
  let locked = false;

  function draw() {
    const s = get();
    srcLabel.textContent = SOURCES[state.source].name;
    const x = xOf(s.mA);
    marker.setAttribute('d', `M ${x - 9} ${sy - 12} L ${x + 9} ${sy - 12} L ${x} ${sy} Z`);
    mAText.textContent = `${s.mA.toLocaleString('en-US')} mA through you`;
    bandText.textContent = bandFor(s.mA).name;
    ohmText.textContent = `${SKINS[state.skin].name}: about ${s.ohms.toLocaleString('en-US')} Ω`;
    path.style.animationDuration = `${Math.max(0.15, 3 / Math.log10(s.mA + 1.5))}s`;
    path.classList.toggle('strong', s.mA >= 10);
    chips.forEach(({ id, key, b }) => b.setAttribute('aria-pressed', String(state[key] === id)));
    svg.setAttribute('aria-label', `${SOURCES[state.source].name}, ${SKINS[state.skin].name}: ${s.mA} milliamps. ${bandFor(s.mA).name}.`);
  }

  draw();
  return {
    get,
    set: (next) => { Object.assign(state, next); draw(); },
    lock: () => { locked = true; chips.forEach(({ b }) => { b.disabled = true; }); },
    focus: () => chips[0]?.b.focus({ preventScroll: true }),
    destroy: () => {},
  };
}
