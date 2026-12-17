// Saved learning state: skills (mastery per section), chapter tests, the attempt log, and
// "looks wrong" reports. Everything is kept in this browser first and sent to the cloud
// through the outbox, so nothing is lost offline.
//
// Cloud layout (inside users/{uid}/):
//   mastery/electrician  { skills: {...}, tests: {...} }       — small, read on every sign-in
//   log/YYYY-MM          { entries: { id: attempt } }          — one doc per month, never re-read
//   reports/all          { items: { id: report } }
// So opening the app reads one small doc, not the whole history.

import { queue } from './outbox.js';
import { read } from './cloud.js';
import { mergeSkills, today } from './mastery.js';

const KEYS = { skills: 'll.skills', tests: 'll.tests', log: 'll.log', reports: 'll.reports' };
const MASTERY_PATH = 'mastery/electrician';

const load = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) ?? empty; } catch { return empty; } };
const keep = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const skills = () => load(KEYS.skills, {});
export const tests = () => load(KEYS.tests, {});
export const log = () => load(KEYS.log, []);
export const reports = () => load(KEYS.reports, []);

export function saveSkill(id, state) {
  const all = skills();
  all[id] = { ...state, updatedAt: new Date().toISOString() };
  keep(KEYS.skills, all);
  queue(MASTERY_PATH, { skills: { [id]: all[id] } });
}

export function saveTest(chapterId, result) {
  const all = tests();
  all[chapterId] = { ...result, updatedAt: new Date().toISOString() };
  keep(KEYS.tests, all);
  queue(MASTERY_PATH, { tests: { [chapterId]: all[chapterId] } });
}

// One answered card: { skill, card, mode, prompt, answer, right, ms }.
export function record(attempt) {
  const entry = { id: newId(), at: new Date().toISOString(), day: today(), ...attempt };
  const all = log();
  all.push(entry);
  keep(KEYS.log, all);
  queue(`log/${entry.day.slice(0, 7)}`, { entries: { [entry.id]: entry } });
  return entry;
}

export function report(item) {
  const entry = { id: newId(), at: new Date().toISOString(), ...item };
  const all = reports();
  all.push(entry);
  keep(KEYS.reports, all);
  queue('reports/all', { items: { [entry.id]: entry } });
}

// On sign-in: bring in skills, tests and this month's answers saved from the other device.
// (Only this month's log is read, so opening the app never downloads the whole history.)
export async function pullFromCloud() {
  const data = await read(MASTERY_PATH);
  if (data) {
    keep(KEYS.skills, mergeSkills(skills(), data.skills));
    keep(KEYS.tests, mergeSkills(tests(), data.tests));
  }
  const month = await read(`log/${today().slice(0, 7)}`);
  if (month?.entries) {
    const all = log();
    const have = new Set(all.map((e) => e.id));
    for (const e of Object.values(month.entries)) if (!have.has(e.id)) all.push(e);
    all.sort((a, b) => (a.at < b.at ? -1 : 1));
    keep(KEYS.log, all);
  }
}

// Cards answered today and in the last 7 days (this device's log).
export function counts(day = today()) {
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 6);
  const from = today(weekAgo);
  const entries = log();
  return {
    today: entries.filter((e) => e.day === day).length,
    week: entries.filter((e) => e.day >= from && e.day <= day).length,
  };
}
