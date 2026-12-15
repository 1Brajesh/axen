// Shared by every version: which version this is, the saved demo state, date
// helpers, and the numbers derived from the state.
import { LEVELS, STATE_VERSION, seed } from './data.js';

export const VERSION = document.documentElement.dataset.version || 'a';
export const VERSIONS = { a: 'Classic', b: 'Handbook', c: 'The Climb', d: 'Zen' };
const KEY = `axen-demo-${VERSION}`;

// ---- State (saved on this phone only) ---------------------------------------
// `S` is a live binding: importers always see the current state object.

export let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.version === STATE_VERSION) return s;
  } catch (e) { /* fall through to a fresh demo */ }
  return seed();
}
export function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
export function resetState() { localStorage.removeItem(KEY); S = seed(); save(); }

// ---- Helpers ----------------------------------------------------------------

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const today = () => new Date();
export const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parseDay = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const fmt = (d, opts) => new Intl.DateTimeFormat('en-US', opts).format(typeof d === 'string' ? parseDay(d) : d);
export const shortDate = (d) => fmt(d, { month: 'short', day: 'numeric' });
export const pct = (a, b) => Math.max(0, Math.min(100, Math.round((a / b) * 100)));
export const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
export const firstName = () => S.member.name.split(/\s+/)[0] || 'there';
export const monthIdx = () => today().getMonth();
export const daysLeftInYear = () => {
  const t = today(); const end = new Date(t.getFullYear(), 11, 31);
  return Math.max(0, Math.round((end - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5));
};
export const dayDiff = (a, b) => Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);

// The AXEN "A": no crossbar, a bar beneath. Traced from the logo files.
export const MARK = '<svg class="mark" viewBox="0 0 281 589" aria-hidden="true"><path d="M110 0h61l110 498h-71L140 143 71 498H0z"/><rect x="71" y="522" width="139" height="67"/></svg>';

// ---- Derived numbers --------------------------------------------------------

export function itemStats() {
  const all = S.history.concat(S.item.outcome ? [S.item] : []);
  const n = { done: 0, flearn: 0, foid: 0 };
  all.forEach((h) => { if (n[h.outcome] !== undefined) n[h.outcome] += 1; });
  return n;
}
export function habitState() {
  const t = isoDay(today());
  const y = new Date(today()); y.setDate(y.getDate() - 1);
  const doneToday = S.habit.lastDone === t;
  const alive = doneToday || S.habit.lastDone === isoDay(y);
  return { doneToday, streak: alive ? S.habit.streak : 0 };
}
export function habitDays(n) {
  // Which of the last n days were inside the current streak.
  const { doneToday, streak } = habitState();
  const out = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date(today()); d.setDate(d.getDate() - i);
    const offset = doneToday ? i : i - 1; // days back from the streak's last day
    out.push({ d, on: offset >= 0 && offset < streak, today: i === 0 });
  }
  return out;
}
export function lifeDone() { return S.lifelist.filter((x) => x.done).length; }
export function level() { return LEVELS[S.levels.current - 1]; }
export function levelProgress(n = S.levels.current) {
  const L = LEVELS[n - 1];
  const done = L.milestones.filter((_, i) => S.levels.done.includes(`${n}-${i}`)).length;
  return { done, total: L.milestones.length };
}
export function gateDone(n = S.levels.current) {
  const i = LEVELS[n - 1].milestones.findIndex((m) => m.gate);
  return S.levels.done.includes(`${n}-${i}`);
}
