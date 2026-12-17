// A copper atom: a nucleus with 29 protons (+) and 29 electrons (−) in rings around it.
// Copper's last ring holds just ONE electron, far from the nucleus. That loose electron
// is easy to push along, which is why copper is a great conductor.
//
// State: picked = 'outer' | 'inner' | null (which electron was tapped, if `unlock: ['pick']`).

const SVG = 'http://www.w3.org/2000/svg';
const RINGS = [
  { r: 38, count: 2 },
  { r: 64, count: 8 },
  { r: 92, count: 18 },
  { r: 122, count: 1 }, // the loose one
];

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

export function mount(host, initial, onChange = () => {}) {
  const state = { picked: null };
  const canPick = (initial.unlock || []).includes('pick');

  const wrap = document.createElement('div');
  wrap.className = 'visual atom';
  host.appendChild(wrap);
  const svg = el('svg', { viewBox: '0 0 600 280', role: 'img', 'aria-label': 'A copper atom with electrons circling the nucleus' }, wrap);

  const cx = 300;
  const cy = 140;
  for (const ring of RINGS) el('circle', { cx, cy, r: ring.r, class: 'atom-ring' }, svg);
  el('circle', { cx, cy, r: 22, class: 'atom-nucleus' }, svg);
  el('text', { x: cx, y: cy + 6, class: 'atom-nucleus-label', 'text-anchor': 'middle' }, svg).textContent = '29+';

  const electrons = [];
  RINGS.forEach((ring, ringIndex) => {
    for (let i = 0; i < ring.count; i++) {
      const outer = ringIndex === RINGS.length - 1;
      const g = el('g', { class: `electron ${outer ? 'outer' : ''}` }, svg);
      const hit = el('circle', { r: 16, class: 'hit' }, g); // bigger invisible target for fingers
      const dot = el('circle', { r: outer ? 9 : 6, class: 'electron-dot' }, g);
      if (canPick) {
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', outer ? 'electron on the outside ring' : 'electron on an inner ring');
        const pick = () => {
          state.picked = outer ? 'outer' : 'inner';
          electrons.forEach((e) => e.g.classList.toggle('chosen', e.g === g));
          onChange(get());
        };
        g.addEventListener('click', pick);
        g.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(); } });
      }
      electrons.push({ g, hit, dot, ring, angle: (i / ring.count) * Math.PI * 2 + ringIndex, outer });
    }
  });

  const label = el('text', { x: 470, y: 40, class: 'svg-label', 'text-anchor': 'middle' }, svg);
  label.textContent = initial.labelOuter ? 'loose electron' : '';

  const legend = document.createElement('p');
  legend.className = 'visual-legend';
  legend.innerHTML = '<span class="key-dot nucleus"></span> nucleus: protons (+) &nbsp; <span class="key-dot electron"></span> electrons (−)';
  wrap.appendChild(legend);

  // Inner rings spin faster than outer ones; the loose electron drifts slowly.
  let freed = 0; // 0..1, how far the loose electron has floated away (after `set({ free: true })`)
  let freeing = false;
  let last = performance.now();
  let frame = requestAnimationFrame(function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (freeing) freed = Math.min(1, freed + dt * 0.6);
    for (const e of electrons) {
      e.angle += dt * (1.6 - e.ring.r / 100);
      let x = cx + Math.cos(e.angle) * e.ring.r;
      let y = cy + Math.sin(e.angle) * e.ring.r;
      if (e.outer && freed > 0) { x += freed * 160; y -= freed * 40; }
      for (const c of [e.hit, e.dot]) { c.setAttribute('cx', x); c.setAttribute('cy', y); }
    }
    frame = requestAnimationFrame(tick);
  });

  const get = () => ({ ...state });
  return {
    get,
    set: (next) => { if (next.free) freeing = true; if (next.labelOuter) label.textContent = 'loose electron'; },
    focus: () => svg.querySelector('.electron.outer')?.focus?.(),
    destroy: () => cancelAnimationFrame(frame),
  };
}
