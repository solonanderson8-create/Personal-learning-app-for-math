// Circuit sandbox: a 9 V battery, a switch, and 1–4 bulbs in series or parallel.
// Break a bulb, add a short, add a breaker or a GFCI, and see what lights, what flows and what trips.
// Battery-only numbers (like the home labs). Each bulb is 18 Ω, so one bulb alone takes 0.5 A.
//
// Props (all optional): layout 'series'|'parallel', n (bulbs, 1–4), closed, broken (bulb number 1–n or 0),
//   short, leak (a person touching the hot side), breaker (trip amps, e.g. 1.5), gfci (true),
//   unlock: any of 'switch', 'layout', 'add', 'break', 'short', 'leak'.
// get() → { layout, n, closed, broken, short, leak, amps, lit, allLit, dim, tripped, gfciTripped }.
// `tripped` / `gfciTripped` are worked out from the state (the lesson says "reset it after fixing").

export const VOLTS = 9;
export const BULB_OHMS = 18;
export const SHORT_AMPS = 40; // a dead short on a small battery: "a lot", shown as 40+ A
export const MAX_BULBS = 4;

// Pure: what happens for a given state. Used by the picture and by the tests.
export function solve(s) {
  const n = Math.max(1, Math.min(MAX_BULBS, s.n ?? 2));
  const layout = s.layout === 'parallel' ? 'parallel' : 'series';
  const broken = s.broken && s.broken <= n ? s.broken : 0;
  const base = { layout, n, closed: !!s.closed, broken, short: !!s.short, leak: !!s.leak };
  let amps = 0;
  let litList = [];
  if (base.closed) {
    if (base.short) amps = SHORT_AMPS;
    else if (layout === 'series') {
      if (!broken) { amps = VOLTS / (BULB_OHMS * n); litList = Array.from({ length: n }, (_, i) => i + 1); }
    } else {
      litList = Array.from({ length: n }, (_, i) => i + 1).filter((b) => b !== broken);
      amps = litList.length * (VOLTS / BULB_OHMS);
    }
  }
  const tripped = !!(s.breaker && amps > s.breaker);
  const gfciTripped = !!(s.gfci && base.closed && base.leak);
  if (tripped || gfciTripped) { amps = 0; litList = []; }
  amps = Math.round(amps * 100) / 100;
  const dim = layout === 'series' && litList.length > 1; // series bulbs share the push, so each is dimmer
  return { ...base, amps, lit: litList.length, litList, allLit: litList.length === n, dim, tripped, gfciTripped };
}

const SVG = 'http://www.w3.org/2000/svg';
function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

export function mount(host, initial, onChange = () => {}) {
  const state = {
    layout: initial.layout || 'series', n: initial.n ?? 2, closed: !!initial.closed, broken: initial.broken || 0,
    short: !!initial.short, leak: !!initial.leak, breaker: initial.breaker || 0, gfci: !!initial.gfci,
  };
  const unlock = new Set(initial.unlock || []);
  let locked = false;

  const wrap = document.createElement('div');
  wrap.className = 'visual circuit';
  host.appendChild(wrap);
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img' }, wrap);
  const status = document.createElement('p');
  status.className = 'circuit-status';
  status.setAttribute('aria-live', 'polite');
  wrap.appendChild(status);
  const controls = document.createElement('div');
  controls.className = 'controls chips';
  wrap.appendChild(controls);

  const chip = (label, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = label;
    b.addEventListener('click', () => { if (locked) return; fn(); draw(); onChange(get()); });
    controls.appendChild(b);
    return b;
  };
  const chips = {};
  if (unlock.has('switch')) chips.sw = chip('Switch', () => { state.closed = !state.closed; });
  if (unlock.has('layout')) chips.layout = chip('Series / parallel', () => { state.layout = state.layout === 'series' ? 'parallel' : 'series'; });
  if (unlock.has('add')) {
    chips.minus = chip('− bulb', () => { state.n = Math.max(1, state.n - 1); if (state.broken > state.n) state.broken = 0; });
    chips.plus = chip('+ bulb', () => { state.n = Math.min(MAX_BULBS, state.n + 1); });
  }
  if (unlock.has('break')) chips.brk = chip('Break a bulb', () => { state.broken = state.broken >= state.n ? 0 : state.broken + 1; });
  if (unlock.has('short')) chips.short = chip('Short wire', () => { state.short = !state.short; });
  if (unlock.has('leak')) chips.leak = chip('Hand on hot wire', () => { state.leak = !state.leak; });

  const get = () => { const r = solve(state); delete r.litList; return r; };

  function bulbAt(x, y, i, r) {
    const on = r.litList.includes(i);
    el('circle', { cx: x, cy: y, r: 30, class: 'bulb-glow', opacity: on ? (r.dim ? 0.45 : 1) : 0 }, svg);
    el('circle', { cx: x, cy: y, r: 18, class: `bulb-glass${on ? ' lit' : ''}` }, svg);
    if (state.broken === i) el('path', { d: `M ${x - 12} ${y - 12} L ${x + 12} ${y + 12} M ${x + 12} ${y - 12} L ${x - 12} ${y + 12}`, class: 'circuit-break' }, svg);
    el('text', { x, y: y + 44, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = state.broken === i ? `${i} broken` : String(i);
  }

  function draw() {
    const r = solve(state);
    svg.textContent = '';
    // battery (left), switch (top left), bulbs (right part)
    el('rect', { x: 30, y: 110, width: 60, height: 90, rx: 8, class: 'battery' }, svg);
    el('text', { x: 60, y: 160, class: 'svg-label', 'text-anchor': 'middle' }, svg).textContent = '9 V';
    el('path', { d: 'M 60 110 V 40 H 130', class: 'circuit-wire' }, svg);
    // switch: a gap from 130 to 180, a lever
    el('circle', { cx: 130, cy: 40, r: 5, class: 'circuit-node' }, svg);
    el('circle', { cx: 180, cy: 40, r: 5, class: 'circuit-node' }, svg);
    el('path', { d: state.closed ? 'M 130 40 L 180 40' : 'M 130 40 L 172 14', class: 'circuit-wire switch-lever' }, svg);
    el('text', { x: 155, y: 70, class: 'svg-label small', 'text-anchor': 'middle' }, svg).textContent = state.closed ? 'switch on' : 'switch off';
    let x0 = 180;
    if (state.breaker || state.gfci) {
      el('path', { d: 'M 180 40 H 220', class: 'circuit-wire' }, svg);
      const off = r.tripped || r.gfciTripped;
      el('rect', { x: 220, y: 24, width: 56, height: 32, rx: 6, class: `breaker${off ? ' tripped' : ''}` }, svg);
      el('text', { x: 248, y: 45, class: 'svg-label small', 'text-anchor': 'middle' }, svg).textContent = state.gfci ? 'GFCI' : `${state.breaker} A`;
      x0 = 276;
    }
    const n = r.n;
    if (r.layout === 'series') {
      el('path', { d: `M ${x0} 40 H 600 V 260 H 60 V 200`, class: 'circuit-wire' }, svg);
      for (let i = 0; i < n; i++) bulbAt(x0 + ((600 - x0) * (i + 1)) / (n + 1), 40, i + 1, r);
    } else {
      const span = (600 - x0 - 40) / n;
      const last = x0 + 40 + span * (n - 1) + span / 2;
      el('path', { d: `M ${x0} 40 H ${last} M 60 200 V 260 H ${last}`, class: 'circuit-wire' }, svg);
      for (let i = 0; i < n; i++) {
        const x = x0 + 40 + span * i + span / 2;
        el('path', { d: `M ${x} 40 V 260`, class: 'circuit-wire thin' }, svg);
        bulbAt(x, 150, i + 1, r);
      }
    }
    if (state.short) el('path', { d: 'M 110 40 C 110 90, 110 90, 110 255', class: 'circuit-short' }, svg);
    if (state.leak) {
      // a stick person between the battery and the switch, one hand on the hot (top) wire
      el('circle', { cx: 118, cy: 100, r: 10, class: 'person' }, svg);
      el('path', { d: 'M 118 110 V 150 M 118 120 L 100 42 M 118 150 L 106 185 M 118 150 L 130 185 M 96 192 H 140', class: 'person-line' }, svg);
      el('text', { x: 118, y: 212, class: 'svg-label small', 'text-anchor': 'middle' }, svg).textContent = 'to ground';
    }
    // words, never colour alone
    const bits = [];
    if (!r.closed) bits.push('Switch off: open circuit, no flow.');
    else if (r.gfciTripped) bits.push('GFCI tripped ✗: current was leaking through a person. Power cut.');
    else if (r.tripped) bits.push(`Breaker tripped ✗: too much current (over ${state.breaker} A). Fix the fault, then reset it.`);
    else if (r.short) bits.push(`SHORT ✗: current skips the bulbs. About ${SHORT_AMPS}+ A: wires get hot fast!`);
    else bits.push(`${r.lit} of ${r.n} bulbs lit${r.dim ? ' (dimmer: they share the push)' : ''}. Current: ${r.amps} A.`);
    if (r.closed && r.leak && !state.gfci) bits.push('⚠ A person is touching the hot side: current can flow through them to ground.');
    status.textContent = bits.join(' ');
    svg.setAttribute('aria-label', `${r.layout} circuit with ${r.n} bulbs. ${status.textContent}`);
    if (chips.sw) chips.sw.setAttribute('aria-pressed', String(state.closed));
    if (chips.layout) chips.layout.textContent = r.layout === 'series' ? 'Series → make parallel' : 'Parallel → make series';
    if (chips.brk) chips.brk.textContent = state.broken ? `Broken: bulb ${state.broken} (tap to move)` : 'Break a bulb';
    if (chips.short) chips.short.setAttribute('aria-pressed', String(state.short));
    if (chips.leak) chips.leak.setAttribute('aria-pressed', String(state.leak));
  }

  draw();
  return {
    get,
    set: (next) => { Object.assign(state, next); draw(); },
    focus: () => controls.querySelector('button')?.focus(),
    lock: () => { locked = true; controls.querySelectorAll('button').forEach((b) => { b.disabled = true; }); },
    destroy: () => {},
  };
}
