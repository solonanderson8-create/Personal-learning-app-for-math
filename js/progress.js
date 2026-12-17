// Where you are in each section. Kept in this browser and saved to the cloud through the outbox.
// Shape: { [sectionId]: { screen: number, done: boolean, updatedAt: ISO string } }

import { queue } from './outbox.js';
import { read } from './cloud.js';
import { merge } from './progress-merge.js';

const KEY = 'll.progress';
const CLOUD_PATH = 'progress/electrician';

export function getAll() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export const get = (id) => getAll()[id] || { screen: 0, done: false };

export function save(id, patch) {
  const all = getAll();
  all[id] = { ...get(id), ...patch, updatedAt: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(all));
  queue(CLOUD_PATH, { sections: { [id]: all[id] } });
}

export async function pullFromCloud() {
  const data = await read(CLOUD_PATH);
  const merged = merge(getAll(), data?.sections);
  localStorage.setItem(KEY, JSON.stringify(merged));
  return merged;
}
