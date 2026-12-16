// Shared by every version: which version this is, the saved demo state, date
// helpers, and the numbers derived from the state.
import { LEVELS, STATE_VERSION, seed, CLUBS, CLUB, CIRCLE, MEMBERS, LAST_CIRCLES, ROLE_COUNTS, ROLES, MY_CLUB, seedLead, seedSocial, seedChats, seedClub, seedRsvp, seedScribe, seedNight, CLUB_GOALS, MONTHS, AREAS, OUTCOMES, MAX_ITEMS, nextMeeting } from './data.js';

export const VERSION = document.documentElement.dataset.version || 'a';
export const VERSIONS = { a: 'Classic', b: 'Garden', c: 'The Climb', d: 'Zen' };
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
  return tally(S.history.concat(S.items.list).map((h) => h.outcome));
}

// ---- This week's AXEN Items ----------------------------------------------------
// Up to MAX_ITEMS a week, all equal. Each is reported Done, Flearned or Foided.
// Foided ones are offered for next week; the member can carry them over or drop them.
export const myItems = () => S.items.list;
export function tally(outs) {
  const n = { done: 0, flearn: 0, foid: 0 };
  (outs || []).forEach((o) => { if (n[o] !== undefined) n[o] += 1; });
  return n;
}
// "2 done · 1 flearned"
export function tallyText(outs) {
  const n = tally(outs);
  return [['done', 'done'], ['flearn', 'flearned'], ['foid', 'foided']].filter(([k]) => n[k]).map(([k, w]) => `${n[k]} ${w}`).join(' · ');
}
export const itemsReported = () => S.items.list.length > 0 && S.items.list.every((it) => it.outcome);
export const itemsLeft = () => S.items.list.filter((it) => !it.outcome).length;
// outs and notes follow the list's order; a blank leaves that Item as it was.
export function reportItems(outs = [], notes = []) {
  S.items.list.forEach((it, i) => { if (outs[i]) it.outcome = outs[i]; if (notes[i] !== undefined) it.note = notes[i]; });
  save();
}
// Ticking an Item off during the week marks it Done; ticking again undoes it.
export function tickItem(i) { const it = S.items.list[i]; it.outcome = it.outcome === 'done' ? null : 'done'; save(); return it.outcome === 'done'; }
export function addItem(text) { if (S.items.list.length >= MAX_ITEMS || !text) return false; S.items.list.push({ text, outcome: null, note: '' }); save(); return true; }
export function removeItem(i) { S.items.list.splice(i, 1); save(); }
export const carryOver = (list = S.items.list) => list.filter((it) => it.outcome === 'foid').map((it) => it.text);
// This week's Items go into the record and next week's list starts.
export function commitItems(texts) {
  const carried = carryOver();
  S.history.unshift(...S.items.list.map((it) => ({ text: it.text, outcome: it.outcome, note: it.note, week: S.items.set || isoDay(today()) })));
  S.items = { set: isoDay(today()), list: texts.map((t) => t.trim()).filter(Boolean).slice(0, MAX_ITEMS).map((text) => ({ text, outcome: null, note: '', ...(carried.includes(text) ? { carried: true } : {}) })) };
  save();
}
// The record, one entry per week, newest first.
export function weeksOf(list) {
  const out = [];
  list.forEach((h) => { const w = out[out.length - 1]; if (w && w.week === h.week) w.items.push(h); else out.push({ week: h.week, items: [h] }); });
  return out;
}
// ---- Your climb: the Items record as a picture -----------------------------------
// The last n weeks, oldest first, with away weeks as gaps, plus a few honest highlights.
export function climb(n = 12) {
  const weeks = weeksOf(S.history).map((w) => ({ week: w.week, n: w.items.length, ...tally(w.items.map((h) => h.outcome)) }))
    .concat((S.away || []).map((week) => ({ week, away: true, n: 0, done: 0, flearn: 0, foid: 0 })))
    .sort((a, b) => (a.week < b.week ? -1 : 1)).slice(-n);
  const t = weeks.reduce((s, w) => ({ done: s.done + w.done, flearn: s.flearn + w.flearn, foid: s.foid + w.foid }), { done: 0, flearn: 0, foid: 0 });
  const total = t.done + t.flearn + t.foid;
  // Weeks in a row with Items reported; a week away doesn't break it.
  let streak = 0;
  for (const w of [...weeks].reverse()) { if (w.away) continue; if (!w.n) break; streak += 1; }
  const best = weeks.reduce((b, w) => (w.done && (!b || w.done >= b.done) ? w : b), null);
  const lesson = S.history.find((h) => h.outcome === 'flearn' && h.note) || null;
  // Stuck: the same Item foided week after week, up to the latest week.
  const recent = weeksOf(S.history);
  let stuck = null;
  (recent[0] ? recent[0].items : []).filter((h) => h.outcome === 'foid').forEach(({ text }) => {
    let k = 0;
    for (const w of recent) { if (w.items.some((h) => h.text === text && h.outcome === 'foid')) k += 1; else break; }
    if (k >= 2 && (!stuck || k > stuck.weeks)) stuck = { text, weeks: k, onList: S.items.list.some((it) => it.text === text) };
  });
  return { weeks, ...t, total, acted: t.done + t.flearn, follow: total ? Math.round(((t.done + t.flearn) / total) * 100) : 0, streak, best, lesson, stuck };
}

// The mountain: weeks pile up as Done, then Flearned, then Foided (the snow on top).
// Colours come from each style's --cl-* variables. mini drops the labels and markers.
export function climbSvg(c, { id = 'cl', mini = false } = {}) {
  const W = 342; const H = mini ? 84 : 200; const base = mini ? 78 : 168; const top = mini ? 8 : 28;
  const ws = c.weeks; const m = ws.length;
  if (!m) return '';
  const mx = Math.max(5, ...ws.map((w) => w.n)); const unit = (base - top) / mx;
  const pad = mini ? 6 : 16;
  const xs = ws.map((_, i) => (m === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (m - 1)));
  const f = (v) => Math.round(v * 10) / 10;
  const layer = (k) => {
    const ys = ws.map((w) => base - unit * [w.done, w.done + w.flearn, w.n][k]);
    const pts = [[0, ys[0]], ...xs.map((x, i) => [x, ys[i]]), [W, ys[m - 1]]];
    let d = `M${pts[0][0]},${f(pts[0][1])}`;
    // Rolling hills: each curve leaves and arrives level, so layers never cross or dip below the ground.
    for (let i = 0; i < pts.length - 1; i += 1) {
      const [x1, y1] = pts[i]; const [x2, y2] = pts[i + 1]; const mx2 = (x1 + x2) / 2;
      d += ` C${f(mx2)},${f(y1)} ${f(mx2)},${f(y2)} ${f(x2)},${f(y2)}`;
    }
    return `${d} L${W},${base} L0,${base} Z`;
  };
  const grad = (k) => `<linearGradient id="${id}-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--cl-${k}-1)"/><stop offset="1" style="stop-color:var(--cl-${k}-2)"/></linearGradient>`;
  const label = `${m} weeks of AXEN Items: ${c.done} done, ${c.flearn} flearned, ${c.foid} foided${c.best ? `. Best week: ${c.best.done} done` : ''}.`;
  let marks = '';
  if (!mini) {
    const mon = (w) => new Date(`${w.week}T12:00`).toLocaleDateString(undefined, { month: 'short' });
    const months = ws.map((w, i) => (i === 0 || mon(w) !== mon(ws[i - 1]) ? `<text x="${f(xs[i])}" y="192" text-anchor="${i === 0 ? 'start' : 'middle'}">${mon(w)}</text>` : '')).join('');
    const bi = c.best ? ws.indexOf(c.best) : -1;
    const by = bi >= 0 ? base - unit * c.best.n : 0;
    const flag = bi >= 0 ? `<line class="cl-pole" x1="${f(xs[bi])}" y1="${f(by)}" x2="${f(xs[bi])}" y2="${f(by - 22)}"/><path class="cl-flag" d="M${f(xs[bi])},${f(by - 22)} l12,4.5 l-12,4.5z"/>` : '';
    const away = ws.map((w, i) => (w.away ? `<text class="cl-away" x="${f(xs[i])}" y="${base + 11}" text-anchor="middle">away</text>` : '')).join('');
    const ly = base - unit * ws[m - 1].n;
    const now = `<circle class="cl-now" cx="${f(xs[m - 1])}" cy="${f(ly)}" r="6"/><text class="cl-now-t" x="${f(xs[m - 1])}" y="${f(Math.min(ly + 20, base - 4))}" text-anchor="middle">now</text>`;
    marks = `<line class="cl-grid" x1="0" y1="${top}" x2="${W}" y2="${top}"/><text class="cl-axis" x="2" y="${top - 6}">${mx}</text>
      <g class="cl-axis">${months}</g>${away}${flag}${now}`;
  }
  return `<svg class="climb${mini ? ' climb-mini' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <defs><clipPath id="${id}-clip"><rect width="${W}" height="${base}"/></clipPath>${grad('done')}${grad('flearn')}${grad('foid')}</defs>
    ${mini ? '' : `<line class="cl-grid" x1="0" y1="${f(base - unit * 2.5)}" x2="${W}" y2="${f(base - unit * 2.5)}"/>`}
    <g class="cl-hills" clip-path="url(#${id}-clip)">
      <path fill="url(#${id}-foid)" d="${layer(2)}"/><path fill="url(#${id}-flearn)" d="${layer(1)}"/><path fill="url(#${id}-done)" d="${layer(0)}"/>
    </g>${marks}</svg>`;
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

// ---- Sign in (demo only) ----------------------------------------------------
// Nothing is sent anywhere. Signing in just sets a flag on this phone, per version,
// so testers see the welcome, sign-in and sign-up screens the first time.

const AUTH_KEY = `axen-auth-${VERSION}`;
const PENDING_KEY = `axen-pending-${VERSION}`;
export const AUTH_ROUTES = ['welcome', 'signin', 'signup', 'code', 'setup', 'circle', 'requested'];
export const signedIn = () => { try { return localStorage.getItem(AUTH_KEY) === '1'; } catch (e) { return true; } };
export const signIn = () => { localStorage.setItem(AUTH_KEY, '1'); sessionStorage.removeItem(PENDING_KEY); };
export const signOut = () => localStorage.removeItem(AUTH_KEY);
// The sign-in or sign-up in progress: { mode: 'signin' | 'signup', email, name }.
export const pending = () => { try { return JSON.parse(sessionStorage.getItem(PENDING_KEY)) || null; } catch (e) { return null; } };
export const setPending = (p) => sessionStorage.setItem(PENDING_KEY, JSON.stringify(p));
// m•••@gmail.com
export const maskEmail = (e) => { const [u, d] = String(e).split('@'); return d ? `${u[0]}•••@${d}` : e; };
// Which route a guard should send you to, or null to stay.
export function authRedirect(route) {
  const isAuth = AUTH_ROUTES.includes(route);
  if (!signedIn() && !isAuth) return 'welcome';
  if (signedIn() && isAuth) return '';
  if (route === 'code' && !pending()) return 'signin';
  if (['setup', 'circle', 'requested'].includes(route) && pending()?.mode !== 'signup') return 'signup';
  return null;
}

// The six code boxes: type, paste or let the phone fill it in; moves along by itself.
export function wireCode(root, onComplete) {
  const boxes = [...root.querySelectorAll('.code-box')];
  if (!boxes.length) return;
  const value = () => boxes.map((b) => b.value).join('');
  const fill = (digits, from = 0) => {
    digits.split('').slice(0, boxes.length - from).forEach((d, i) => { boxes[from + i].value = d; });
    const next = boxes.find((b) => !b.value);
    (next || boxes[boxes.length - 1]).focus();
    if (value().length === boxes.length) onComplete(value());
  };
  boxes.forEach((b, i) => {
    b.addEventListener('input', () => {
      const digits = b.value.replace(/\D/g, '');
      b.value = '';
      if (digits) fill(digits, i);
    });
    b.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !b.value && i > 0) { boxes[i - 1].value = ''; boxes[i - 1].focus(); e.preventDefault(); }
      if (e.key === 'ArrowLeft' && i > 0) boxes[i - 1].focus();
      if (e.key === 'ArrowRight' && i < boxes.length - 1) boxes[i + 1].focus();
    });
    b.addEventListener('paste', (e) => {
      const digits = (e.clipboardData?.getData('text') || '').replace(/\D/g, '');
      if (digits) { e.preventDefault(); boxes.forEach((x) => { x.value = ''; }); fill(digits); }
    });
  });
  setTimeout(() => boxes[0].focus(), 300);
}

// "Send a new code" unlocks after 30 seconds.
export function resendTimer(btn, seconds = 30) {
  if (!btn) return;
  let left = seconds;
  const label = btn.dataset.label || btn.textContent;
  btn.dataset.label = label;
  btn.disabled = true;
  const tick = () => {
    if (!btn.isConnected) { clearInterval(iv); return; }
    left -= 1;
    btn.textContent = left > 0 ? `${label} in 0:${String(left).padStart(2, '0')}` : label;
    if (left <= 0) { btn.disabled = false; clearInterval(iv); }
  };
  btn.textContent = `${label} in 0:${String(left).padStart(2, '0')}`;
  const iv = setInterval(tick, 1000);
}

// ---- Install (Android and desktop Chrome) -----------------------------------
// Chrome offers its install prompt through `beforeinstallprompt`; we keep it for an
// "Install app" button. iPhone has no such prompt: it uses Share → Add to Home Screen.

let installEvent = null;
const installWatchers = [];
export const canInstall = () => !!installEvent;
export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export function onInstallChange(fn) { installWatchers.push(fn); }
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  installWatchers.forEach((fn) => fn());
});
window.addEventListener('appinstalled', () => { installEvent = null; installWatchers.forEach((fn) => fn()); });
export async function promptInstall() {
  if (!installEvent) return false;
  installEvent.prompt();
  const { outcome } = await installEvent.userChoice;
  installEvent = null;
  installWatchers.forEach((fn) => fn());
  return outcome === 'accepted';
}

// ---- Screen size -------------------------------------------------------------
// Tablet and desktop (768px and up) get a side rail and two-column pages.
export const WIDE = matchMedia('(min-width: 768px)');

// A chosen profile photo shows right away. It stays on the device: nothing is uploaded.
document.addEventListener('change', (e) => {
  const input = e.target.closest('.photo-pick input[type=file]');
  if (!input || !input.files || !input.files[0]) return;
  const ph = input.closest('.photo-pick').querySelector('.photo-ph');
  ph.style.backgroundImage = `url(${URL.createObjectURL(input.files[0])})`;
  ph.classList.add('has-photo');
  const label = input.closest('.photo-pick').querySelector('.photo-label');
  if (label) label.textContent = 'Change photo';
});

// ---- Clubs: in person or virtual --------------------------------------------

export const isVirtual = () => S.member.circleKind === 'virtual';
export const myClub = () => CLUBS.find((c) => c.id === MY_CLUB[isVirtual() ? 'virtual' : 'person']);
// Where a circle member lives: virtual circles bring people from all over.
export const memberCity = (c) => (isVirtual() && c.vcity ? c.vcity : c.city);
export const facilitator = (c) => CLUB.find((p) => p.id === c.facilitator);
// This device's time zone, e.g. "EST" or "GMT+5:30".
export const tzAbbr = (d = new Date()) => new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(d).find((p) => p.type === 'timeZoneName')?.value || '';

function zoneParts(date, tz) {
  const o = {};
  new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
    .formatToParts(date).forEach((p) => { o[p.type] = p.value; });
  return o;
}
// The next time a virtual circle meets, as a real moment in time.
export function nextVirtual(c, now = new Date()) {
  for (let i = 0; i < 9; i += 1) {
    const p = zoneParts(new Date(now.getTime() + i * 864e5), c.tz);
    if (['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday) !== c.wd) continue;
    const guess = Date.UTC(+p.year, +p.month - 1, +p.day, c.h, c.m);
    const q = zoneParts(new Date(guess), c.tz);
    const offset = Date.UTC(+q.year, +q.month - 1, +q.day, +q.hour % 24, +q.minute) - guess;
    const at = new Date(guess - offset);
    if (at.getTime() > now.getTime() - 90 * 60e3) return at;
  }
  return now;
}
// "Tuesdays, 7:00 PM" for in person; for virtual, in this device's time zone: "Tuesdays, 7:00 PM EST".
export function circleWhen(c) {
  if (c.kind !== 'virtual') return `${c.day}, ${c.time}`;
  const d = nextVirtual(c);
  return `${fmt(d, { weekday: 'long' })}s, ${fmt(d, { hour: 'numeric', minute: '2-digit' })} ${tzAbbr(d)}`;
}
// Clubs for the sign-up search. In person: by city. Virtual: all, soonest first.
export function findClubs(kind, city = '') {
  const list = CLUBS.filter((c) => c.kind === kind);
  if (kind === 'virtual') return list.sort((a, b) => nextVirtual(a) - nextVirtual(b));
  const q = city.toLowerCase().replace(/[^a-z ]/g, ' ').trim();
  if (!q) return list;
  const words = q.split(/\s+/).filter((w) => w.length > 2 || w === 'fl');
  return list.filter((c) => {
    const hay = `${c.city} florida`.toLowerCase();
    return words.length && words.every((w) => hay.includes(w));
  });
}

// ---- Facilitators, stand-ins and the club roster (demo) ----------------------
// The club's founder is its Facilitator and usually runs every meeting. The founder can
// add co-Facilitators (full powers), or ask anyone to step in for one night (that night's
// tools only). The demo's "View as" switch shows all three:
//   member      Barry is the founder and runs Tuesday.
//   facilitator Maya co-founded the club with Barry, and she's running Tuesday.
//   standin     Barry has asked Maya to step in this Tuesday.

export const isLead = () => S.viewAs === 'facilitator';
export const isStandin = () => S.viewAs === 'standin';
export function lead() {
  if (!S.lead) { S.lead = seedLead(); save(); }
  return S.lead;
}
export function standin() {
  if (!S.standin || S.standin.week !== isoDay(nextMeeting(today()))) { S.standin = { week: isoDay(nextMeeting(today())), accepted: false, declined: false }; save(); }
  return S.standin;
}
export function standinAnswer(yes) { const X = standin(); X.accepted = yes; X.declined = !yes; save(); }
// Can Maya run this meeting? Facilitators always; a stand-in once she's said yes, until it's over.
export const canRun = () => isLead() || (isStandin() && standin().accepted && !night().done);
// Who runs the next meeting.
export function host() {
  if (isLead()) { const L = lead(); return L.stepIn && rsvp().me === 'no' ? L.stepIn : 'maya'; }
  return canRun() ? 'maya' : 'barry';
}
// The club's Facilitators: the founder, any co-founder, and anyone added as co-Facilitator.
export function facilitators() { return ['barry', ...(isLead() ? ['maya'] : []), ...lead().cofacs]; }
export function addCofac(id) { const L = lead(); if (!L.cofacs.includes(id)) L.cofacs.push(id); save(); }
export function removeCofac(id) { const L = lead(); L.cofacs = L.cofacs.filter((x) => x !== id); save(); }
export function askStepIn(id) { lead().stepIn = id; save(); }

const ME = () => ({ id: 'maya', name: S.member.name, photo: S.member.photo, city: S.member.city, vcity: S.member.city, level: S.levels.current,
  items: S.items.list.map((it) => it.text), last: S.history.filter((h) => h.week === (S.history[0] || {}).week).map((h) => h.outcome), dream: S.dream.text, me: true });
// Everyone in the club: Maya, her last circle, the other members, and anyone approved.
export function roster() {
  const L = lead();
  const signed = (c) => (L.signed.includes(c.id) ? c.level + 1 : c.level);
  return [ME(), ...CIRCLE.map((c) => ({ ...c, level: signed(c) })), ...MEMBERS.map((c) => ({ ...c, level: signed(c) })),
    ...L.approved.map((r) => ({ id: r.rid, initials: true, name: r.name, city: r.city, vcity: r.vcity, level: 1, items: [], last: [], dream: r.dream, fresh: true }))];
}
export const byId = (id) => roster().find((p) => p.id === id);
export const leadCode = () => lead().code[isVirtual() ? 'virtual' : 'person'];
export function leadApprove(rid) {
  const L = lead(); const r = L.requests.find((x) => x.rid === rid); if (!r) return null;
  L.requests = L.requests.filter((x) => x.rid !== rid); L.approved.push(r); L.attendance[r.rid] = [];
  rsvp().others[r.rid] = { a: null };
  save(); return r;
}
export function leadDecline(rid) { const L = lead(); const r = L.requests.find((x) => x.rid === rid); L.requests = L.requests.filter((x) => x.rid !== rid); save(); return r; }
export function leadSignOff(id) { const L = lead(); L.gates = L.gates.filter((g) => g.id !== id); L.signed.push(id); save(); return byId(id); }
export function leadNudge(id) { const L = lead(); if (!L.nudged.includes(id)) L.nudged.push(id); save(); }
export function leadNewCode() {
  const L = lead(); const k = isVirtual() ? 'virtual' : 'person';
  const word = ['RISE', 'SUMMIT', 'TRAIL', 'RIDGE', 'CAMP', 'PEAK', 'ROPE'][Math.floor(Math.random() * 7)];
  L.code[k] = `${isVirtual() ? 'VIRTUAL' : 'FTL'}-${word}${Math.floor(10 + Math.random() * 90)}`;
  save(); return L.code[k];
}
// Who needs a check-in: missed the last two meetings.
export const needsCheckIn = () => roster().filter((p) => { const a = lead().attendance[p.id] || []; return a.length >= 2 && !a[a.length - 1] && !a[a.length - 2]; });

// ---- Tonight's circles -------------------------------------------------------
// Circles change from week to week. Until the Facilitator confirms them, the app keeps a
// proposal up to date from whoever is coming:
//   - start from last meeting's circles, keeping whoever is coming again;
//   - enough circles for 4–5 people each;
//   - add new and returning people to the smallest circles, one newcomer per circle where possible.
// Roles go to whoever in the circle has served that role least (newcomers watch first).

export function night() {
  const week = isoDay(nextMeeting(today()));
  if (!S.night || S.night.week !== week) { S.night = seedNight(week); save(); }
  return S.night;
}
// Who's in tonight: everyone who said yes, anyone added at the door, and whoever runs it.
export function comingIds() {
  const X = night(); const h = host();
  const ids = roster().filter((p) => rsvpOf(p.id).a === 'yes' || X.extra.includes(p.id) || (p.id === h && rsvpOf(p.id).a !== 'no')).map((p) => p.id);
  return ids;
}
export function proposeCircles(ids) {
  const n = ids.length; if (!n) return [];
  const k = Math.max(1, Math.ceil(n / 5)); const max = Math.ceil(n / k);
  const fresh = (id) => !!byId(id)?.fresh;
  let groups = LAST_CIRCLES.map((g) => g.filter((id) => ids.includes(id))).filter((g) => g.length).sort((a, b) => b.length - a.length);
  const loose = groups.slice(k).flat();
  groups = groups.slice(0, k);
  while (groups.length < k) groups.push([]);
  groups.forEach((g) => { while (g.length > max) loose.push(g.pop()); });
  const placed = new Set(groups.flat());
  ids.filter((id) => !placed.has(id) && !loose.includes(id)).forEach((id) => loose.push(id));
  // Newcomers first, so each lands in a different circle.
  loose.sort((a, b) => fresh(b) - fresh(a)).forEach((id) => {
    const open = groups.filter((g) => g.length < max);
    open.sort((a, b) => a.length - b.length || (fresh(id) ? a.filter(fresh).length - b.filter(fresh).length : 0));
    (open[0] || groups[0]).push(id);
  });
  return groups;
}
function roleCount(id, r) {
  const i = ROLES.indexOf(r);
  if (id === 'maya') return S.member.roles[r] || 0;
  return (ROLE_COUNTS[id] || [0, 0, 0])[i];
}
export function suggestRoles(g) {
  const roles = {}; const used = new Set();
  ROLES.forEach((r) => {
    const pick = g.filter((id) => !used.has(id) && !byId(id)?.fresh).sort((a, b) => roleCount(a, r) - roleCount(b, r))[0]
      || g.find((id) => !used.has(id));
    if (pick) { roles[r] = pick; used.add(pick); }
  });
  return roles;
}
export function nightCircles() {
  const X = night();
  if (X.confirmed) return X.circles.map((g, i) => ({ i, people: g, roles: X.roles[i] }));
  return proposeCircles(comingIds()).map((g, i) => ({ i, people: g, roles: suggestRoles(g) }));
}
export const myNight = () => (night().confirmed ? nightCircles().find((c) => c.people.includes('maya')) : null);
// Maya's role tonight, once circles are set.
export function roleOf(id) {
  const c = night().confirmed && nightCircles().find((x) => Object.values(x.roles).includes(id));
  return c ? Object.entries(c.roles).filter(([, who]) => who === id).map(([r]) => r) : [];
}
export const myRole = () => roleOf('maya')[0] || '';
export function confirmCircles() { const X = night(); const cs = nightCircles(); X.circles = cs.map((c) => c.people); X.roles = cs.map((c) => c.roles); X.confirmed = true; save(); }
export function remakeCircles() { const X = night(); X.confirmed = false; X.circles = null; X.roles = null; save(); }
// Editing confirms what's there first, so a change sticks.
function editable() { if (!night().confirmed) confirmCircles(); return night(); }
export function moveTo(id, to) {
  const X = editable();
  X.circles.forEach((g, i) => { if (g.includes(id)) { X.circles[i] = g.filter((x) => x !== id); Object.keys(X.roles[i]).forEach((r) => { if (X.roles[i][r] === id) delete X.roles[i][r]; }); } });
  if (to === X.circles.length) { X.circles.push([]); X.roles.push({}); }
  X.circles[to].push(id);
  const keep = X.circles.map((g, i) => [g, X.roles[i]]).filter(([g]) => g.length);
  X.circles = keep.map(([g]) => g); X.roles = keep.map(([, r]) => r);
  save();
}
export function setRole(i, role, id) {
  const X = editable(); const R = X.roles[i];
  Object.keys(R).forEach((r) => { if (R[r] === id) delete R[r]; });
  R[role] = id; save();
}
// Someone turned up without saying: add them to the smallest circle.
export function addWalkIn(id) {
  const X = night(); if (!X.extra.includes(id)) X.extra.push(id);
  if (X.confirmed) { const sizes = X.circles.map((g) => g.length); X.circles[sizes.indexOf(Math.min(...sizes))].push(id); }
  save();
}
export function nightCheck(list, k) { const X = night(); X[list] = X[list].includes(k) ? X[list].filter((x) => x !== k) : [...X[list], k]; save(); }
// The end of the night: attendance for everyone in the club, and a line in the meeting log.
export function nightEnd() {
  const X = night(); const L = lead(); const here = new Set(nightCircles().flatMap((c) => c.people));
  roster().forEach((p) => { (L.attendance[p.id] ||= []).push(here.has(p.id) ? 1 : 0); L.attendance[p.id] = L.attendance[p.id].slice(-6); });
  L.meetings.unshift({ date: isoDay(today()), here: here.size, of: roster().length, circles: nightCircles().length });
  X.done = true; save();
  return { here: here.size, circles: nightCircles().length };
}

// Circle sharing, on any phone in the circle: one person at a time. Lives in memory until saved.
// Who said they can't come starts as Away, and Items they sent ahead are filled in.
// Each turn is 8–12 minutes (the handbook): about an hour of sharing split across the circle.
// MTG.out[id] and MTG.next[id] are lists: one result per Item, up to MAX_ITEMS next steps.
export let MTG = null;
export function mtgStart() {
  const c = myNight(); const ids = c ? [...c.people, ...aheadIn(c.people)] : ['maya', ...CIRCLE.map((p) => p.id)];
  MTG = { i: 0, people: ids, roles: c ? c.roles : {}, here: Object.fromEntries(ids.map((id) => [id, rsvpOf(id).a !== 'no'])), out: {}, next: {}, ahead: {}, started: Date.now(),
    turn: Math.max(8, Math.min(12, Math.round(60 / ids.length))) };
  ids.forEach((id) => {
    const r = rsvpOf(id);
    if (r.a === 'no' && (r.out || []).length) { MTG.out[id] = r.out.slice(); MTG.next[id] = (r.next || []).slice(); MTG.ahead[id] = true; return; }
    // Maya's own results are filled in if she already reported them.
    MTG.out[id] = id === 'maya' ? S.items.list.map((it) => it.outcome || '') : [];
    MTG.next[id] = id === 'maya' ? carryOver() : [];
  });
  return MTG;
}
// Setting a result: a foided Item is offered for next week (they can drop it).
export function mtgSetOut(id, i, o) {
  const items = byId(id).items; const out = MTG.out[id] || (MTG.out[id] = []); const next = MTG.next[id] || (MTG.next[id] = []);
  const was = out[i]; out[i] = o; const text = items[i];
  if (o === 'foid' && !next.includes(text) && next.length < MAX_ITEMS) next.push(text);
  if (was === 'foid' && o !== 'foid') MTG.next[id] = next.filter((t) => t !== text);
}
export function mtgSummary() {
  const n = { here: 0, done: 0, flearn: 0, foid: 0 };
  MTG.people.forEach((id) => { if (MTG.here[id]) n.here += 1; (MTG.out[id] || []).forEach((o) => { if (n[o] !== undefined) n[o] += 1; }); });
  return n;
}
export function mtgSave() {
  const n = mtgSummary();
  // Maya's own results are recorded too, and her next steps become this week's AXEN Items.
  reportItems(MTG.out.maya || []);
  const next = (MTG.next.maya || []).filter((t) => t.trim());
  if (next.length) commitItems(next);
  S.member.meetingsAttended += 1;
  MTG = null; save();
  return n;
}
export function mtgQuit() { MTG = null; }

// ---- Coming this week? (demo) -------------------------------------------------
// Asked every week; nobody is assumed in or out. Starts fresh each week.
export function rsvp() {
  const week = isoDay(nextMeeting(today()));
  if (!S.rsvp || S.rsvp.week !== week) { S.rsvp = seedRsvp(week); save(); }
  return S.rsvp;
}
export function rsvpOf(id) {
  const r = rsvp();
  if (id === 'maya') return { a: r.me, why: r.why, ahead: r.ahead };
  return r.others[id] || { a: null };
}
// Everyone in the circle, sorted into coming, away and hasn't said.
export function rsvpTally() {
  const t = { yes: [], no: [], open: [] };
  roster().forEach((p) => { const a = rsvpOf(p.id).a; t[a === 'yes' ? 'yes' : a === 'no' ? 'no' : 'open'].push(p); });
  return t;
}
export function rsvpYes() {
  const r = rsvp(); r.me = 'yes'; r.why = ''; r.coverAsked = false;
  // Back in: if circles are already set, join the smallest one.
  const X = night(); if (X.confirmed && !X.circles.some((g) => g.includes('maya'))) addWalkIn('maya');
  save();
}
export function rsvpChange() { const r = rsvp(); r.me = null; save(); }
// Can't make it: an optional reason, last week's result and next week's step sent ahead,
// and a request for someone to cover Maya's role. Returns the circle post's id.
export function rsvpAway({ why = '', out = [], next = [], cover = false }) {
  const r = rsvp(); const was = r.me === 'no'; const wasAhead = r.ahead;
  r.me = 'no'; r.why = why;
  next = next.map((t) => t.trim()).filter(Boolean);
  if (out.some(Boolean)) reportItems(out);
  if (out.some(Boolean) || next.length) r.ahead = true;
  if (next.length) commitItems(next);
  const role = myRole(); r.coverAsked = r.coverAsked || !!(cover && role);
  // Out of tonight's circle; her role waits for someone to cover it.
  const X = night(); if (X.confirmed) X.circles = X.circles.map((g) => g.filter((id) => id !== 'maya'));
  // One post to the circle; sending the Item ahead later adds a short follow-up.
  if (!was) {
    const day = fmtDay(nextMeeting(today()));
    const bits = [why || `Can’t make it ${day}.`, r.ahead ? 'My AXEN Items are sent ahead.' : '', r.coverAsked ? `Can someone cover ${role} for me?` : ''];
    postAdd('away', bits.filter(Boolean).join(' '));
  } else if (r.ahead && !wasAhead) postAdd('away', 'My AXEN Items are sent ahead.');
  else { save(); return null; }
  save(); return social().posts[0].pid;
}
const fmtDay = (d) => new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(d);
// Demo: someone in Maya's circle without a role answers the cover request and takes it.
export function rsvpCovered(pid) {
  const r = rsvp(); const role = myRole(); if (!r.coverAsked || !role) return null;
  const X = night(); const i = X.roles.findIndex((R) => R[role] === 'maya');
  const id = X.circles[i].find((x) => !Object.values(X.roles[i]).includes(x)) || X.circles[i][0];
  X.roles[i][role] = id; r.cover = id; r.coverRole = role;
  const p = social().posts.find((x) => x.pid === pid);
  if (p) p.replies.push({ who: id, at: Date.now(), text: `I’ve got ${role} 👍` });
  save(); return { role, who: id };
}
export function rsvpRemind() { rsvp().reminded = true; save(); }
// Demo: after a reminder, the people who hadn't said answer yes.
export function rsvpAnswered() { const r = rsvp(); const who = Object.keys(r.others).filter((k) => r.others[k].a === null); who.forEach((k) => { r.others[k].a = 'yes'; }); save(); return who; }

// "Add to calendar": a weekly event file that phones and computers open in their calendar.
export function calendarFile() {
  const m = nextMeeting(today()); const c = myCircle();
  const p2 = (n) => String(n).padStart(2, '0');
  const stamp = (d) => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}T${p2(d.getHours())}${p2(d.getMinutes())}00`;
  const now = new Date(); const utc = `${now.getUTCFullYear()}${p2(now.getUTCMonth() + 1)}${p2(now.getUTCDate())}T${p2(now.getUTCHours())}${p2(now.getUTCMinutes())}00Z`;
  const where = isVirtual() ? lead().link : `${c.place}, ${c.city}`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AXEN//Prototype//EN', 'BEGIN:VEVENT',
    `UID:axen-${c.id}@axen.brajesh.com`, `DTSTAMP:${utc}`, `DTSTART:${stamp(m)}`, 'DURATION:PT1H30M', 'RRULE:FREQ=WEEKLY',
    `SUMMARY:AXEN · ${c.name}`, `LOCATION:${where.replace(/,/g, '\\,')}`,
    'DESCRIPTION:Come when you can. Bring last week’s AXEN Items. See you on the mountaintop!',
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `axen-${c.id}.ics`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

// ---- The Scribe sheet (demo) ---------------------------------------------------
// The Scribe records each person's result and next AXEN Item, then posts them to the circle.
export const isScribe = () => myRole() === 'Scribe';
// Who sent their Item ahead to this circle: away members whose last circle was mostly these people.
export function aheadIn(people) {
  return roster().filter((p) => {
    const r = rsvpOf(p.id); if (r.a !== 'no' || !((r.out || []).length || (r.next || []).length)) return false;
    const last = LAST_CIRCLES.find((g) => g.includes(p.id)) || [];
    const best = nightCircles().map((c) => c.people.filter((x) => last.includes(x)).length);
    const mine = people.filter((x) => last.includes(x)).length;
    return mine > 0 && mine === Math.max(...best);
  }).map((p) => p.id);
}
// The people on Maya's Scribe sheet: her circle tonight, plus Items sent ahead to it.
export const scribePeople = () => { const c = myNight(); return c ? [...c.people, ...aheadIn(c.people)] : []; };
export function scribe() {
  const week = isoDay(nextMeeting(today()));
  if (!S.scribe || S.scribe.week !== week) { S.scribe = seedScribe(week); save(); }
  // Whoever sent their Item ahead is filled in already.
  scribePeople().forEach((id) => { const r = rsvpOf(id); if (id !== 'maya' && r.a === 'no' && !S.scribe.rows[id]) S.scribe.rows[id] = { out: (r.out || []).slice(), notes: '', next: (r.next || []).slice(), ahead: true }; });
  return S.scribe;
}
export const scribeRow = (id) => ({ out: [], notes: '', next: [], ...scribe().rows[id] });
// A result for one Item; a foided one is offered for next week, as in circle sharing.
export function scribeSetOut(id, i, o) {
  const r = scribeRow(id); const text = byId(id).items[i]; const was = r.out[i];
  r.out = r.out.slice(); r.out[i] = o;
  if (o === 'foid' && !r.next.includes(text) && r.next.length < MAX_ITEMS) r.next = [...r.next, text];
  if (was === 'foid' && o !== 'foid') r.next = r.next.filter((t) => t !== text);
  scribe().rows[id] = r; save();
}
export function scribeSet(id, field, value) { const X = scribe(); X.rows[id] = { ...scribeRow(id), [field]: value }; save(); }
// Posts every recorded Item to the circle thread. Maya's own next step becomes her AXEN Item.
export function scribePost() {
  const X = scribe(); const lines = [];
  scribePeople().map(byId).forEach((p) => {
    const r = scribeRow(p.id); const next = r.next.filter((t) => t.trim());
    if (!r.out.some(Boolean) && !next.length && !r.notes) return;
    const name = p.me ? 'Me' : p.name.split(/\s+/)[0];
    const end = (t) => t.replace(/\s*$/, '').replace(/([^.!?])$/, '$1.');
    lines.push(`${name}: ${tallyText(r.out) || 'not reported'}${r.ahead ? ' (sent ahead)' : ''}. Next: ${next.length ? next.map(end).join(' ') : 'to be set.'}${r.notes ? ` Notes: ${end(r.notes)}` : ''}`);
  });
  if (!lines.length) return 0;
  const me = scribeRow('maya');
  reportItems(me.out);
  if (me.next.some((t) => t.trim())) commitItems(me.next);
  postAdd('items', lines.join('\n'));
  X.posted = true; save(); return lines.length;
}

// ---- Circle thread and Ask the club (demo) ----------------------------------

export function social() {
  if (!S.social) { S.social = seedSocial(); save(); }
  // Demo data saved before an ask was added to the sample: add the missing ones.
  const ids = new Set(S.social.asks.map((a) => a.aid));
  const missing = seedSocial().asks.filter((a) => !a.mine && !ids.has(a.aid) && !(S.social.helped || []).includes(a.aid));
  if (missing.length) { S.social.asks.push(...missing); save(); }
  return S.social;
}
// Who wrote it: Maya, someone in her circle, or her Facilitator.
export function person(id) {
  if (id === 'maya') return { id, name: S.member.name, photo: S.member.photo, me: true };
  return CIRCLE.find((c) => c.id === id) || byId(id) || CLUB.find((c) => c.id === id) || { id, name: id, initials: true };
}
// Who Maya can message: anyone in her club. Tonight's circle first, then her last circle, then everyone else.
export function messageable() {
  const all = roster().filter((p) => !p.me); const mine = myNight(); const last = CIRCLE.map((c) => c.id);
  const tonight = mine ? all.filter((p) => mine.people.includes(p.id)) : [];
  const before = all.filter((p) => last.includes(p.id) && !tonight.includes(p));
  const rest = all.filter((p) => !tonight.includes(p) && !before.includes(p)).sort((a, b) => a.name.localeCompare(b.name));
  return [['Tonight’s circle', tonight], ['Your last circle', before], ['Everyone else in the club', rest]].filter(([, l]) => l.length);
}
// In "View as: Facilitator" Maya runs the circle, so the other Facilitator's posts are hidden.
export const threadPosts = () => social().posts.filter((p) => !(isLead() && p.who === 'barry'));
export const unread = () => threadPosts().filter((p) => p.who !== 'maya' && p.at > social().seen).length;
export function markSeen() { if (unread()) { social().seen = Date.now(); save(); } }
export function postAdd(kind, text) {
  social().posts.unshift({ pid: `p${Date.now()}`, who: 'maya', kind, at: Date.now(), text, fives: 0, replies: [] });
  social().seen = Date.now(); save();
}
export function postFive(pid) {
  const X = social(); const p = X.posts.find((x) => x.pid === pid); if (!p) return false;
  const on = !X.fived.includes(pid);
  X.fived = on ? [...X.fived, pid] : X.fived.filter((x) => x !== pid);
  p.fives += on ? 1 : -1; save(); return on;
}
export function postReply(pid, text) { const p = social().posts.find((x) => x.pid === pid); p.replies.push({ who: 'maya', at: Date.now(), text }); save(); }
export function ago(t) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now'; if (m < 60) return `${m}m`;
  const h = Math.round(m / 60); if (h < 24) return `${h}h`;
  const d = Math.round(h / 24); return d === 1 ? 'yesterday' : `${d}d`;
}
// Asks: Maya's own first, then everyone else's, newest first. A match is an ask that needs one of her skills.
export const myAsks = () => social().asks.filter((a) => a.mine);
export const clubAsks = () => social().asks.filter((a) => !a.mine).sort((a, b) => b.at - a.at);
export const askMatches = (a) => (a.skills || []).filter((k) => social().skills.some((s) => s.toLowerCase() === k.toLowerCase()));
export function askAdd(text, tag, scope = 'all') {
  social().asks.unshift({ aid: `m${Date.now()}`, mine: true, at: Date.now(), tag, text, scope, offers: [], accepted: [] }); save();
}
// Areas: a place's area is its metro (South Florida), or else the city itself.
export function areaOf(place = '') {
  const t = place.toLowerCase();
  const hit = Object.entries(AREAS).find(([, towns]) => towns.some((x) => t.includes(x)));
  if (hit) return hit[0];
  const m = place.match(/([A-Z][A-Za-z .'-]+), [A-Z]{2}/); return m ? m[1].trim() : place.split(',')[0].split('·').pop().trim();
}
export const myArea = () => areaOf(S.member.city);
// Asks: from Maya's own club, from her area (her club counts when it meets in person), or anywhere in AXEN.
export const isNear = (a) => (a.club ? !isVirtual() : areaOf(a.where) === myArea());
export const askWhere = (a) => (a.club ? myClub().name : a.where);
export const askScopeText = (s) => (s === 'club' ? `${myClub().name} only` : s === 'near' ? `Near me only (${myArea()})` : 'All of AXEN');
export function askOffer(aid) { const X = social(); if (!X.helped.includes(aid)) { X.helped.push(aid); X.asks.find((a) => a.aid === aid).offers += 1; save(); } }
export function askSolve(aid) { const X = social(); X.asks = X.asks.filter((a) => a.aid !== aid); save(); }
export function askAccept(aid, i) { const a = social().asks.find((x) => x.aid === aid); a.accepted.push(i); save(); return a.offers[i]; }
// The demo answers Maya's new ask after a few seconds, so the offer flow can be seen.
export function fakeOffer(aid) {
  const a = social().asks.find((x) => x.aid === aid); if (!a) return null;
  const o = a.scope === 'club'
    ? { name: 'Rosa Diaz', where: myClub().name, text: 'I did something like this last year. Want to talk after Tuesday’s meeting?' }
    : { name: 'Priya Shah', where: 'AXEN Miami', text: 'I’ve been through something similar. Happy to share what I learned. Coffee or a call?' };
  a.offers.push(o); save(); return o;
}
export function setSkills(list) { social().skills = list; save(); }

// ---- Messages (demo) ---------------------------------------------------------

export function chats() {
  if (!S.chats) { S.chats = seedChats(); save(); }
  return S.chats;
}
// The other person: someone in Maya's circle, or someone from Ask the club.
export const chatWith = (c) => (c.who ? { ...person(c.who), where: CIRCLE.some((x) => x.id === c.who) ? 'Your last circle' : myClub().name } : { name: c.name, where: c.where, initials: true });
export const chatLast = (c) => c.msgs.filter((m) => m.from !== 'sys').slice(-1)[0] || c.msgs[c.msgs.length - 1];
export const chatUnread = (c) => (c.blocked ? 0 : c.msgs.filter((m) => m.from === 'them' && m.at > c.read).length + (c.wa.them && !c.wa.me && !c.waSeen ? 1 : 0));
export const chatList = () => chats().convos.slice().sort((a, b) => (chatLast(b)?.at || 0) - (chatLast(a)?.at || 0));
export const chatUnreadTotal = () => chats().convos.reduce((n, c) => n + chatUnread(c), 0);
export const chatGet = (cid) => chats().convos.find((c) => c.cid === cid);
export function chatRead(cid) { const c = chatGet(cid); if (c && chatUnread(c)) { c.read = Date.now(); c.waSeen = true; save(); } }
// A chat with someone in the circle: open the one there is, or start one.
export function chatFor(id) {
  let c = chatGet(id);
  if (!c) { c = { cid: id, who: id, origin: 'circle', read: Date.now(), wa: { me: false, them: false }, blocked: false, msgs: [], auto: 'Hey Maya! Good to hear from you.' }; chats().convos.push(c); save(); }
  return c;
}
// A chat that starts from Ask the club.
export function chatFromAsk({ name, where, about, text, auto }) {
  const cid = `ask-${name.split(' ')[0].toLowerCase()}`;
  let c = chatGet(cid);
  if (!c) {
    c = { cid, name, where, origin: 'ask', about, read: 0, wa: { me: false, them: false }, blocked: false, auto: auto || 'Sounds good!', msgs: [] };
    chats().convos.push(c);
  }
  if (text) c.msgs.push({ from: 'them', at: Date.now(), text });
  save(); return c;
}
export function chatSend(cid, text) { const c = chatGet(cid); c.msgs.push({ from: 'me', at: Date.now(), text }); c.read = Date.now(); save(); }
// The demo answers once, so the chat feels alive.
export function chatAutoReply(cid) {
  const c = chatGet(cid); if (!c || !c.auto || c.blocked) return false;
  c.msgs.push({ from: 'them', at: Date.now(), text: c.auto }); c.auto = ''; save(); return true;
}
export function waShare(cid, number, remember) {
  const X = chats(); const c = chatGet(cid);
  if (remember) X.myNumber = number;
  c.wa.me = true; c.waSeen = true;
  c.msgs.push({ from: 'sys', at: Date.now(), text: c.wa.them ? 'You both shared your WhatsApp numbers.' : 'You offered to switch to WhatsApp.' });
  save();
}
export function waTheyAgree(cid) {
  const c = chatGet(cid); if (!c || !c.wa.me || c.wa.them || c.blocked) return false;
  c.wa.them = true; c.theirNumber = '+1 954 555 0163';
  c.msgs.push({ from: 'sys', at: Date.now(), text: `${chatWith(c).name.split(' ')[0]} shared their number too.` });
  save(); return true;
}
export function waCancel(cid) { const c = chatGet(cid); c.wa.me = false; c.msgs.push({ from: 'sys', at: Date.now(), text: 'You took back your WhatsApp offer.' }); save(); }
export function waDecline(cid) { const c = chatGet(cid); c.wa.them = false; c.waSeen = true; c.msgs.push({ from: 'sys', at: Date.now(), text: 'You said not now to WhatsApp.' }); save(); }
export function chatBlock(cid, on) { const c = chatGet(cid); c.blocked = on; save(); }
export function forgetNumber() { chats().myNumber = ''; save(); }
export const circleBadge = () => unread() + chatUnreadTotal();

// ---- The club: monthly club goal and club wins (demo) ------------------------

export function club() {
  if (!S.club) { S.club = seedClub(); save(); }
  return S.club;
}
// This month's club goal. The total includes what Maya logged.
export function clubGoal() {
  const m = today().getMonth(); const [text, unit, target, base, how] = CLUB_GOALS[m]; const X = club();
  const total = base + X.mine;
  return { month: MONTHS[m], text, unit, target, total, how, pct: Math.min(100, Math.round((total / target) * 100)), people: X.people + (X.joined ? 1 : 0), joined: X.joined, mine: X.mine, log: X.log };
}
export function clubJoin(on) { club().joined = on; save(); }
export function clubLog(n, note) {
  const X = club(); X.joined = true; X.mine += n;
  X.log.unshift({ me: true, name: S.member.name, where: '', n, note, at: Date.now() }); save();
}
export const winsList = () => club().wins.slice().sort((a, b) => b.at - a.at);
export function winFive(wid) {
  const X = club(); const w = X.wins.find((x) => x.wid === wid); const on = !X.fived.includes(wid);
  X.fived = on ? [...X.fived, wid] : X.fived.filter((x) => x !== wid); w.fives += on ? 1 : -1; save(); return on;
}
export function winShare(kind, text) { club().wins.unshift({ wid: `m${Date.now()}`, mine: true, who: 'maya', kind, at: Date.now(), text, fives: 0 }); save(); }
export function winRemove(wid) { club().wins = club().wins.filter((w) => w.wid !== wid); save(); }
// Things Maya could share: her Level, Life List items she crossed off, monthly goals she finished.
export function winOptions() {
  const L = LEVELS[S.levels.current - 1]; const shared = club().wins.filter((w) => w.mine).map((w) => w.text);
  const opts = [['level', `Reached Level ${L.roman} · ${L.name}.`]];
  S.lifelist.filter((x) => x.done).slice(-4).reverse().forEach((x) => opts.push(['life', `Crossed off my Life List: ${x.text}`]));
  S.monthly.forEach((m, i) => { if (m.outcome === 'done' && m.goal) opts.push(['monthly', `Finished my ${MONTHS[i][1]} month goal: ${m.goal}`]); });
  return opts.filter(([, t]) => !shared.includes(t)).slice(0, 6);
}
