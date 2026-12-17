// Pure helper for js/progress.js (no browser or Firebase), so it can be tested.

// Two copies (this device, the cloud): keep the one further along for each section.
export function merge(local, cloud) {
  const out = { ...local };
  for (const [id, c] of Object.entries(cloud || {})) {
    const l = out[id];
    if (!l) { out[id] = c; continue; }
    out[id] = {
      screen: Math.max(l.screen || 0, c.screen || 0),
      done: !!(l.done || c.done),
      updatedAt: [l.updatedAt, c.updatedAt].filter(Boolean).sort().pop(),
    };
  }
  return out;
}
