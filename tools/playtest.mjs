// Plays every screen of the chapters named on the command line, on iPad, Quest and phone sizes.
// usage: python3 -m http.server 8772 (in the repo root), then: node tools/playtest.mjs ch3 [ch4 ...]
// SHOTS=1 saves screenshots to shots/. Only 'circuit' and 'meter' goal screens have a driver (other Ch1-2 visuals don't).
import pw from 'playwright'; // npm i -D playwright (or a global install)
import { course } from '../content/electrician/course.js';
import { solve } from '../js/visuals/circuit.js';
import { DIAL, JACKS, TARGETS, defaultMode } from '../js/visuals/meter.js';

// meter: plug the leads, turn the dial, press FUNC, pick what the probes touch.
async function driveMeter(p, v, target) {
  const m = p.locator('.visual.meter');
  for (const lead of ['black', 'red']) {
    if (target[lead]) await m.getByRole('button', { name: `${lead} lead into ${JACKS[target[lead]].long}`, exact: true }).click();
  }
  let dial = v.dial ?? 'off'; let mode = v.mode ?? defaultMode(dial);
  if (target.dial && target.dial !== dial) {
    const at = (id) => DIAL.findIndex((d) => d.id === id);
    const diff = at(target.dial) - at(dial);
    const btn = m.getByRole('button', { name: diff > 0 ? 'Turn the dial forward' : 'Turn the dial back' });
    for (let i = 0; i < Math.abs(diff); i++) await btn.click();
    dial = target.dial; mode = defaultMode(dial);
  }
  if (target.mode) {
    const modes = DIAL.find((d) => d.id === dial).modes;
    const n = (modes.indexOf(target.mode) - modes.indexOf(mode) + modes.length) % modes.length;
    for (let i = 0; i < n; i++) await m.locator('button.chip', { hasText: 'FUNC' }).click();
  }
  if (target.target) await m.locator('button.chip').filter({ hasText: new RegExp(`^${TARGETS[target.target].name.replace(/[()]/g, '\\$&')}$`) }).click();
}
const { chromium } = pw;
const SITE = 'http://localhost:8772/';
const OUT = new URL('../shots/', import.meta.url).pathname; // gitignored
import { mkdirSync } from 'node:fs'; mkdirSync(OUT, { recursive: true });
const chIds = process.argv.slice(2);
const sizes = [['ipad', { width: 820, height: 1180 }], ['quest', { width: 1280, height: 670 }], ['phone', { width: 390, height: 844 }]];
const SHOTS = process.env.SHOTS === '1';

// circuit: shortest chip sequence to a target
function circuitPlan(v, target) {
  const order = ['switch', 'layout', 'add-', 'add+', 'break', 'short', 'leak'].filter((k) => (k.startsWith('add') ? v.unlock.includes('add') : v.unlock.includes(k)));
  const start = { layout: v.layout || 'series', n: v.n ?? 2, closed: !!v.closed, broken: v.broken || 0, short: !!v.short, leak: !!v.leak, breaker: v.breaker || 0, gfci: !!v.gfci };
  const step = (s, k) => {
    const t = { ...s };
    if (k === 'switch') t.closed = !t.closed;
    if (k === 'layout') t.layout = t.layout === 'series' ? 'parallel' : 'series';
    if (k === 'add-') { t.n = Math.max(1, t.n - 1); if (t.broken > t.n) t.broken = 0; }
    if (k === 'add+') t.n = Math.min(4, t.n + 1);
    if (k === 'break') t.broken = t.broken >= t.n ? 0 : t.broken + 1;
    if (k === 'short') t.short = !t.short;
    if (k === 'leak') t.leak = !t.leak;
    return t;
  };
  const hit = (s) => { const r = solve(s); return Object.entries(target).every(([k, x]) => (typeof x === 'number' ? Math.abs(r[k] - x) < 1e-9 : r[k] === x)); };
  const q = [[start, []]]; const seen = new Set([JSON.stringify(start)]);
  while (q.length) {
    const [s, path] = q.shift();
    if (hit(s)) return path.map((k) => order.indexOf(k));
    for (const k of order) { const t = step(s, k); const key = JSON.stringify(t); if (!seen.has(key) && path.length < 10) { seen.add(key); q.push([t, [...path, k]]); } }
  }
  throw new Error('no plan');
}

const b = await chromium.launch();
let problems = 0;
for (const [name, vp] of sizes) {
  const p = await b.newPage({ viewport: vp });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('dialog', (d) => d.dismiss());
  await p.goto(SITE);
  const passed = Object.fromEntries(course.chapters.map((c) => [c.id, { passed: true }]));
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('ll.noVoiceTold', '1'); localStorage.setItem('ll.tests', JSON.stringify(t)); }, passed);
  for (const chId of chIds) {
    const ch = course.chapters.find((c) => c.id === chId);
    for (const meta of ch.sections) {
      const { section } = await meta.load();
      await p.goto('about:blank'); await p.goto(SITE + '#/learn/' + meta.id);
      for (let i = 0; i < section.screens.length; i++) {
        const sc = section.screens[i];
        const where = `${name} ${meta.id} ${i + 1} (${sc.type})`;
        try {
          await p.waitForSelector('.lesson .prompt', { timeout: 5000 });
          await p.waitForTimeout(60);
          const shot = (tag = '') => (SHOTS && name !== 'phone' ? p.screenshot({ path: `${OUT}${name}-${meta.id}-${i + 1}${tag}.png` }) : null);
          // horizontal overflow check
          const over = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
          if (over) { console.log('OVERFLOW', where); problems++; }
          if (sc.type === 'choice') {
            await p.click(`.option[data-opt="${sc.correct}"]`);
            await p.waitForSelector('.feedback.good', { timeout: 3000 });
          } else if (sc.type === 'goal') {
            if (sc.visual.kind === 'circuit') {
              for (const idx of circuitPlan(sc.visual, sc.target)) await p.locator('.visual.circuit .controls button').nth(idx).click();
            } else if (sc.visual.kind === 'meter') {
              await driveMeter(p, sc.visual, sc.target);
              if (sc.target.target && !(await p.locator(`.m-bench .t-thing.${TARGETS[sc.target.target].look}`).count())) throw new Error('no picture of ' + sc.target.target);
            } else throw new Error('no driver for goal kind ' + sc.visual.kind);
            await p.click('.check');
            await p.waitForSelector('.feedback.good', { timeout: 3000 });
          } else if (sc.type === 'sort') {
            const rows = p.locator('.sort-item'); const n = await rows.count();
            for (let r = 0; r < n; r++) {
              const row = rows.nth(r); const label = await row.locator('.item-name').textContent();
              const item = sc.items.find((it) => it.label === label);
              await row.locator('button', { hasText: sc.bins[item.bin] }).first().click();
            }
            await p.waitForSelector('.feedback.good', { timeout: 3000 });
          } else if (sc.type === 'order') {
            for (const it of sc.items) await p.locator('.option', { hasText: it.label }).first().click();
            await p.waitForSelector('.feedback.good', { timeout: 3000 });
          } else if (sc.type === 'number') {
            const text = (await p.locator('.prompt').innerText()).trim();
            const ans = await p.evaluate(async ({ gen, text }) => {
              const { generators } = await import('/js/generators/electric.js');
              const clean = (s) => s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
              for (let k = 0; k < 200000; k++) { const g = generators[gen](); if (clean(g.prompt) === clean(text)) return g.answer; }
              return null;
            }, { gen: sc.gen, text });
            if (ans === null) throw new Error('could not match prompt: ' + text);
            await p.fill('.number-row input', String(ans)); await p.press('.number-row input', 'Enter');
            await p.waitForSelector('.feedback.good', { timeout: 3000 });
          } else if (sc.type === 'lab') {
            if (sc.items.length > 1) await p.locator('.lab-items .chip').first().click();
            const it = sc.items[0];
            await p.fill('.number-row input', String(Math.round(((it.min + it.max) / 2) * 100) / 100)); await p.press('.number-row input', 'Enter');
            await p.waitForSelector('.feedback.good', { timeout: 3000 });
          } else if (sc.type === 'recap') {
            await shot(); await p.click('.finish'); continue;
          }
          await shot();
          await p.click('.continue');
        } catch (e) {
          problems++;
          console.log('FAIL', where, e.message.split('\n')[0]);
          await p.screenshot({ path: `${OUT}FAIL-${name}-${meta.id}-${i + 1}.png` });
          break;
        }
      }
    }
  }
  console.log(name, 'page errors:', errs.length ? [...new Set(errs)] : 'none');
  await p.close();
}
await b.close();
console.log('problems:', problems);
