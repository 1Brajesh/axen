// AXEN prototype, version D · Zen. Claude's own take, with a free hand.
// AXEN = Action + the Zen of that action. So: calm, warm paper; one step at a time;
// the mountain from "see you on the mountaintop" as the map of where you are;
// small rituals (a pledge, a seal, five quiet minutes) that make progress feel good.
// Same handbook content and sample member as A–C (shared/data.js, shared/core.js).
import {
  PRINCIPLES, MONTHS, GOAL_TYPES, OUTCOMES, CATEGORIES, LEVELS, CIRCLE, CLUBS, ROLES, ROLE_HINTS, POST_KINDS, ASK_TAGS, CHAT_DAYS, WIN_KINDS, MAX_ITEMS, nextMeeting, previousMeeting,
} from '/shared/data.js';
import {
  VERSION, VERSIONS, S, save, resetState, esc, $, today, isoDay, parseDay, fmt, shortDate, pct,
  firstName, monthIdx, daysLeftInYear, dayDiff, MARK, itemStats, climb, climbSvg, tallyText, itemsReported, reportItems, tickItem, addItem, removeItem, carryOver, commitItems, weeksOf, habitState, habitDays,
  lifeDone, level, levelProgress, gateDone,
  signIn, signOut, pending, setPending, maskEmail, authRedirect, wireCode, resendTimer,
  canInstall, promptInstall, onInstallChange, isStandalone, isIOS, WIDE,
  isVirtual, myClub, memberCity, facilitator, circleWhen, findClubs, tzAbbr,
  isLead, lead, roster, byId, leadCode, leadApprove, leadDecline, leadSignOff, leadNudge, leadNewCode, needsCheckIn,
  MTG, mtgStart, mtgSetOut, mtgSummary, mtgSave, initials,
  roleOf, social, person, threadPosts, unread, markSeen, postAdd, postFive, postReply, ago,
  myAsks, clubAsks, askMatches, askAdd, askOffer, askSolve, askAccept, fakeOffer, setSkills,
  chats, chatWith, chatLast, chatUnread, chatList, chatUnreadTotal, chatGet, chatRead, chatFor, chatFromAsk, chatSend, chatAutoReply,
  waShare, waTheyAgree, waCancel, waDecline, chatBlock, forgetNumber, circleBadge,
  club, clubGoal, clubJoin, clubLog, winsList, winFive, winShare, winRemove, winOptions, myArea, isNear, askWhere, askScopeText, messageable,
  myRole, rsvp, rsvpOf, rsvpTally, rsvpYes, rsvpChange, rsvpAway, rsvpCovered, rsvpRemind, rsvpAnswered, calendarFile,
  isScribe, scribe, scribeRow, scribeSet, scribeSetOut, scribePost, scribePeople,
  isStandin, standin, standinAnswer, canRun, host, facilitators, addCofac, removeCofac, askStepIn,
  night, comingIds, nightCircles, myNight, confirmCircles, remakeCircles, moveTo, setRole, addWalkIn, nightCheck, nightEnd,
} from '/shared/core.js';

// ---- Small pieces -----------------------------------------------------------

const ICON = {
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  path: '<path d="M2.5 20 9 8.5l4 6.5 2.5-3.5L21.5 20z"/><path d="M9 8.5V4l3 1.2L9 6.4"/>',
  stars: '<circle cx="5" cy="6" r="1.3"/><circle cx="12" cy="4.5" r="1.3"/><circle cx="19" cy="7" r="1.3"/><circle cx="7" cy="13" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="10" cy="19.5" r="1.3"/><circle cx="18.5" cy="18" r="1.3"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.6 2 3 .3-3-.5-5.5.5-8z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.6"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  video: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5-3v9l-5-3z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c3 .2 5 2.1 5 5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/>',
  more: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5v-5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2L4.6 15a1.6 1.6 0 0 1 2.4-2l1 1"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const face = (p, cls = '') => ((p.photo || p.id) && !p.initials
  ? `<img class="face ${cls}" src="/shared/img/people/${p.photo || p.id}.jpg" alt="${esc(p.name)}" loading="lazy">`
  : `<span class="face face-initials ${cls}" role="img" aria-label="${esc(p.name)}">${esc(initials(p.name))}</span>`);
const OUT_LABEL = { done: 'Done', flearn: 'Flearned', foid: 'Foided' };
const stampSmall = (o) => o ? `<span class="stamp stamp-${o}">${o === 'foid' ? '' : MARK}${OUT_LABEL[o]}</span>` : '';
// A small seal per Item from last week, for lists of people.
const minis = (outs) => ((outs || []).length ? `<span class="minis" title="${esc(tallyText(outs))}">${outs.map((o) => `<span class="mini mini-${o}"></span>`).join('')}</span>` : '');
const itemsShort = (items) => (items.length ? `${items[0]}${items.length > 1 ? ` +${items.length - 1} more` : ''}` : '');
// One result per Item: Done, Flearned or Foided. `extra` adds attributes to each radio.
const outPick = (name, val, extra = '') => `<div class="choices row">${Object.entries(OUT_LABEL).map(([k, l]) => `<label class="choice c-${k}"><input type="radio" name="${name}" value="${k}" ${extra} ${val === k ? 'checked' : ''}><b>${l}</b></label>`).join('')}</div>`;
// Up to MAX_ITEMS "next week" lines. Foided Items arrive filled in; × or clear a line to drop it.
// kind: 'form' (read with FormData), 'mtg' (circle sharing) or 'sc' (the Scribe sheet, with id).
function nextFields(list, kind, id = '', ph = 'They say it aloud; the Scribe writes it here') {
  const rows = list.length ? list : [''];
  const row = (t) => `<div class="next-row"><input name="next" maxlength="160" value="${esc(t)}" placeholder="${esc(ph)}"><button type="button" class="icon-btn next-x" data-act="next-x" aria-label="Remove this one">×</button></div>`;
  return `<div class="next-list" data-next="${kind}" data-id="${id}">${rows.map(row).join('')}
    <button type="button" class="link next-more" data-act="next-more" ${rows.length >= MAX_ITEMS ? 'hidden' : ''}>${icon('plus')} Add another</button></div>`;
}

// Two columns on tablet and desktop; on a phone they stack in the same order.
const cols = (a, b, cls = '') => `<div class="cols"><div class="col ${cls}">${a}</div><div class="col">${b}</div></div>`;
const installBtn = (cls = 'btn-quiet') => (canInstall() && !isStandalone()
  ? `<button class="btn ${cls}" data-act="install">${icon('download')} Install the app</button>` : '');

let uid = 0;

// The time of day sets the sky.
function sky() {
  const h = today().getHours();
  if (h >= 5 && h < 8) return 'dawn';
  if (h >= 8 && h < 17) return 'day';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}
function greeting() {
  const h = today().getHours();
  if (h < 5) return 'Still up';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

// ---- The mountain -----------------------------------------------------------
// One drawing, used on Today (where you are) and on Me (the five Levels as camps).

const TRAIL = '118,220 132,206 150,198 141,184 158,168 170,152 176,136 170,120 183,102 186,84 190,60';
const CAMPS = [[150, 198], [158, 168], [176, 136], [183, 102], [190, 60]];

// `wide` draws a panorama for tablet and desktop; `bare` leaves out the trail and camps.
function mountain({ labels = false, here = true, wide = false, bare = false } = {}) {
  const cur = S.levels.current;
  const x0 = wide ? -150 : 0; const w = wide ? 700 : 400;
  const stars = Array.from({ length: wide ? 44 : 26 }, (_, i) => {
    const x = x0 + ((i * 97) % w); const y = (i * 53) % 110 + 6; const r = (i % 3) * 0.35 + 0.5;
    return `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  }).join('');
  const far = wide
    ? 'M-150 128 L-104 106 L-58 126 L-20 112 L0 150 L40 124 L78 138 L128 96 L168 118 L214 80 L256 104 L300 86 L346 112 L400 98 L440 118 L486 92 L530 110 L550 104 V220 H-150 Z'
    : 'M0 150 L40 124 L78 138 L128 96 L168 118 L214 80 L256 104 L300 86 L346 112 L400 98 V220 H0 Z';
  const mid = wide
    ? 'M-150 160 L-96 138 L-44 158 L0 178 L58 146 L108 164 L150 132 L212 150 L258 120 L304 148 L362 126 L400 152 L452 132 L500 150 L550 140 V220 H-150 Z'
    : 'M0 178 L58 146 L108 164 L150 132 L212 150 L258 120 L304 148 L362 126 L400 152 V220 H0 Z';
  const peak = `${wide ? 'M-150 220 V206 L-60 200 L0 200' : 'M0 220 V200'} L60 186 L118 146 L164 96 L190 58 L206 78 L222 68 L262 114 L312 150 L362 170 L400 178 ${wide ? 'L470 186 L550 190' : ''} V220 Z`;
  return `
  <svg class="mtn ${wide ? 'mtn-wide' : ''}" viewBox="${x0} 0 ${w} 220" preserveAspectRatio="xMidYMax slice" aria-hidden="${labels ? 'false' : 'true'}">
    <g class="stars">${stars}</g>
    <circle class="orb" cx="300" cy="62" r="17"/>
    <path class="ridge-far" d="${far}"/>
    <path class="ridge-mid" d="${mid}"/>
    <path class="peak" d="${peak}"/>
    <path class="snow" d="M178 74 L190 58 L206 78 L222 68 L232 80 L218 78 L206 88 L198 80 L190 88 L184 80 Z"/>
    ${bare ? '' : `<polyline class="trail" points="${TRAIL}"/>`}
    <g class="flag"><path d="M190 60 V44"/><path class="flag-cloth" d="M190 44 L201 48 L190 52 Z"/></g>
    ${bare ? '' : CAMPS.map(([x, y], i) => {
      const n = i + 1; const st = n < cur ? 'passed' : n === cur ? 'current' : 'ahead';
      const dot = `${st === 'current' && here ? `<circle class="pulse" cx="${x}" cy="${y}" r="5"/>` : ''}<circle class="camp camp-${st}" cx="${x}" cy="${y}" r="${st === 'current' ? 4.2 : 3.2}"/>`;
      const lab = labels || (st === 'current' && here)
        ? `<text class="camp-label ${st}" x="${x + (n % 2 ? -9 : 9)}" y="${y + 3.5}" text-anchor="${n % 2 ? 'end' : 'start'}">${LEVELS[i].roman}${labels ? ` · ${LEVELS[i].name}` : ` · you are here`}</text>` : '';
      return labels ? `<a href="#/level/${n}" aria-label="Level ${LEVELS[i].roman}, ${LEVELS[i].name}"><circle class="hit" cx="${x}" cy="${y}" r="14"/>${dot}${lab}</a>` : `${dot}${lab}`;
    }).join('')}
  </svg>`;
}

// A ridge line that fills up as the yearly goal does.
function ridge(done, target) {
  const p = pct(done, target); const id = `rc${uid += 1}`;
  const d = 'M0 44 L14 38 L26 40 L40 30 L52 33 L66 22 L80 27 L94 16 L108 20 L122 11 L136 15 L150 7 L164 10 L178 4 L190 8 L200 2 V48 H0 Z';
  return `<svg class="ridge" viewBox="0 0 200 48" preserveAspectRatio="none" role="img" aria-label="${done} of ${target}">
    <clipPath id="${id}"><rect width="${p * 2}" height="48"/></clipPath>
    <path class="ridge-bg" d="${d}"/><path class="ridge-fg" d="${d}" clip-path="url(#${id})"/>
    <line class="ridge-mark" x1="${p * 2}" x2="${p * 2}" y1="0" y2="48"/>
  </svg>`;
}

// The week between two circle meetings, one segment a day.
function weekStrip() {
  const set = S.items.set ? parseDay(S.items.set) : today();
  const t = today(); const m = nextMeeting(t);
  const until = dayDiff(t, m);
  const segs = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(set); d.setDate(d.getDate() + i + 1);
    const diff = dayDiff(d, t);
    return `<span class="seg ${diff > 0 ? 'past' : diff === 0 ? 'now' : ''}"><i></i>${fmt(d, { weekday: 'narrow' })}</span>`;
  }).join('');
  const where = isVirtual() ? ' · on video' : '';
  const when = until === 0 ? `Circle meets tonight, 7 PM${where}` : until === 1 ? `Circle meets tomorrow, 7 PM${where}` : `Circle meets in ${until} days · ${fmt(m, { weekday: 'long' })} 7 PM${where}`;
  return `<div class="week">${segs}</div><p class="caption">${when}</p>`;
}

// The year as a wheel of twelve monthly themes.
function wheel() {
  const cx = 130; const cy = 130; const R = 118; const r = 84; const mi = monthIdx();
  const pt = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`;
  const arcs = MONTHS.map(([m], i) => {
    const a0 = ((i * 30 - 90 + 1.6) * Math.PI) / 180; const a1 = (((i + 1) * 30 - 90 - 1.6) * Math.PI) / 180;
    const am = (a0 + a1) / 2; const g = S.monthly[i];
    const st = i === mi ? 'now' : i < mi ? (g.outcome || 'missed') : 'ahead';
    return `<g class="wm wm-${st}" data-act="month" data-i="${i}" role="button" aria-label="${m}: ${esc(g.goal || MONTHS[i][1])}">
      <path d="M${pt(R, a0)} A${R} ${R} 0 0 1 ${pt(R, a1)} L${pt(r, a1)} A${r} ${r} 0 0 0 ${pt(r, a0)} Z"/>
      <text x="${(cx + ((R + r) / 2) * Math.cos(am)).toFixed(1)}" y="${(cy + ((R + r) / 2) * Math.sin(am) + 4).toFixed(1)}" text-anchor="middle">${m[0]}</text>
    </g>`;
  }).join('');
  const [m, theme] = MONTHS[mi];
  return `<svg class="wheel" viewBox="0 0 260 260">${arcs}
    <text class="w-month" x="130" y="122" text-anchor="middle">${fmt(today(), { month: 'long' })}</text>
    <text class="w-theme" x="130" y="150" text-anchor="middle">${esc(theme)}</text>
  </svg>`;
}

// ---- Screens ----------------------------------------------------------------

// This week's AXEN Items: up to five promises, ticked off as the week goes, sealed at report time.
function pledgeCard({ full = false } = {}) {
  const list = S.items.list; const done = itemsReported();
  const fresh = justStamped; justStamped = false;
  return `
  <article class="card pledge ${done ? 'is-reported' : ''}">
    <p class="kicker">This week, I will · ${list.length} of ${MAX_ITEMS}</p>
    <ol class="pledges">${list.map((it, i) => `
      <li class="pl ${it.outcome ? `pl-${it.outcome}` : ''}">
        ${done ? '' : `<button class="pl-tick ${it.outcome === 'done' ? 'on' : ''}" data-act="item-tick" data-i="${i}" aria-pressed="${it.outcome === 'done'}" aria-label="Done: ${esc(it.text)}">${icon('check')}</button>`}
        <div class="pl-body"><p class="pl-text">${esc(it.text)}</p>
          ${it.carried ? '<p class="caption">Carried over</p>' : ''}
          ${it.outcome === 'done' && !done ? (it.shared ? '<p class="caption">Your circle knows.</p>' : `<button class="link pl-share" data-act="item-share" data-i="${i}">Tell your circle</button>`) : ''}
          ${it.note ? `<p class="note">“${esc(it.note)}”</p>` : ''}</div>
        ${done || (it.outcome && it.outcome !== 'done') ? `<span class="${done && fresh ? 'stamp-fresh' : ''}">${stampSmall(it.outcome)}</span>` : ''}
        ${full && !done ? `<button class="icon-btn pl-x" data-act="item-remove" data-i="${i}" aria-label="Remove">×</button>` : ''}
      </li>`).join('') || '<li class="caption">No promises yet. Add up to five things you’ll do this week.</li>'}</ol>
    ${!done && list.length < MAX_ITEMS ? `<button class="link pl-add" data-act="item-add">${icon('plus')} Add an action</button>` : ''}
    ${weekStrip()}
    ${done
      ? `<p class="caption pl-tally">${tallyText(list.map((it) => it.outcome))}</p>
         <button class="btn btn-ink" data-act="commit">${icon('plus')} Commit next week’s steps</button>`
      : `<button class="btn btn-ink" data-act="report" ${list.length ? '' : 'disabled'}>Report back</button>
         ${full ? '<p class="fine">An AXEN Item can’t fail. You do it, you flearn (fail and learn), or you foid (fail by avoiding). Every one is an outcome.</p>' : ''}`}
  </article>`;
}

function habitCard() {
  const { doneToday, streak } = habitState();
  return `
  <article class="card ritual ${doneToday ? 'is-done' : ''}">
    <a class="ritual-top" href="#/goal/habit">
      <p class="kicker">Five quiet minutes</p>
      <p class="serif-m">${esc(S.habit.text)}</p>
    </a>
    <div class="ritual-row">
      <div class="streak"><b>${streak}</b><span>day${streak === 1 ? '' : 's'}<br>in a row</span></div>
      ${doneToday
        ? `<span class="done-today">${icon('check')} Done today</span>`
        : `<button class="btn btn-red" data-act="zen">${icon('play')} Begin</button>`}
    </div>
    <div class="days">${habitDays(7).map((x) => `<span class="${x.on ? 'on' : ''} ${x.today ? 'today' : ''}">${fmt(x.d, { weekday: 'narrow' })}</span>`).join('')}</div>
  </article>`;
}

// Coming this week? Members come when they can, so it asks each week and assumes nothing.
function meetCard() {
  const r = rsvp(); const t = rsvpTally(); const role = myRole(); const c = myClub();
  const m = nextMeeting(today()); const days = dayDiff(today(), m);
  const when = days === 0 ? 'Tonight' : days === 1 ? 'Tomorrow' : fmt(m, { weekday: 'long' });
  const others = t.yes.filter((p) => !p.me);
  const rope = `<div class="rsvp-rope">${t.yes.slice(0, 6).map((p) => face(p)).join('')}<span class="caption">${t.yes.length} coming${t.open.length ? ` · ${t.open.length} ha${t.open.length === 1 ? 's' : 've'}n’t said` : ''}</span></div>`;
  const head = `<p class="kicker">${when} · 7 PM · ${host() === 'maya' ? 'you’re running it' : `${esc(first(byId(host())))} facilitates`}</p>`;
  if (!r.me) {
    return `
    <article class="card meetcard">
      ${head}
      <p class="serif-m">Will you be <em>there?</em></p>
      <div class="row2"><button class="btn btn-ink" data-act="rsvp-yes">I’ll be there</button><button class="btn btn-quiet" data-act="rsvp-no">Can’t make it</button></div>
      <p class="caption">Come when you can. ${others.length} ${others.length === 1 ? 'is' : 'are'} coming${others.some((p) => CIRCLE.some((c) => c.id === p.id)) ? `, including ${esc(names(others.filter((p) => CIRCLE.some((c) => c.id === p.id)).map((p) => p.id)))}` : ''}. Circles are made on the night.</p>
    </article>`;
  }
  if (r.me === 'yes') {
    return `
    <article class="card meetcard is-yes">
      ${head}
      <p class="serif-m">You’ll be <em>there.</em> <button class="link" data-act="rsvp-change">Change</button></p>
      ${rope}
      ${tonightBlock()}
      <div class="row2"><button class="btn btn-quiet" data-act="rsvp-cal">${icon('cal')} Calendar</button>${role === 'Scribe' ? `<a class="btn btn-quiet" href="#/scribe">${icon('edit')} Scribe sheet</a>` : ''}</div>
    </article>`;
  }
  return `
    <article class="card meetcard is-no">
      ${head}
      <p class="serif-m">Away <em>this time.</em> <button class="link" data-act="rsvp-change">Change</button></p>
      <p class="caption">${r.ahead ? `${icon('check')} Your AXEN Items were sent ahead.` : 'Your circle knows.'}${r.cover ? ` ${esc(first(byId(r.cover)))} is covering ${esc(r.coverRole || role)}.` : r.coverAsked ? ' Asked the circle to cover your role.' : ''}</p>
      ${r.ahead ? '' : '<button class="btn btn-quiet" data-act="rsvp-no">Send your Items ahead</button>'}
      ${rope}
    </article>`;
}

// Tonight's rope team, once the circles are set.
function tonightBlock() {
  const c = myNight(); const role = myRole();
  if (!c) return '<p class="caption">Circles of 4–5 are made on the night from who’s coming.</p>';
  const others = c.people.filter((id) => id !== 'maya');
  return `
    <div class="tonight">
      <p class="kicker">Tonight · Circle ${c.i + 1}</p>
      <p class="serif-s">With ${esc(names(others))}.${role ? ` You’re the <em>${esc(role)}.</em>` : ''}</p>
      <a class="btn btn-ink" href="#/meeting">${icon('play')} Open circle sharing</a>
    </div>`;
}

// The rope team: tonight's circle once it's set, otherwise the circle from the last meeting.
const ropeIds = () => { const c = myNight(); return c ? c.people.filter((id) => id !== 'maya') : CIRCLE.map((p) => p.id); };
function ropeTeam() {
  const c = myClub(); const virt = isVirtual(); const team = ropeIds().map(byId);
  return `
  <section class="rope">
    <div class="meet">
      <span class="meet-where">${icon(virt ? 'video' : 'pin')}<span><b>${virt ? 'On video' : esc(c.place)}</b>${esc(circleWhen(c))}</span></span>
      ${virt ? `<button class="btn btn-red meet-btn" data-act="video">Join call</button>` : `<button class="btn btn-quiet meet-btn" data-act="map">Map</button>`}
    </div>
    <div class="rope-line">
      ${face({ name: S.member.name, photo: S.member.photo }, 'face-me')}
      ${team.map((c) => `<button data-act="member" data-id="${c.id}" aria-label="${esc(c.name)}">${face(c)}</button>`).join('')}
    </div>
    <ul class="rope-list">${team.map((c) => `
      <li><button data-act="member" data-id="${c.id}">
        <span class="rl-name">${esc(c.name.split(' ')[0])}</span>
        <span class="rl-item">${esc(itemsShort(c.items || []) || 'First meeting')}</span>
        ${minis(c.last)}
      </button></li>`).join('')}</ul>
    ${threadLink()}
  </section>`;
}

function todayScreen() {
  const t = today(); const L = level(); const y = S.yearly; const mi = monthIdx(); const mo = MONTHS[mi];
  const pr = PRINCIPLES[Math.floor((t - new Date(t.getFullYear(), 0, 0)) / 864e5) % 10];
  return {
    tab: 'today', hero: true, wide: true,
    body: `
    <header class="hero sky-${sky()}">
      <div class="hero-top">
        <span class="wordmark" role="img" aria-label="AXEN"></span>
        <a class="hero-me" href="#/profile">${face({ name: S.member.name, photo: S.member.photo })}</a>
      </div>
      <p class="hero-date">${fmt(t, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <h1 class="hero-greet">${greeting()},<br><em>${esc(firstName())}.</em></h1>
      ${mountain({ wide: WIDE.matches })}
    </header>

    <div class="flow">
      <div class="cols"><div class="col">
      ${isLead() ? leadCard() : isStandin() ? standinCard() : ''}
      ${pledgeCard()}

      ${meetCard()}

      ${habitCard()}
      </div><div class="col">

      <a class="card climb" href="#/goal/yearly">
        <p class="kicker">The climb · ${t.getFullYear()}</p>
        <p class="serif-s">${esc(y.text)}</p>
        ${ridge(y.metric.done, y.metric.target)}
        <p class="caption"><b>${y.metric.done}</b> of ${y.metric.target} ${esc(y.metric.label.toLowerCase())} · ${daysLeftInYear()} days left</p>
      </a>

      <a class="card month" href="#/monthly">
        <p class="kicker">${fmt(t, { month: 'long' })} · ${mo[1]}</p>
        <p class="serif-s">${esc(S.monthly[mi].goal || 'Choose this month’s goal from your Life List.')}</p>
        <p class="caption">${mo[2]}</p>
      </a>

      ${clubGoalCard()}

      <h2 class="label">Your rope team · ${myNight() ? `tonight, Circle ${myNight().i + 1}` : 'from the last meeting'}</h2>
      ${ropeTeam()}
      </div></div>

      <figure class="principle">
        <blockquote>${pr[1]}</blockquote>
        <figcaption>Principle ${PRINCIPLES.indexOf(pr) + 1} · ${pr[0]}</figcaption>
      </figure>

      <p class="signoff">Action + the Zen of that action</p>
    </div>`,
  };
}

function pathScreen() {
  const mi = monthIdx(); const n = itemStats(); const { streak } = habitState();
  const nodes = [
    ['dream', '#/goal/dream', S.dream.text, 'The summit'],
    ['yearly', '#/goal/yearly', S.yearly.text, `${S.yearly.metric.done} of ${S.yearly.metric.target} ${S.yearly.metric.label.toLowerCase()}`],
    ['monthly', '#/monthly', S.monthly[mi].goal || 'Not chosen yet', `${MONTHS[mi][0]} · ${MONTHS[mi][1]}`],
    ['item', '#/goal/item', itemsShort(S.items.list.map((it) => it.text)) || 'None yet', itemsReported() ? tallyText(S.items.list.map((it) => it.outcome)) : `${S.items.list.length} this week · due at your next circle`],
    ['habit', '#/goal/habit', S.habit.text, `${streak} days in a row`],
  ];
  const record = S.history.slice().reverse().concat(S.items.list.filter((it) => it.outcome));
  return {
    tab: 'path', title: 'Your path', wide: true,
    body: `
    <section class="intro">
      <h1 class="display">Your path</h1>
      <p class="serif-lead">From dream to daily. Each step feeds the one above it.</p>
    </section>
    <div class="cols"><div class="col">
    <ol class="trailmap">${nodes.map(([k, href, text, meta], i) => `
      <li class="tm tm-${k}"><a href="${href}">
        <span class="tm-dot">${i === 0 ? icon('path') : ''}</span>
        <span class="tm-body">
          <span class="kicker">${GOAL_TYPES[k].label}</span>
          <span class="tm-text">${esc(text)}</span>
          <span class="caption">${esc(meta)}</span>
        </span>
        ${icon('right', 'chev')}
      </a></li>`).join('')}
    </ol>

    </div><div class="col">
    <h2 class="label">Your record</h2>
    <a class="card record" href="#/history">
      <div class="seals">${record.map((h) => `<span class="mini mini-${h.outcome}" title="${esc(h.text)}"></span>`).join('')}</div>
      <p class="caption"><b>${n.done}</b> done · <b>${n.flearn}</b> flearned · <b>${n.foid}</b> foided. Every one counts.</p>
    </a>

    <h2 class="label">The year in months</h2>
    <div class="card wheel-card">
      ${wheel()}
      <p class="serif-s center">${esc(S.monthly[mi].goal || 'Choose this month’s goal.')}</p>
      <p class="caption center">Tap a month to see or change it.</p>
    </div>
    </div></div>`,
  };
}

function yearlyScreen() {
  const y = S.yearly; const yr = today().getFullYear();
  const SM = { S: 'Specific', M: 'Measurable', A: 'Actionable', R: 'Result-driven', T: 'Time-bound' };
  const WO = { W: 'Wish', O1: 'Outcome', O2: 'Obstacle', P: 'Plan' };
  return {
    tab: 'path', title: 'The climb', back: '#/goals', wide: true, action: { href: '#/goal/yearly/edit', icon: 'edit', label: 'Edit worksheet' },
    body: `
    <section class="intro">
      <p class="kicker">Yearly AXEN Goal · ${yr}</p>
      <p class="serif-xl">${esc(y.text)}</p>
    </section>
    <div class="cols"><div class="col">
    <div class="card climb-big">
      <div class="big-num"><b>${y.metric.done}</b><span>of ${y.metric.target} ${esc(y.metric.label.toLowerCase())}</span></div>
      ${ridge(y.metric.done, y.metric.target)}
      <p class="caption">${daysLeftInYear()} days until December 31</p>
      <button class="btn btn-ink" data-act="log">${icon('plus')} Log a step</button>
    </div>

    <h2 class="label">The four tests</h2>
    <ul class="tests">
      <li>${icon('check')}Positive, present tense</li>
      <li>${icon('check')}SMART</li>
      <li>${icon('check')}An action in my control</li>
      <li>${icon('check')}Ends December 31</li>
    </ul>

    <h2 class="label">Defined · SMART</h2>
    <dl class="letters">${Object.entries(SM).map(([k, l]) => `<div><dt><b>${k}</b>${l}</dt><dd>${esc(y.smart[k])}</dd></div>`).join('')}</dl>

    </div><div class="col">
    <h2 class="label">Mapped · WOOP</h2>
    <dl class="letters">${Object.entries(WO).map(([k, l]) => `<div><dt><b>${k[0]}</b>${l}</dt><dd>${esc(y.woop[k])}</dd></div>`).join('')}</dl>

    <h2 class="label">Steps taken</h2>
    <ol class="log">${y.log.map((l) => `<li><time>${shortDate(l.date)}</time><span>${esc(l.text)}</span></li>`).join('')}</ol>

    <h2 class="label">Stuck? Find the break</h2>
    <div class="card steps">
      <p class="serif-s">No progress means one step is failing. Ask, in order:</p>
      <ol>
        <li><b>Situation</b> Is your environment in the way?</li>
        <li><b>Technique</b> Is the method working?</li>
        <li><b>Execute</b> Are you actually doing it?</li>
        <li><b>Product</b> Is the result on target and on pace?</li>
        <li><b>Study</b> What’s working, what isn’t? Loop back until refined.</li>
      </ol>
    </div>
    </div></div>`,
  };
}

function yearlyEditScreen() {
  const y = S.yearly;
  const f = (name, label, value, rows = 2) => `<label class="field"><span>${label}</span><textarea name="${name}" rows="${rows}">${esc(value)}</textarea></label>`;
  return {
    tab: 'path', title: 'WOOP + SMART', back: '#/goal/yearly',
    body: `
    <form class="form" data-form="yearly">
      <section class="intro"><h1 class="display">Map it, then define it</h1>
      <p class="serif-lead">Positive, present tense, and in your control.</p></section>
      <h2 class="label">WOOP</h2>
      ${f('W', 'Wish', y.woop.W)}${f('O1', 'Outcome', y.woop.O1)}${f('O2', 'Obstacle', y.woop.O2)}${f('P', 'Plan', y.woop.P)}
      <h2 class="label">SMART</h2>
      ${f('S', 'Specific', y.smart.S)}${f('M', 'Measurable', y.smart.M)}${f('A', 'Actionable', y.smart.A)}${f('R', 'Result-driven', y.smart.R)}${f('T', 'Time-bound', y.smart.T)}
      <h2 class="label">My SMART goal</h2>
      ${f('text', 'As I’ll recite it at every meeting', y.text, 3)}
      <div class="row2">
        <label class="field"><span>I count</span><input name="label" value="${esc(y.metric.label)}"></label>
        <label class="field"><span>Target</span><input name="target" type="number" min="1" value="${y.metric.target}"></label>
      </div>
      <button class="btn btn-ink" type="submit">Save</button>
    </form>`,
  };
}

// The record, a card per week.
function historyList(weeks) {
  return `<ol class="history">${weeks.map((w) => `
    <li class="h-week"><time>Week of ${shortDate(w.week)} · ${tallyText(w.items.map((h) => h.outcome))}</time>
      <ul class="wk-items">${w.items.map((h) => `
        <li><p class="h-text">${esc(h.text)}</p>${stampSmall(h.outcome)}${h.note ? `<p class="note">${esc(h.note)}</p>` : ''}</li>`).join('')}</ul>
    </li>`).join('')}</ol>`;
}

function itemScreen() {
  return {
    tab: 'path', title: 'AXEN Items', back: '#/goals',
    body: `
    <section class="intro"><p class="serif-lead">${GOAL_TYPES.item.what} Each one proactive, in your control, stated positively.</p></section>
    ${pledgeCard({ full: true })}
    <h2 class="label">Weeks before</h2>
    ${historyList(weeksOf(S.history).slice(0, 2))}
    <a class="btn btn-quiet" href="#/history">See every week</a>`,
  };
}

// Your climb: the record as hills of ink, private to the member.
function climbMini() {
  const c = climb();
  return c.weeks.length ? `<a class="card climb-card climb-mini-card" href="#/history">
      <p class="kicker">Your weeks · ${c.follow}% follow-through ›</p>
      ${climbSvg(c, { id: 'clm', mini: true })}
    </a>` : '';
}

function historyScreen() {
  const c = climb();
  const pill = (k, n, w) => `<span class="cl-pill cl-pill-${k}"><i></i>${n} ${w}</span>`;
  return {
    tab: 'path', title: 'Your record', back: '#/goals', wide: true,
    body: `
    <div class="cols"><div class="col">
    <section class="intro"><p class="kicker">Your climb · last ${c.weeks.length} weeks</p><h1 class="display">${c.follow}% follow-through</h1>
    <p class="serif-lead">${c.total} Items set. You acted on ${c.acted}, flearns included. Failure is where learning happens.</p></section>
    <div class="card climb-card">
      <p class="kicker">Your mountain · Items a week</p>
      ${climbSvg(c, { id: 'clh' })}
      <div class="cl-legend">${pill('done', c.done, 'done')}${pill('flearn', c.flearn, 'flearned')}${pill('foid', c.foid, 'foided')}</div>
    </div>
    <div class="numbers cl-numbers">
      <div><b>${c.streak}</b><span>Weeks in a row</span></div>
      ${c.best ? `<div><b>${c.best.done}/${c.best.n}</b><span>Best · ${esc(shortDate(c.best.week))}</span></div>` : ''}
      <div><b>${c.acted}</b><span>Acted on</span></div>
    </div>
    ${c.lesson ? `<h2 class="label">Your latest flearn</h2>
    <p class="serif-quote cl-quote">“${esc(c.lesson.text)}”</p><p class="caption">${esc(c.lesson.note)}</p>` : ''}
    ${c.stuck ? `<div class="card cl-stuck">
      <p class="kicker">Stuck</p>
      <p class="serif-m">${esc(c.stuck.text)}</p>
      <p class="caption">Foided ${c.stuck.weeks} weeks in a row${c.stuck.onList ? ', and it’s on your list again' : ''}. Make it smaller, or ask your rope team for help.</p>
      <div class="cl-chain" aria-hidden="true">${'<i></i>'.repeat(c.stuck.weeks)}</div>
      <a class="btn btn-quiet" href="#/thread">Ask your rope team</a>
    </div>` : ''}
    </div><div class="col">
    <h2 class="label">Week by week</h2>
    <p class="caption">Your Scribe records every AXEN Item. Only you see this page.</p>
    ${historyList(weeksOf(S.history))}
    </div></div>`,
  };
}

function habitScreen() {
  const { doneToday, streak } = habitState();
  return {
    tab: 'path', title: 'Daily', back: '#/goals', action: { act: 'edit-habit', icon: 'edit', label: 'Change habit' },
    body: `
    <section class="intro center">
      <p class="kicker">Five minutes. Every day.</p>
      <p class="serif-xl">${esc(S.habit.text)}</p>
    </section>
    <div class="streak-hero"><b>${streak}</b><span>days in a row</span></div>
    ${doneToday ? `<p class="done-today center">${icon('check')} Done today. See you tomorrow.</p>` : `<button class="btn btn-red btn-wide" data-act="zen">${icon('play')} Begin five quiet minutes</button>`}
    <h2 class="label">Four weeks</h2>
    <div class="grid28">${habitDays(28).map((x) => `<span class="${x.on ? 'on' : ''} ${x.today ? 'today' : ''}">${x.d.getDate()}</span>`).join('')}</div>`,
  };
}

function dreamScreen() {
  const m = S.member;
  return {
    tab: 'path', title: 'The summit', back: '#/goals',
    body: `
    <section class="intro center">
      <p class="kicker">My Dream</p>
      <p class="serif-xl">${esc(S.dream.text)}</p>
      <p class="caption">Write it. Share it. Break it into years.</p>
    </section>
    <ol class="ascent">${S.dream.years.slice().reverse().map(([yr, t], i, arr) => `
      <li class="${i === arr.length - 1 ? 'now' : ''}"><b>${yr}</b><span>${esc(t)}</span></li>`).join('')}
    </ol>
    <h2 class="label">Why · How · What</h2>
    <dl class="letters whw">
      <div><dt><b>Why</b></dt><dd>${esc(m.why)}</dd></div>
      <div><dt><b>How</b></dt><dd>${esc(m.how)}</dd></div>
      <div><dt><b>What</b></dt><dd>${esc(m.what)}</dd></div>
    </dl>`,
  };
}

function monthlyScreen() {
  const mi = monthIdx();
  return {
    tab: 'path', title: 'Months', back: '#/goals',
    body: `
    <div class="card wheel-card">${wheel()}</div>
    <ol class="months">${MONTHS.map(([m, theme, prompt], i) => {
      const g = S.monthly[i];
      return `<li class="${i === mi ? 'now' : ''} ${i < mi ? 'past' : ''}"><button data-act="month" data-i="${i}">
        <span class="m-name">${m}</span>
        <span class="m-body"><span class="kicker">${theme}</span><span class="m-goal">${esc(g.goal || prompt)}</span></span>
        ${i < mi || i === mi ? stampSmall(g.outcome) : ''}
      </button></li>`;
    }).join('')}</ol>`,
  };
}

let lifeFilter = 'all';
function lifeScreen() {
  const total = S.lifelist.length; const lived = lifeDone();
  const slots = Array.from({ length: Math.max(150, total) }, (_, i) => S.lifelist[i]);
  const list = S.lifelist.filter((x) => lifeFilter === 'all' || (lifeFilter === 'lived' ? x.done : !x.done));
  return {
    tab: 'life', title: 'Life List', wide: true, action: { act: 'add-life', icon: 'plus', label: 'Add a goal' },
    body: `
    <section class="intro">
      <h1 class="display">Life List</h1>
      <p class="serif-lead">150 things you want in life. Goals, not chores.</p>
    </section>
    <div class="cols"><div class="col col-sticky">
    <div class="card sky-card sky-night">
      <div class="constellation">${slots.map((x, i) => (x
        ? `<button class="star ${x.done ? 'lived' : 'written'}" data-act="life-open" data-id="${x.id}" aria-label="${i + 1}. ${esc(x.text)}"></button>`
        : `<button class="star empty" data-act="add-life" aria-label="Write goal ${i + 1}"></button>`)).join('')}</div>
      <div class="legend">
        <span><i class="lived"></i>${lived} lived</span>
        <span><i class="written"></i>${total - lived} ahead</span>
        <span><i class="empty"></i>${Math.max(0, 150 - total)} to dream up</span>
      </div>
      <p class="caption light">Dynamo wrote 256. Beat it and earn a burrito (or two tacos).</p>
    </div>
    </div><div class="col">
    <div class="tabs3" role="tablist">${[['all', 'All'], ['ahead', 'Ahead'], ['lived', 'Lived']].map(([k, l]) => `<button role="tab" aria-selected="${lifeFilter === k}" data-act="life-filter" data-f="${k}">${l}</button>`).join('')}</div>
    <ol class="life">${list.map((x) => `
      <li class="${x.done ? 'lived' : ''}">
        <button class="tick" data-act="life-toggle" data-id="${x.id}" aria-label="${x.done ? 'Mark not done' : 'Mark lived'}">${icon('check')}</button>
        <button class="life-row" data-act="life-open" data-id="${x.id}">
          <span class="life-n">${S.lifelist.indexOf(x) + 1}</span>
          <span class="life-t">${esc(x.text)}</span>
          <span class="life-c">${CATEGORIES[x.cat] || ''}</span>
        </button>
      </li>`).join('')}</ol>
    ${list.length ? '' : '<p class="caption center">Nothing here yet.</p>'}
    </div></div>`,
  };
}

function meScreen() {
  const m = S.member; const L = level(); const p = levelProgress(); const n = itemStats(); const { streak } = habitState();
  return {
    tab: 'me', title: 'Me', wide: true, action: { href: '#/profile/edit', icon: 'edit', label: 'Edit profile' },
    body: `
    <div class="cols"><div class="col">
    <section class="me-head">
      <div class="ring" style="--p:${p.done / p.total}">${face({ name: m.name, photo: m.photo }, 'face-xl')}</div>
      <h1 class="serif-xl">${esc(m.name)}</h1>
      <p class="caption">${esc(m.city)} · AXENite since ${fmt(m.since, { month: 'long', year: 'numeric' })}</p>
    </section>

    <div class="card sky-card sky-${sky()} levels-card">
      <p class="kicker light">Level ${L.roman} · ${L.name} · ${p.done} of ${p.total} milestones</p>
      ${mountain({ labels: true })}
    </div>
    <p class="serif-quote">“Five minutes to chop down a tree? I’d spend the first two and a half sharpening my axe.”<span>The Woodsman</span></p>

    <div class="numbers">
      <div><b>${S.lifelist.length}</b><span>Life List</span></div>
      <div><b>${m.meetingsAttended}</b><span>Meetings</span></div>
      <div><b>${n.done + n.flearn}</b><span>Steps</span></div>
      <div><b>${streak}</b><span>Day streak</span></div>
    </div>
    ${climbMini()}

    </div><div class="col">
    <h2 class="label">My Dream</h2>
    <p class="serif-m">${esc(S.dream.text)}</p>
    <h2 class="label">My Why</h2>
    <p class="serif-m">${esc(m.why)}</p>
    <h2 class="label">Bio</h2>
    <p>${esc(m.bio)}</p>

    <h2 class="label">My last rope team · ${esc(shortDate(previousMeeting(today())))}</h2>
    <p class="caption">Circles change from week to week. At the last meeting you shared with these four.</p>
    <ul class="team">${CIRCLE.map((c) => `
      <li><button data-act="member" data-id="${c.id}">${face(c)}
        <span><b>${esc(c.name)}</b><span class="caption">${isVirtual() ? `${esc(c.vcity)} · ` : ''}${esc(c.dream)}</span></span>
        <span class="lvl">${LEVELS[c.level - 1].roman}</span>
      </button></li>`).join('')}</ul>

    <dl class="facts">
      <div><dt>Personality</dt><dd>${esc(m.type)} · ${esc(m.typeName)}</dd></div>
      <div><dt>Club</dt><dd>${esc(myClub().name)} · ${isVirtual() ? 'Virtual, on video' : `In person, ${esc(myClub().place)}`} · ${esc(circleWhen(myClub()))} · Facilitator: ${esc(facilitator(myClub()).name)}</dd></div>
      <div><dt>Roles served</dt><dd>${Object.entries(m.roles).map(([r, c]) => `${r} ×${c}`).join(', ')}</dd></div>
      <div><dt>Accountability Buddies</dt><dd class="muted">${icon('lock')} Opens at Level III</dd></div>
    </dl>
    <button class="btn btn-quiet sign-out" data-act="sign-out">Sign out</button>
    </div></div>`,
  };
}

function meEditScreen() {
  const m = S.member;
  const f = (name, label, value, rows = 0) => `<label class="field"><span>${label}</span>${rows ? `<textarea name="${name}" rows="${rows}">${esc(value)}</textarea>` : `<input name="${name}" value="${esc(value)}">`}</label>`;
  return {
    tab: 'me', title: 'Edit', back: '#/profile',
    body: `
    <form class="form" data-form="profile">
      ${f('name', 'Name', m.name)}${f('city', 'City', m.city)}${f('bio', 'Bio', m.bio, 3)}
      ${f('dream', 'My Dream', S.dream.text, 2)}${f('why', 'Why', m.why, 2)}${f('how', 'How', m.how, 2)}${f('what', 'What', m.what, 2)}
      <div class="row2">${f('type', 'Personality type', m.type)}${f('typeName', 'Type name', m.typeName)}</div>
      <button class="btn btn-ink" type="submit">Save</button>
    </form>`,
  };
}

function levelScreen(n) {
  const L = LEVELS[n - 1]; if (!L) return null;
  const cur = S.levels.current;
  return {
    tab: 'me', title: `Level ${L.roman}`, back: '#/profile', wide: true,
    body: `
    <div class="cols"><div class="col">
    <section class="intro level-intro ${n > cur ? 'ahead' : ''}">
      <span class="roman">${L.roman}</span>
      <h1 class="display">${L.name}</h1>
      <p class="serif-lead">${L.tag}</p>
    </section>
    <figure class="principle left"><blockquote>${esc(L.quote[0])}</blockquote><figcaption>${esc(L.quote[1])}</figcaption></figure>
    ${n > cur ? `<p class="notice">${icon('lock')} Pass Level ${LEVELS[cur - 1].roman}’s gate, ${LEVELS[cur - 1].gate}, to begin.</p>` : ''}
    </div><div class="col">
    <ol class="milestones">${L.milestones.map((ms, i) => {
      const done = n < cur || S.levels.done.includes(`${n}-${i}`);
      return `<li class="${done ? 'done' : ''} ${ms.gate ? 'gate' : ''}">
        ${n === cur ? `<button class="tick" data-act="ms" data-k="${n}-${i}" aria-label="${done ? 'Mark not done' : 'Mark done'}">${icon('check')}</button>` : `<span class="tick">${done ? icon('check') : ''}</span>`}
        <div>
          <p class="ms-name">${esc(ms.name)}${ms.gate ? '<span class="gate-seal">Gate</span>' : ''}</p>
          ${ms.about ? `<p>${esc(ms.about)}</p>` : ''}
          ${ms.watch ? `<p class="ms-k"><b>Watch</b>${esc(ms.watch)}</p>` : ''}
          ${ms.source ? `<p class="ms-k"><b>Read</b>${esc(ms.source)}</p>` : ''}
          <p class="ms-k"><b>Do</b>${esc(ms.do)}</p>
        </div>
      </li>`;
    }).join('')}</ol>
    ${n === cur && n < 5 && gateDone(n) ? `<button class="btn btn-red btn-wide" data-act="level-up">Climb to Level ${LEVELS[n].roman} · ${LEVELS[n].name}</button>` : ''}
    </div></div>`,
  };
}

// ---- Circle thread and Ask the club (demo) -----------------------------------

const ROLE_TAG = (id) => (facilitators().includes(id) ? 'Facilitator' : roleOf(id)[0] || '');
function circleNav(k) {
  const items = [['thread', '#/thread', 'Thread'], ['messages', '#/messages', 'Messages'], ['ask', '#/ask', 'Ask'], ...(isLead() ? [['lead', '#/lead', 'Facilitator']] : isStandin() ? [['lead', '#/lead', 'Stepping in']] : [])];
  const n = { thread: unread(), messages: chatUnreadTotal() };
  return `<nav class="tabs3 subnav" aria-label="Circle">${items.map(([key, href, label]) => `<a href="${href}" ${key === k ? 'aria-current="page"' : ''}>${label}${key !== k && n[key] ? ` <span class="count">${n[key]}</span>` : ''}</a>`).join('')}</nav>`;
}
function threadLink() {
  const p = threadPosts().find((x) => x.who !== 'maya'); const n = unread();
  return `
    <a class="rope-thread" href="#/thread">
      ${icon('chat')}<span><b>Circle thread${n ? ` · <em>${n} new</em>` : ''}</b>${p ? `${esc(person(p.who).name.split(' ')[0])}: ${esc(p.text)}` : ''}</span>${icon('right', 'chev')}
    </a>`;
}

function postHtml(p) {
  const who = person(p.who); const k = POST_KINDS[p.kind]; const tag = ROLE_TAG(p.who); const mine5 = social().fived.includes(p.pid);
  return `
  <li class="card post post-${p.kind} ${p.at > social().seen && p.who !== 'maya' ? 'is-new' : ''}">
    <div class="post-top">${face(who)}
      <div><b>${esc(who.name)}${who.me ? ' (you)' : ''}</b><span class="caption">${tag ? `${tag} · ` : ''}${ago(p.at)}</span></div>
      <button class="icon-btn" data-act="post-more" data-id="${p.pid}" aria-label="More">${icon('more')}</button>
    </div>
    ${k.label ? `<p class="kicker post-kind">${k.emoji} ${k.label}</p>` : ''}
    <p class="post-text">${esc(p.text)}</p>
    ${p.replies.length ? `<ul class="replies">${p.replies.map((r) => { const rw = person(r.who); return `<li>${face(rw)}<p><b>${esc(rw.name.split(' ')[0])}</b> ${esc(r.text)}</p></li>`; }).join('')}</ul>` : ''}
    <div class="post-foot">
      <button class="post-btn ${mine5 ? 'on' : ''}" data-act="post-five" data-id="${p.pid}" aria-pressed="${mine5}">🙌 ${p.fives ? `<b>${p.fives}</b>` : 'High five'}</button>
      <button class="post-btn" data-act="post-reply" data-id="${p.pid}">${icon('chat')} Reply</button>
    </div>
  </li>`;
}

function threadScreen() {
  const c = myClub(); const virt = isVirtual();
  return {
    tab: 'circle', title: 'Circle', wide: true,
    after: () => setTimeout(markSeen, 1500),
    body: `
    <section class="intro"><p class="kicker">Your circle this week · just your rope team</p><h1 class="serif-xl">Between <em>meetings.</em></h1></section>
    ${circleNav('thread')}
    ${cols(`
      <form class="card composer" data-form="post">
        <div class="composer-top">${face({ name: S.member.name, photo: S.member.photo })}<textarea name="text" rows="2" required placeholder="Share an update with your rope team…"></textarea></div>
        <div class="kinds">${[['msg', 'Message'], ['done', '✅ Done early'], ['stuck', '🆘 Need a push']].map(([k, l], i) => `<label class="kind"><input type="radio" name="kind" value="${k}" ${i === 0 ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
        <button class="btn btn-ink" type="submit">${icon('send')} Post</button>
      </form>
      <ul class="posts">${threadPosts().map(postHtml).join('')}</ul>
      <p class="caption center">Only your rope team from the last meeting sees this thread. A new one starts with each meeting’s circle. Tap ··· on a post to report it or mute someone.</p>
    `, `<div class="wide-only">
      <h2 class="label">This week, they will</h2>
      <ul class="rope-list">${CIRCLE.map((m) => `
        <li><button data-act="member" data-id="${m.id}"><span class="rl-name">${esc(m.name.split(' ')[0])}</span><span class="rl-item">${esc(itemsShort(m.items))}</span>${minis(m.last)}</button></li>`).join('')}</ul>
      <div class="meet card"><span class="meet-where">${icon(virt ? 'video' : 'pin')}<span><b>${virt ? 'On video' : esc(c.place)}</b>${esc(circleWhen(c))}</span></span></div>
    </div>`)}`,
  };
}

// All of AXEN (the AXEN tab): this month's AXEN goal and AXEN wins, across every club.
const fmtN = (n) => n.toLocaleString('en-US');
const cbar = (pct) => `<div class="cbar" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span></div>`;

function clubGoalCard() {
  const g = clubGoal();
  return `
      <article class="card club-card">
        <p class="kicker">All of AXEN · ${g.month[1]}</p>
        <p class="serif-s">${esc(g.text)}</p>
        ${cbar(g.pct)}
        <p class="caption"><b>${fmtN(g.total)}</b> of ${fmtN(g.target)} ${esc(g.unit)} · ${fmtN(g.people)} members${g.joined ? ` · you’re in${g.mine ? `, added ${fmtN(g.mine)}` : ''}` : ''}</p>
        <p class="caption">${esc(g.how)}</p>
        <div class="club-acts">
          ${g.joined ? `<button class="btn btn-ink" data-act="club-log">${icon('plus')} Log what you did</button>` : `<button class="btn btn-red" data-act="club-join">I’m in</button>`}
          <a class="link" href="#/club">AXEN wins ›</a>
        </div>
      </article>`;
}

function winHtml(w) {
  const p = w.who ? person(w.who) : { name: w.name, initials: true };
  const where = w.mine ? 'You' : w.who ? myClub().name : w.where;
  const on = club().fived.includes(w.wid);
  return `
  <li class="card win win-${w.kind}">
    <div class="post-top">${face(p)}<div><b>${esc(p.name)}</b><span class="caption">${esc(where)} · ${ago(w.at)}</span></div></div>
    <p class="kicker win-kind">${WIN_KINDS[w.kind]}</p>
    <p class="post-text serif-m">${esc(w.text)}</p>
    <div class="post-foot">
      ${w.mine ? `<span class="post-btn">🙌 <b>${w.fives}</b></span><button class="post-btn" data-act="win-remove" data-id="${w.wid}">Remove</button>`
        : `<button class="post-btn ${on ? 'on' : ''}" data-act="win-five" data-id="${w.wid}" aria-pressed="${on}">🙌 <b>${w.fives}</b> ${on ? 'You high-fived' : 'High five'}</button>`}
    </div>
  </li>`;
}

function clubScreen() {
  const g = clubGoal();
  return {
    tab: 'today', title: 'All of AXEN', back: '#/', wide: true,
    body: `
    <section class="intro"><p class="kicker">${fmt(today(), { month: 'long' })} · ${g.month[1]}</p><h1 class="serif-xl">All of us, <em>together.</em></h1></section>
    ${cols(`
      <div class="card club-goal">
        <p class="kicker">This month’s AXEN goal · every club together</p>
        <p class="serif-l">${esc(g.text)}</p>
        <div class="club-num"><b>${fmtN(g.total)}</b><span>of ${fmtN(g.target)} ${esc(g.unit)}</span></div>
        ${cbar(g.pct)}
        <p class="caption">${g.pct}% · ${fmtN(g.people)} members taking part. ${esc(g.how)}</p>
        ${g.joined
          ? `<p class="club-mine">${icon('check')} You’re in${g.mine ? ` · you added <b>${fmtN(g.mine)}</b>` : ''}</p>
             <button class="btn btn-red" data-act="club-log">${icon('plus')} Log what you did</button>`
          : `<button class="btn btn-red" data-act="club-join">I’m in</button>`}
      </div>
      <h2 class="label">Latest from AXEN</h2>
      <ul class="club-log">${g.log.slice(0, 5).map((l) => `
        <li>${face(l.me ? { name: S.member.name, photo: S.member.photo } : { name: l.name, initials: true })}<p><b>${l.me ? 'You' : esc(l.name)}</b> added ${fmtN(l.n)} ${esc(g.unit)}${l.where ? ` <span class="caption">· ${esc(l.where)}</span>` : ''}${l.note ? `<span class="note">“${esc(l.note)}”</span>` : ''}</p><time class="caption">${ago(l.at)}</time></li>`).join('')}</ul>
    `, `
      <div class="wins-head"><h2 class="label">AXEN wins</h2><button class="btn btn-quiet" data-act="win-share">${icon('plus')} Share a win</button></div>
      <p class="caption wins-note">Big moments members chose to share with all of AXEN. No comments, just high fives.</p>
      <ul class="wins">${winsList().map(winHtml).join('')}</ul>
      <p class="caption center">Demo: these people and totals are made up.</p>
    `)}`,
  };
}

// Messages: a deliberately simple chat. Text only, no notifications, deleted after 90 days.
const firstOf = (p) => p.name.split(' ')[0];

function messagesScreen() {
  const X = chats();
  return {
    tab: 'circle', title: 'Messages',
    body: `
    <section class="intro"><p class="kicker">Simple chat</p><h1 class="serif-xl">Just <em>talk.</em></h1></section>
    ${circleNav('messages')}
    <p class="caption chat-rules">Text only, no notifications. Messages are deleted after ${CHAT_DAYS} days. For photos, calls and alerts, switch a chat to WhatsApp.</p>
    <ul class="convos">${chatList().map((c) => { const w = chatWith(c); const last = chatLast(c); const n = chatUnread(c); return `
      <li><a class="convo ${n ? 'is-unread' : ''}" href="#/chat/${c.cid}">${face(w)}
        <div class="convo-body"><b>${esc(w.name)}</b><span class="caption">${c.blocked ? 'Blocked' : c.wa.me && c.wa.them ? `${icon('phone')} On WhatsApp too` : c.origin === 'ask' ? 'From Ask for help' : esc(w.where)}</span>
          <p>${last ? `${last.from === 'me' ? 'You: ' : ''}${esc(last.text)}` : 'Say hi.'}</p></div>
        <span class="convo-meta">${last ? ago(last.at) : ''}${n ? `<span class="count">${n}</span>` : ''}</span>
      </a></li>`; }).join('')}</ul>
    <button class="btn btn-quiet" data-act="chat-new">${icon('plus')} New message</button>
    <p class="caption center">You can message anyone in your club, and anyone whose help offer you accepted (or who accepted yours).</p>
    <h2 class="label">Your WhatsApp number</h2>
    <div class="card my-number">
      ${X.myNumber ? `<p class="serif-m">${esc(X.myNumber)}</p><p class="caption">Saved for switching chats to WhatsApp. People only see it in a chat where you both chose to share.</p>
        <button class="btn btn-quiet" data-act="forget-number">Forget my number</button>`
      : '<p class="caption">Not saved. You only give it when you switch a chat to WhatsApp, and only that person sees it.</p>'}
    </div>`,
  };
}

function waBanner(c) {
  const fn = firstOf(chatWith(c));
  if (c.blocked) return '';
  if (c.wa.me && c.wa.them) return `
    <div class="wa wa-on"><div><b>You’re both on WhatsApp</b><span>${esc(fn)}: ${esc(c.theirNumber)}</span></div>
      <button class="btn btn-wa" data-act="wa-open" data-id="${c.cid}">${icon('phone')} Chat on WhatsApp</button></div>`;
  if (c.wa.them) return `
    <div class="wa"><div><b>${esc(fn)} wants to switch to WhatsApp</b><span>Share your number too and you’ll both get a Chat on WhatsApp button.</span></div>
      <div class="row2"><button class="btn btn-quiet" data-act="wa-decline" data-id="${c.cid}">Not now</button><button class="btn btn-wa" data-act="wa-share" data-id="${c.cid}">Share mine too</button></div></div>`;
  if (c.wa.me) return `
    <div class="wa"><div><b>Waiting for ${esc(fn)}</b><span>When ${esc(fn)} shares theirs, you’ll both get a Chat on WhatsApp button.</span></div>
      <button class="btn btn-quiet" data-act="wa-cancel" data-id="${c.cid}">Take it back</button></div>`;
  return `<button class="wa-link" data-act="wa-share" data-id="${c.cid}">${icon('phone')} Switch to WhatsApp</button>`;
}

function chatScreen(cid) {
  const c = chatGet(cid); if (!c) return null;
  const w = chatWith(c); const fn = firstOf(w);
  return {
    tab: 'circle', title: w.name, back: '#/messages', action: { act: 'chat-more', icon: 'more', label: 'More' },
    after: () => { chatRead(cid); window.scrollTo(0, document.body.scrollHeight); },
    body: `
    <div class="chat">
      <div class="chat-head">${face(w)}<div><b>${esc(w.name)}</b><span class="caption">${esc(w.where)}</span></div></div>
      ${c.about ? `<p class="chat-about"><span class="kicker">From Ask for help</span>“${esc(c.about)}”</p>` : ''}
      ${waBanner(c)}
      <ol class="msgs">${c.msgs.map((m) => (m.from === 'sys'
        ? `<li class="msg-sys">${esc(m.text)}</li>`
        : `<li class="msg msg-${m.from}"><p>${esc(m.text)}</p><time>${ago(m.at)}</time></li>`)).join('') || `<li class="msg-sys">Say hi to ${esc(fn)}.</li>`}</ol>
      ${c.blocked
        ? `<div class="chat-blocked"><p>You blocked ${esc(fn)}. They can’t message you, and they aren’t told.</p><button class="btn btn-quiet" data-act="chat-unblock" data-id="${c.cid}">Unblock</button></div>`
        : `<form class="chat-compose" data-form="chat" data-cid="${c.cid}"><input name="text" maxlength="1000" autocomplete="off" required placeholder="Message ${esc(fn)}" aria-label="Message"><button class="btn btn-ink" type="submit" aria-label="Send">${icon('send')}</button></form>
           <p class="caption center">Text only · no notifications · deleted after ${CHAT_DAYS} days</p>`}
    </div>`,
  };
}

// Ask for help: your club, people in your area (South Florida for Maya), or all of AXEN.
let askFilter = 'club';
const askList = () => clubAsks().filter((a) => askFilter === 'all' || (askFilter === 'near' ? isNear(a) : a.club));

function askHtml(a) {
  const match = askMatches(a); const helped = social().helped.includes(a.aid);
  return `
  <li class="card ask ${match.length ? 'is-match' : ''}">
    <div class="post-top">${face({ name: a.name })}<div><b>${esc(a.name)}</b><span class="caption">${esc(askWhere(a))} · ${ago(a.at)}</span></div></div>
    <p class="kicker">${esc(a.tag)}</p>
    <p class="post-text serif-m">${esc(a.text)}</p>
    ${match.length ? `<p class="match">You know this: ${match.map(esc).join(', ')}</p>` : ''}
    <div class="post-foot">
      <span class="caption">${a.offers ? `${a.offers} offer${a.offers === 1 ? '' : 's'} so far` : 'No offers yet'}</span>
      <button class="btn ${helped ? 'btn-quiet' : match.length ? 'btn-red' : 'btn-quiet'}" data-act="ask-help" data-id="${a.aid}" ${helped ? 'disabled' : ''}>${helped ? `${icon('check')} Offered` : `${icon('hand')} I can help`}</button>
    </div>
  </li>`;
}

function askScreen() {
  const mine = myAsks(); const X = social();
  return {
    tab: 'circle', title: 'Ask for help', wide: true,
    body: `
    <section class="intro"><p class="kicker">Your club, your area, all of AXEN</p><h1 class="serif-xl">Ask for <em>help.</em></h1></section>
    ${circleNav('ask')}
    ${cols(`
      <p class="serif-lead ask-lead">Stuck on something for your goal? Ask, and people who can help will offer. You chat once you accept.</p>
      <button class="btn btn-ink" data-act="ask-new">${icon('plus')} Ask for help</button>
      ${mine.length ? `<h2 class="label">Your asks</h2>${mine.map((a) => `
        <div class="card ask ask-mine">
          <p class="kicker">You asked · ${ago(a.at)} · ${esc(a.tag)} · ${esc(askScopeText(a.scope || 'all'))}</p>
          <p class="post-text serif-m">${esc(a.text)}</p>
          ${a.offers.length ? `<ul class="offers">${a.offers.map((o, i) => `
            <li>${face({ name: o.name })}<div><b>${esc(o.name)}</b><span class="caption">${esc(o.where)}</span><p class="note">“${esc(o.text)}”</p></div>
              ${a.accepted.includes(i) ? `<span class="chatting">${icon('check')} Chatting</span>` : `<button class="btn btn-red" data-act="ask-accept" data-id="${a.aid}" data-i="${i}">Accept</button>`}</li>`).join('')}</ul>`
            : '<p class="caption">No offers yet. We’ll let you know when someone offers.</p>'}
          <button class="btn btn-quiet" data-act="ask-solve" data-id="${a.aid}">${icon('check')} Solved: close this ask</button>
        </div>`).join('')}` : ''}
      <h2 class="label">You can help with</h2>
      <div class="skills">${X.skills.map((k) => `<span class="skill">${esc(k)}</span>`).join('')}<button class="skill skill-add" data-act="skills-edit">${icon('edit')} Edit</button></div>
      <p class="caption">Asks that need these skills are marked for you.</p>
    `, `
      <h2 class="label">Asks</h2>
      <div class="tabs3 ask-filter" role="tablist">
        <button role="tab" aria-selected="${askFilter === 'club'}" data-act="ask-filter" data-k="club">My club</button>
        <button role="tab" aria-selected="${askFilter === 'near'}" data-act="ask-filter" data-k="near">Near me</button>
        <button role="tab" aria-selected="${askFilter === 'all'}" data-act="ask-filter" data-k="all">All of AXEN</button>
      </div>
      <p class="caption ask-area">${{ club: `From people in ${esc(myClub().name)}. You might see them Tuesday.`, near: `From AXEN members in ${esc(myArea())}, where you live.`, all: 'From AXEN members in every club, in person and virtual.' }[askFilter]}</p>
      <ul class="asks">${askList().map(askHtml).join('') || `<li class="caption ask-none">Nothing here yet. Try another filter, or ask something yourself.</li>`}</ul>
      <p class="caption center">Demo: these people and asks are made up.</p>
    `)}`,
  };
}

// ---- Facilitator tools (demo: "View as: Facilitator" or "Stand-in") -----------

const first = (p) => (p ? p.name.split(/\s+/)[0] : '');
const agoText = (d) => { const n = dayDiff(parseDay(d), today()); return n <= 0 ? 'today' : n === 1 ? 'yesterday' : `${n} days ago`; };
const attDots = (id) => `<span class="att" aria-label="Attendance, last 6 meetings">${(lead().attendance[id] || []).map((x) => `<i class="${x ? 'on' : ''}"></i>`).join('') || '<small>New: no meetings yet</small>'}</span>`;
const whenWord = () => { const t = today(); const m = nextMeeting(t); const d = dayDiff(t, m); return d === 0 ? 'Tonight' : d === 1 ? 'Tomorrow' : fmt(m, { weekday: 'long' }); };
const names = (ids) => { const n = ids.map((id) => first(byId(id))); return n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`; };
function leadTodo() { const L = lead(); return isLead() ? L.requests.length + L.gates.length + needsCheckIn().filter((p) => !L.nudged.includes(p.id)).length : 0; }

function leadCard() {
  const n = leadTodo(); const X = night();
  return `
  <a class="card lead-card" href="#/lead">
    <p class="kicker">${icon('users')} ${isLead() ? `You facilitate ${esc(myClub().name)}` : 'You’re stepping in'}</p>
    <p class="serif-m">${host() === 'maya' ? `You’re running <em>${esc(whenWord().toLowerCase() === 'tonight' ? 'tonight' : whenWord())}.</em>` : `${esc(first(byId(host())))} is running <em>${esc(whenWord())}.</em>`}</p>
    <p class="caption">${rsvpTally().yes.length} coming · ${X.confirmed ? `${nightCircles().length} circles set` : 'circles not made yet'}${n ? ` · ${n} thing${n === 1 ? '' : 's'} need you` : ''}</p>
  </a>`;
}
function standinCard() {
  const X = standin();
  if (X.accepted && night().done) return `<div class="card lead-card"><p class="kicker">${icon('check')} You stepped in</p><p class="serif-m">Thank you for <em>leading.</em></p><p class="caption">It counts toward Level V: Lead an AXEN.</p></div>`;
  if (X.accepted) return leadCard();
  if (X.declined) return `<div class="card lead-card"><p class="kicker">Stepping in</p><p class="caption">You told Barry not this time. No problem. <button class="link" data-act="standin-yes">Actually, I can</button></p></div>`;
  return `
  <div class="card lead-card standin-ask">
    <p class="kicker">${icon('users')} Barry asked you</p>
    <p class="serif-m">Can you step in and run <em>${esc(whenWord())}’s</em> meeting?</p>
    <p class="caption">You’d get that night’s tools: who’s coming, making circles, and running the Opening and Goal call. It counts toward Level V: Lead an AXEN.</p>
    <div class="row2"><button class="btn btn-ink" data-act="standin-yes">Yes, I’ll run it</button><button class="btn btn-quiet" data-act="standin-no">Not this time</button></div>
  </div>`;
}

// Who's coming, for whoever runs the meeting.
function rsvpList() {
  const t = rsvpTally();
  const row = (p, k) => { const r = rsvpOf(p.id); return `
    <li class="rsvp-${k}">${face(p)}<span><b>${esc(p.me ? 'You' : first(p))}</b>${k === 'no' && (r.why || (r.out || []).length || r.ahead) ? `<small>${esc(r.why || '')}${(r.out || []).length || r.ahead ? ' Items sent ahead.' : ''}</small>` : ''}</span>
      <em>${k === 'no' ? 'Away' : 'Hasn’t said'}</em></li>`; };
  return `
    <div class="rsvp-rope">${t.yes.slice(0, 7).map((p) => face(p)).join('')}<span class="caption">${t.yes.length} coming</span></div>
    <ul class="rsvp-list">${t.no.map((p) => row(p, 'no')).join('')}${t.open.map((p) => row(p, 'open')).join('')}</ul>`;
}

function leadScreen() {
  if (!isLead() && !isStandin()) return null;
  const L = lead(); const c = myClub(); const virt = isVirtual(); const people = roster();
  const tally = rsvpTally(); const X = night(); const h = byId(host());
  const intro = (k, title, sub) => `<section class="intro"><p class="kicker">${k}</p><h1 class="display">${title}</h1><p class="serif-lead">${sub}</p></section>`;
  if (isStandin() && !canRun()) {
    return { tab: 'circle', title: 'Stepping in', body: `${intro('Stepping in', esc(whenWord()), `${esc(c.name)} · ${esc(circleWhen(c))}`)}${circleNav('lead')}${standinCard()}` };
  }
  const runCard = `
    <div class="card lead-meet">
      <p class="kicker">Next meeting · ${esc(whenWord())}, 7 PM</p>
      <p class="serif-xl">${h.me ? 'You’re <em>running it.</em>' : `${esc(first(h))} is <em>running it.</em>`}</p>
      <p class="kicker rsvp-k">${tally.yes.length} coming · ${tally.no.length} away · ${tally.open.length} ha${tally.open.length === 1 ? 's' : 've'}n’t said</p>
      ${rsvpList()}
      ${tally.open.length ? `<button class="btn btn-quiet" data-act="rsvp-remind" ${rsvp().reminded ? 'disabled' : ''}>${rsvp().reminded ? `${icon('check')} Reminder sent` : `${icon('send')} Remind ${esc(names(tally.open.map((p) => p.id)))}`}</button>` : ''}
      <a class="btn btn-red" href="#/circles">${icon('users')} ${X.confirmed ? `Tonight’s circles · ${nightCircles().length} set` : 'Make tonight’s circles'}</a>
      <a class="btn btn-quiet" href="#/night">${icon('play')} Run the night</a>
      ${L.meetings[0] ? `<p class="caption center">Last meeting: ${L.meetings[0].here} of ${L.meetings[0].of} there, in ${L.meetings[0].circles || 3} circles.</p>` : ''}
    </div>`;
  if (isStandin()) {
    return {
      tab: 'circle', title: 'Stepping in', wide: true,
      body: `${intro('You’re stepping in', esc(whenWord()), `${esc(c.name)} · ${virt ? 'On video' : esc(L.venue || c.place)}`)}${circleNav('lead')}
      ${cols(runCard, `<div class="card"><p class="kicker">Stepping in</p><p class="serif-s">Barry asked you to run this meeting. You have that night’s tools: who’s coming, circles and roles, and running the Opening and Goal call.</p>
        <p class="caption">Join requests, Level gate sign-offs and club settings stay with Barry. Your tools end when the meeting is over.</p></div>`)}`,
    };
  }
  const todo = [
    ...L.gates.map((g) => { const p = byId(g.id); const Lv = LEVELS[g.level - 1]; return `
      <div class="card todo">${face(p)}<div><b>Sign off ${esc(first(p))}’s gate</b><span class="caption">Finished Level ${Lv.roman}: ${esc(Lv.gate)}. This opens Level ${LEVELS[g.level].roman}.</span></div>
        <button class="btn btn-red" data-act="lead-signoff" data-id="${p.id}">Sign off</button></div>`; }),
    ...needsCheckIn().map((p) => { const done = L.nudged.includes(p.id); return `
      <div class="card todo">${face(p)}<div><b>Check in with ${esc(first(p))}</b><span class="caption">Missed the last 2 meetings.</span></div>
        <button class="btn ${done ? 'btn-quiet' : 'btn-ink'}" data-act="lead-nudge" data-id="${p.id}">${done ? `${icon('check')} Sent` : 'Nudge'}</button></div>`; }),
  ];
  return {
    tab: 'circle', title: 'Facilitator', wide: true,
    body: `
    ${intro('You facilitate', esc(c.name), `${virt ? 'On video' : esc(L.venue || c.place)} · ${esc(circleWhen(c))} · ${people.length} members`)}
    ${circleNav('lead')}
    ${cols(`${runCard}
      <h2 class="label">Join requests${L.requests.length ? ` <span class="count">${L.requests.length}</span>` : ''}</h2>
      ${L.requests.length ? L.requests.map((r) => `
        <div class="card request">
          <div class="request-top">${face({ name: r.name })}<div><b>${esc(r.name)}</b><span class="caption">${esc(virt ? r.vcity : r.city)} · asked ${agoText(r.asked)}</span></div></div>
          <p class="kicker">Their dream</p><p class="serif-m">${esc(r.dream)}</p>
          ${r.note ? `<p class="note">“${esc(r.note)}”</p>` : ''}
          <div class="row2"><button class="btn btn-quiet" data-act="lead-decline" data-id="${r.rid}">Decline</button><button class="btn btn-ink" data-act="lead-approve" data-id="${r.rid}">${icon('check')} Approve</button></div>
        </div>`).join('') : '<p class="caption">No requests right now. Share your club code to invite someone.</p>'}

      <h2 class="label">Needs you</h2>
      ${todo.length ? todo.join('') : '<p class="caption">All caught up.</p>'}
    `, `
      <h2 class="label">Facilitators</h2>
      <ul class="team">${facilitators().map((id) => { const p = byId(id); const tag = id === 'barry' ? 'Founder' : p.me ? 'Co-founder (you)' : 'Co-Facilitator'; return `
        <li><div class="team-row">${face(p)}<span><b>${esc(p.name)}</b><span class="caption">${tag}</span></span>
          ${L.cofacs.includes(id) ? `<button class="link" data-act="cofac-remove" data-id="${id}">Remove</button>` : ''}</div></li>`; }).join('')}</ul>
      ${L.stepIn ? `<p class="caption">${icon('check')} You asked ${esc(first(byId(L.stepIn)))} to step in ${esc(whenWord())}.</p>` : ''}
      <div class="row2"><button class="btn btn-quiet" data-act="cofac-add">${icon('plus')} Co-Facilitator</button><button class="btn btn-quiet" data-act="stepin-ask">${icon('users')} Step in</button></div>
      <p class="caption">A co-Facilitator can do everything you can, for as long as you choose. Someone stepping in gets one night’s tools.</p>

      <h2 class="label">Members · attendance</h2>
      <ul class="team">${people.map((p) => `
        <li>${p.me ? '<a class="team-row" href="#/profile">' : `<button data-act="member" data-id="${p.id}">`}${face(p)}
          <span><b>${esc(p.name)}${p.me ? ' (you)' : ''}${p.fresh ? ' <span class="new">New</span>' : ''}</b>${attDots(p.id)}</span>
          <span class="lvl">${LEVELS[p.level - 1].roman}</span>
        ${p.me ? '</a>' : '</button>'}</li>`).join('')}</ul>

      <h2 class="label">Invite</h2>
      <div class="card invite">
        <p class="kicker">Club code</p>
        <p class="code-big">${esc(leadCode())}</p>
        <p class="caption">Give this to someone you’ve met. It lets them join without sending a request.</p>
        <div class="row2"><button class="btn btn-ink" data-act="lead-copy">${icon('copy')} Copy</button><button class="btn btn-quiet" data-act="lead-newcode">New code</button></div>
      </div>

      <h2 class="label">Club settings</h2>
      <dl class="facts lead-facts">
        <div><dt>${virt ? 'Video link' : 'Where'}</dt><dd>${esc(virt ? L.link : (L.venue || c.place))}</dd></div>
        <div><dt>When</dt><dd>${esc(circleWhen(c))}</dd></div>
        <div><dt>Members</dt><dd>${people.length}</dd></div>
      </dl>
      <div class="row2"><button class="btn btn-quiet" data-act="lead-settings">${icon('edit')} Edit</button><button class="btn btn-quiet" data-act="lead-message">${icon('send')} Message all</button></div>
    `)}`,
  };
}

// Tonight's circles: suggested from who's coming until confirmed; tap to move people or change roles.
function circlesScreen() {
  if (!canRun()) return null;
  const X = night(); const cs = nightCircles(); const coming = comingIds();
  const placed = new Set(cs.flatMap((c) => c.people));
  const notIn = roster().filter((p) => !placed.has(p.id));
  const card = (c) => `
    <div class="card ncircle ${c.people.includes('maya') ? 'is-mine' : ''}">
      <div class="ncircle-top"><p class="circ-name">Circle ${c.i + 1}</p><span class="caption">${c.people.length} on the rope${c.people.includes('maya') ? ' · yours' : ''}</span></div>
      <ul class="ncircle-people">${c.people.map((id) => { const p = byId(id); const r = Object.keys(c.roles).find((k) => c.roles[k] === id); return `
        <li><button data-act="circle-move" data-id="${id}">${face(p)}<span><b>${esc(p.me ? 'You' : p.name)}${p.fresh ? ' <span class="new">New</span>' : ''}</b>${r ? `<small>${r}</small>` : ''}</span></button></li>`; }).join('')}</ul>
      <div class="ncircle-roles">${ROLES.map((r) => `<button data-act="night-role" data-i="${c.i}" data-role="${r}"><small>${r}</small><b>${esc(first(byId(c.roles[r])) || 'Pick')}</b></button>`).join('')}</div>
    </div>`;
  const half = Math.ceil(cs.length / 2);
  return {
    tab: 'circle', title: 'Tonight’s circles', back: '#/lead', wide: true,
    body: `
    <section class="intro">
      <p class="kicker">${esc(whenWord())} · ${coming.length} coming</p>
      <h1 class="display">Tonight’s circles</h1>
      <p class="serif-lead">${X.confirmed ? 'Set. Tap a person to move them, or a role to change who has it.' : 'Suggested from who’s coming: last week’s circles where they fit, with new and returning people spread out. Roles go to whoever has done them least.'}</p>
    </section>
    ${cols(cs.slice(0, half).map(card).join('') || '<p class="caption">Nobody has said yes yet.</p>', `${cs.slice(half).map(card).join('')}
      ${X.confirmed
        ? `<p class="caption scribe-done">${icon('check')} Circles set. Everyone sees their circle and role.</p><button class="btn btn-quiet" data-act="circles-remake">Start over from who’s coming</button>`
        : `<button class="btn btn-red" data-act="circles-confirm">${icon('check')} Confirm circles</button><p class="caption">Everyone sees their circle and role once you confirm. You can still change them at the door.</p>`}
      <button class="btn btn-quiet" data-act="walkin">${icon('plus')} Add someone who turned up</button>
      ${notIn.length ? `<h2 class="label">Not in a circle tonight</h2><p class="caption">${notIn.map((p) => `${esc(p.me ? 'You' : first(p))} (${rsvpOf(p.id).a === 'no' ? 'away' : 'hasn’t said'})`).join(' · ')}</p>` : ''}`)}`,
  };
}

// Run the night: the Opening and the Goal call around circle sharing (the handbook's 90 minutes).
const OPENING = [
  ['ann', 'Announcements', () => `This month’s theme is ${MONTHS[monthIdx()][1]}. AXEN goal: ${clubGoal().text}`],
  ['mission', 'Someone reads the mission aloud', () => pickLine('mission', 'reads the mission')],
  ['intros', 'Everyone introduces themselves', () => '“I’m ___ and I am going to ___.” Plus one: Life List # is…, This week I proudly failed at…, or This month I am going to…'],
];
const GOALCALL = [
  ['leverage', 'Leverage', () => 'Who needs a connection? Ask the room who can help.'],
  ['wins', 'Wins', () => 'Members share accomplishments. High fives all round.'],
  ['close', 'Close', () => pickLine('close', 'says “See you on the mountaintop!”')],
];
function pickLine(k, what) {
  const id = (night().picks || {})[k];
  return `${id ? `<b>${esc(first(byId(id)))}</b> ${what}. ` : ''}<button class="link" data-act="night-pick" data-k="${k}">${id ? 'Pick again' : 'Pick someone'}</button>`;
}
function nightScreen() {
  if (!canRun()) return null;
  const X = night(); const cs = nightCircles(); const mine = myNight();
  const list = (items, l) => `<ul class="night-list">${items.map(([k, title, desc]) => { const on = X[l].includes(k); return `
    <li class="${on ? 'on' : ''}"><button class="tick" data-act="night-check" data-l="${l}" data-k="${k}" aria-pressed="${on}" aria-label="Done">${icon('check')}</button><div><b>${title}</b><p class="caption">${desc()}</p></div></li>`; }).join('')}</ul>`;
  return {
    tab: 'circle', title: 'Run the night', back: '#/lead', wide: true,
    body: `
    <section class="intro">
      <p class="kicker">${esc(whenWord())} · ${rsvpTally().yes.length} coming · ${cs.length} circles</p>
      <h1 class="display">Run the night</h1>
      <p class="serif-lead">Ninety minutes, three parts.</p>
    </section>
    ${cols(`
      <h2 class="label">Opening · 0–15</h2>
      ${list(OPENING, 'opening')}
      <h2 class="label">Circle sharing · 15–75</h2>
      <div class="card">
        <p class="serif-m">${X.confirmed ? `${cs.length} circles <em>set.</em>` : 'Circles not <em>set yet.</em>'}</p>
        <p class="caption">Split into circles of 4–5. Each one runs itself: the Time Keeper keeps the clock, the Scribe records Items, the Accountability Caller reads last week’s.</p>
        <a class="btn ${X.confirmed ? 'btn-quiet' : 'btn-red'}" href="#/circles">${icon('users')} ${X.confirmed ? 'See circles' : 'Make circles'}</a>
        ${mine ? `<a class="btn btn-ink" href="#/meeting">${icon('play')} Open your circle (Circle ${mine.i + 1})</a>` : ''}
      </div>
    `, `
      <h2 class="label">Goal call · 75–90</h2>
      ${list(GOALCALL, 'goalcall')}
      ${X.done
        ? `<p class="caption scribe-done">${icon('check')} Meeting saved. See you on the mountaintop!</p>`
        : `<button class="btn btn-red" data-act="night-end">End the night</button><p class="caption center">Saves who came. Each circle’s Scribe posts their Items.</p>`}
    `)}`,
  };
}

// Meeting mode: report back, one person at a time.
// The Time Keeper's clock: one turn each (8–12 minutes), with a knock at 2 minutes left.
let clock = { left: null, iv: null };
function stopClock() { clearInterval(clock.iv); clock = { left: null, iv: null }; }
const turnSecs = () => (MTG ? MTG.turn : 10) * 60;
const clockLeft = () => (clock.left ?? turnSecs());
const clockText = () => { const l = clockLeft(); return l > 0 ? `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}` : 'Time'; };
const clockPhase = () => { const l = clockLeft(); return l <= 0 ? 'over' : l <= 120 ? 'knock' : ''; };
const CLOCK_CUE = { '': 'Open · Share · Commit. Knock at 2 minutes left.', knock: 'Knock knock: 2 minutes left. Time to commit next week’s steps.', over: 'Time. Move on once they’ve committed.' };
function clockPaint() {
  const card = $('.mtg-timer'); if (!card) return;
  const ph = clockPhase();
  card.classList.toggle('knock', ph === 'knock'); card.classList.toggle('over', ph === 'over');
  $('#clock').textContent = clockText(); $('#clock-cue').textContent = CLOCK_CUE[ph];
  $('#clock-bar').style.width = `${pct(turnSecs() - clockLeft(), turnSecs())}%`;
  const b = $('#clock-btn'); if (b) b.textContent = clock.iv ? 'Pause' : clockLeft() <= 0 ? 'Done' : clock.left !== null ? 'Resume' : 'Start';
}
const AGENDA = `<ol class="agenda" aria-label="The 90-minute meeting">
  <li>Opening<small>0–15</small></li><li class="now">Circle sharing<small>15–75</small></li><li>Goal call<small>75–90</small></li></ol>`;

function meetingScreen() {
  if (!MTG && !myNight()) return null;
  if (!MTG) mtgStart();
  const n = MTG.people.length; const i = MTG.i;
  const steps = `<div class="mtg-steps">${MTG.people.map((id, j) => `<span class="${j < i ? 'done' : j === i ? 'now' : ''}"></span>`).join('')}<span class="${i >= n ? 'now' : ''}"></span></div>`;
  if (i >= n) {
    const s = mtgSummary();
    return {
      tab: 'circle', title: 'Wrap-up', back: canRun() ? '#/night' : '#/',
      body: `${steps}
      <section class="intro center"><p class="kicker">Meeting wrap-up</p><h1 class="serif-xl">Nice <em>work.</em></h1><p class="caption">${s.here} of ${n} on the rope tonight.</p><p class="caption">Next: the Goal call. Leverage, wins, and the close: <em>“See you on the mountaintop!”</em></p></section>
      <div class="numbers mtg-numbers"><div><b>${s.done}</b><span>Done</span></div><div><b>${s.flearn}</b><span>Flearned</span></div><div><b>${s.foid}</b><span>Foided</span></div></div>
      <h2 class="label">Next week, they will</h2>
      <ol class="history">${MTG.people.map((id) => { const p = byId(id); return `
        <li class="h-week"><time>${esc(p.name)}${MTG.here[id] ? '' : ' · away'}${(MTG.out[id] || []).some(Boolean) ? ` · ${tallyText(MTG.out[id])}` : ''}</time>
          <ul class="wk-items">${(MTG.next[id] || []).filter((t) => t.trim()).map((t) => `<li><p class="h-text">${esc(t)}</p></li>`).join('') || '<li><p class="caption">Not set yet</p></li>'}</ul></li>`; }).join('')}</ol>
      <button class="btn btn-red" data-act="mtg-save">Seal the meeting</button>
      <button class="btn btn-quiet" data-act="mtg-prev">Back</button>`,
    };
  }
  const id = MTG.people[i]; const p = byId(id); const here = MTG.here[id];
  const tk = byId(MTG.roles['Time Keeper']); const sc = byId(MTG.roles.Scribe);
  const nxt = i < n - 1 ? byId(MTG.people[i + 1]) : null;
  return {
    tab: 'circle', title: 'Circle sharing', back: canRun() ? '#/night' : '#/',
    after: clockPaint,
    body: `${AGENDA}${steps}
    <section class="mtg-person">
      <p class="kicker">Report back · ${i + 1} of ${n}</p>
      ${face(p, 'face-xl')}
      <h1 class="serif-xl">${esc(p.name)}${p.me ? ' <em>(you)</em>' : ''}</h1>
      <button class="here ${here ? 'is-here' : ''}" data-act="mtg-here">${here ? `${icon('check')} Here` : 'Away · tap if here'}</button>
    </section>
    <div class="card pledge mtg-item">
      <p class="kicker">Last week, ${esc(first(p))} said${MTG.ahead[id] ? ' · sent ahead' : ''}</p>
      ${p.items.length ? `<p class="caption">How did each go? · Scribe: ${esc(first(sc))}</p>
      <ol class="report-items">${p.items.map((t, j) => `<li><p class="serif-s">${esc(t)}</p>${outPick(`mtg-out-${j}`, (MTG.out[id] || [])[j], `data-mtg-out="${j}"`)}</li>`).join('')}</ol>`
        : '<p class="pledge-text">Nothing yet: this is their first meeting.</p>'}
    </div>
    <div class="field mtg-next"><span>Next week, ${esc(first(p))} will… (up to ${MAX_ITEMS})</span>${nextFields(MTG.next[id] || [], 'mtg')}</div>
    <div class="card mtg-timer">
      <div class="mtg-timer-top">
        <div><p class="kicker">Time Keeper · ${esc(first(tk))}</p><b class="mtg-clock" id="clock">${clockText()}</b></div>
        <button class="btn btn-quiet" id="clock-btn" data-act="mtg-clock">Start</button>
      </div>
      <div class="mtg-bar" style="--knock:${pct(turnSecs() - 120, turnSecs())}%"><span id="clock-bar"></span></div>
      <p class="caption mtg-cue" id="clock-cue">${CLOCK_CUE['']}</p>
      <div class="mtg-turn"><span>Each turn</span><button class="icon-btn" data-act="mtg-turn" data-d="-1" aria-label="Shorter" ${MTG.turn <= 8 ? 'disabled' : ''}>−</button><b>${MTG.turn} min</b><button class="icon-btn" data-act="mtg-turn" data-d="1" aria-label="Longer" ${MTG.turn >= 12 ? 'disabled' : ''}>+</button></div>
    </div>
    <div class="row2 mtg-nav">
      <button class="btn btn-quiet" data-act="mtg-prev" ${i === 0 ? 'disabled' : ''}>Back</button>
      <button class="btn btn-ink" data-act="mtg-next">${nxt ? `Next: ${esc(first(nxt))}` : 'Wrap up'}</button>
    </div>`,
  };
}

// The Scribe sheet: record each person's result, notes and next step as they share,
// then post them to the circle thread (the handbook: the Scribe "records and posts them").
function scribeRowHtml(p) {
  const r = scribeRow(p.id); const a = rsvpOf(p.id).a;
  return `
  <div class="card scribe-row ${a === 'no' ? 'is-away' : ''}">
    <div class="scribe-who">${face(p)}<div><b>${esc(p.name)}${p.me ? ' (you)' : ''}</b><span class="caption">${a === 'no' ? `Away${r.ahead ? ' · sent their Items ahead' : ''}` : a === 'yes' ? 'Coming' : 'Hasn’t said'}</span></div></div>
    <p class="kicker">Last week</p>
    ${p.items.length ? `<ol class="report-items">${p.items.map((t, j) => `<li><p class="serif-s">${esc(t)}</p>${outPick(`sc-out-${p.id}-${j}`, r.out[j], `data-sc-out="${j}" data-id="${p.id}"`)}</li>`).join('')}</ol>` : '<p class="serif-s">First meeting: no Items yet.</p>'}
    <label class="field"><span>Notes: wins, obstacles, asks</span><textarea rows="2" data-sc="notes" data-id="${p.id}" placeholder="A line or two">${esc(r.notes)}</textarea></label>
    <div class="field"><span>Next week, ${p.me ? 'I' : esc(first(p))} will… (up to ${MAX_ITEMS})</span>${nextFields(r.next, 'sc', p.id, 'They say it aloud; you write it here')}</div>
  </div>`;
}
function scribeScreen() {
  const X = scribe(); const people = scribePeople().map(byId); const half = Math.ceil(people.length / 2);
  const m = nextMeeting(today()); const c = myNight(); const sc = c && byId(c.roles.Scribe);
  if (!c) {
    return { tab: 'circle', title: 'Scribe sheet', back: '#/', body: `<section class="intro"><p class="kicker">Scribe sheet</p><h1 class="display">Not yet</h1>
      <p class="serif-lead">Circles and roles are set on the night. Once yours is, your rope team shows up here.</p></section>` };
  }
  return {
    tab: 'circle', title: 'Scribe sheet', back: '#/', wide: true,
    body: `
    <section class="intro">
      <p class="kicker">${isScribe() ? 'You’re the Scribe' : `Scribe: ${esc(sc ? sc.name : '')}`} · Circle ${c.i + 1} · ${fmt(m, { weekday: 'long', month: 'short', day: 'numeric' })}</p>
      <h1 class="display">Scribe sheet</h1>
      <p class="serif-lead">As each person shares, write down how last week went and what comes next. Then post it to your circle.</p>
    </section>
    ${X.posted ? `<p class="caption scribe-done">${icon('check')} Posted to your circle. Changes? Post again.</p>` : ''}
    ${cols(people.slice(0, half).map(scribeRowHtml).join(''), `${people.slice(half).map(scribeRowHtml).join('')}
      <button class="btn btn-ink" data-act="scribe-post">${icon('send')} Post Items to the circle</button>
      <p class="caption center">Only your circle sees the thread. Your own next steps become your pledges.</p>`)}`,
  };
}

// ---- Welcome, sign in and sign up --------------------------------------------
// A demo: no email is sent. Any 6 digits work as the code.

function welcomeScreen() {
  return {
    auth: true,
    body: `
    <section class="welcome">
      <div class="welcome-sky hero sky-${sky()}">
        <span class="wordmark" role="img" aria-label="AXEN"></span>
        <p class="kicker light">A get things done kind of club</p>
        <h1 class="welcome-line">See you on the <em>mountaintop.</em></h1>
        ${mountain({ wide: WIDE.matches, bare: true })}
      </div>
      <div class="welcome-ground">
        <p class="serif-lead">Write the goals that matter. Report back every week. Climb with your circle.</p>
        <a class="btn btn-red" href="#/signup">Join AXEN</a>
        <a class="btn btn-quiet" href="#/signin">I’m a member · Sign in</a>
        ${installBtn()}
        <p class="signoff">Action + the Zen of that action</p>
      </div>
    </section>`,
  };
}

const authPage = (back, inner) => `
  <section class="auth">
    <a class="bar-btn auth-back" href="${back}" aria-label="Back">${icon('back')}</a>
    <span class="auth-seal">${MARK}</span>
    ${inner}
  </section>`;

function signinScreen() {
  return {
    auth: true,
    body: authPage('#/welcome', `
      <p class="kicker">Sign in</p>
      <h1 class="serif-xl">Welcome <em>back.</em></h1>
      <p class="caption">Enter your email and we’ll send you a 6-digit code. No password to remember.</p>
      <form class="form" data-form="signin">
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com" value="${esc(pending()?.mode === 'signin' ? pending().email : '')}"></label>
        <button class="btn btn-ink" type="submit">${icon('mail')} Send me a code</button>
      </form>
      <p class="auth-switch">New to AXEN? <a href="#/signup">Join</a></p>`),
  };
}

function signupScreen() {
  const p = pending()?.mode === 'signup' ? pending() : {};
  return {
    auth: true,
    body: authPage('#/welcome', `
      <p class="kicker">Join AXEN</p>
      <h1 class="serif-xl">Begin the <em>climb.</em></h1>
      <p class="caption">Tell us who you are. We’ll email you a code to confirm it’s you.</p>
      <form class="form" data-form="signup">
        <label class="field"><span>Your name</span><input name="name" autocomplete="name" required placeholder="First and last name" value="${esc(p.name || '')}"></label>
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com" value="${esc(p.email || '')}"></label>
        <button class="btn btn-ink" type="submit">${icon('mail')} Send me a code</button>
      </form>
      <p class="auth-switch">Already a member? <a href="#/signin">Sign in</a></p>`),
  };
}

function codeScreen() {
  const p = pending() || {};
  const back = p.mode === 'signup' ? '#/signup' : '#/signin';
  return {
    auth: true,
    after: () => { wireCode($('#app'), codeEntered); resendTimer($('#resend')); },
    body: authPage(back, `
      <p class="kicker">Check your email</p>
      <h1 class="serif-xl">Enter your <em>code.</em></h1>
      <p class="caption">We sent a 6-digit code to <b>${esc(maskEmail(p.email || ''))}</b>. It works for 10 minutes.</p>
      <div class="code" role="group" aria-label="6-digit code">
        ${Array.from({ length: 6 }, (_, i) => `<input class="code-box" inputmode="numeric" pattern="[0-9]*" ${i === 0 ? 'autocomplete="one-time-code"' : 'autocomplete="off"'} aria-label="Digit ${i + 1}">`).join('')}
      </div>
      <p class="code-status" aria-live="polite">Demo: any 6 digits work.</p>
      <button class="btn btn-quiet" id="resend" data-act="resend">Send a new code</button>
      <p class="auth-switch"><a href="${back}">Use a different email</a></p>`),
  };
}

function codeEntered() {
  $('.code').classList.add('checking'); $('.code-status').textContent = 'Checking…';
  document.querySelectorAll('.code-box').forEach((b) => b.blur());
  setTimeout(() => {
    if (pending()?.mode === 'signup') { location.hash = '#/setup'; return; }
    signIn(); location.hash = '#/';
    seal('Welcome back', `Good to see you, ${firstName()}.`);
  }, 700);
}

function setupScreen() {
  const p = pending() || {};
  return {
    auth: true,
    body: authPage('#/signup', `
      <p class="kicker">Join AXEN · step 1 of 2</p>
      <h1 class="serif-xl">A little about <em>you.</em></h1>
      <p class="caption">Your circle will see this. You can change it any time.</p>
      <form class="form" data-form="setup">
        <label class="photo-pick">
          <input type="file" name="photo" accept="image/*">
          <span class="photo-ph">${icon('camera')}</span>
          <span class="photo-label">Add a photo</span>
        </label>
        <label class="field"><span>Your name</span><input name="name" autocomplete="name" required value="${esc(p.name || '')}"></label>
        <label class="field"><span>City</span><input name="city" autocomplete="address-level2" placeholder="Fort Lauderdale, FL" value="${esc(p.city || '')}"></label>
        <button class="btn btn-ink" type="submit">Next: find your club</button>
      </form>`),
  };
}

function circleCard(c) {
  const f = facilitator(c); const virt = c.kind === 'virtual';
  return `
  <li class="circ ${virt ? 'circ-virtual' : ''}">
    <p class="kicker">${virt ? `${icon('video')} Virtual · from anywhere` : `${icon('pin')} In person · ${esc(c.city)}`}</p>
    <p class="circ-name">${esc(c.name)}</p>
    <p class="circ-when">${esc(circleWhen(c))}</p>
    ${virt ? '' : `<p class="caption">${esc(c.place)}</p>`}
    <div class="circ-foot">
      ${face(f)}
      <span class="circ-fac"><b>${esc(f.name)}</b><br>Facilitator · ${c.members} members</span>
      <button class="btn btn-ink" data-act="ask-join" data-id="${c.id}">Ask to join</button>
    </div>
  </li>`;
}

let circleTab = 'person';
function circleScreen() {
  const p = pending() || {}; const city = p.city || '';
  const list = findClubs(circleTab, city); const near = circleTab === 'person';
  return {
    auth: true,
    body: authPage('#/setup', `
      <p class="kicker">Join AXEN · step 2 of 2</p>
      <h1 class="serif-xl">Find your <em>club.</em></h1>
      <p class="caption">An AXEN club meets every week. Come when you can: on the night you split into rope teams of 4–5 to report back and cheer each other on. Meet in person, or on video from anywhere.</p>
      <details class="code-shortcut">
        <summary>Have a club code from a Facilitator?</summary>
        <form class="inline-form" data-form="circle-code">
          <label class="field"><input name="code" required autocapitalize="characters" placeholder="e.g. FTL-AXEN" aria-label="Club code"></label>
          <button class="btn btn-ink" type="submit">Join</button>
        </form>
      </details>
      <div class="tabs3 tabs2" role="tablist">
        <button role="tab" aria-selected="${near}" data-act="circle-tab" data-k="person">Near me</button>
        <button role="tab" aria-selected="${!near}" data-act="circle-tab" data-k="virtual">Virtual</button>
      </div>
      ${near ? `
        <form class="inline-form" data-form="circle-city">
          <label class="field"><input name="city" value="${esc(city)}" placeholder="Your city" aria-label="Your city" autocomplete="address-level2"></label>
          <button class="btn btn-quiet" type="submit">Search</button>
        </form>
        ${list.length
          ? `<p class="caption">${city ? `${list.length} club${list.length === 1 ? '' : 's'} near ${esc(city)}` : 'Clubs that meet in person'}</p><ul class="circs">${list.map(circleCard).join('')}</ul>`
          : `<div class="card circ-empty">
              <p class="serif-m">No AXEN club in ${esc(city)} <em>yet.</em></p>
              <p class="caption">AXEN meets in person in a few cities so far. A virtual club works from anywhere.</p>
              <button class="btn btn-ink" data-act="circle-tab" data-k="virtual">${icon('video')} See virtual clubs</button>
              <button class="btn btn-quiet" data-act="notify-city">Tell me when AXEN comes to ${esc(city)}</button>
            </div>`}`
      : `<p class="caption">Anyone can join any virtual club, wherever you live. Rope teams meet in breakout rooms. Times are in your time zone (${esc(tzAbbr())}).</p>
         <ul class="circs">${list.map(circleCard).join('')}</ul>`}
      <p class="code-status">Demo: these clubs and places are made up.</p>`),
  };
}

function requestedScreen() {
  const p = pending() || {}; const c = CLUBS.find((x) => x.id === p.circle) || CLUBS[0]; const f = facilitator(c);
  const virt = c.kind === 'virtual';
  return {
    auth: true,
    body: authPage('#/circle', `
      <p class="kicker">${p.joined ? 'You’re in' : 'Request sent'}</p>
      <h1 class="serif-xl">${p.joined ? `Welcome to <em>${esc(c.name)}.</em>` : 'Almost <em>there.</em>'}</h1>
      <div class="req">
        ${face(f, 'face-xl')}
        <p class="caption">${p.joined
          ? `${esc(f.name)} facilitates ${esc(c.name)}. Your first meeting is ${esc(circleWhen(c))}. You’ll join a rope team on the night.`
          : `We sent your request to <b>${esc(f.name)}</b>, who facilitates ${esc(c.name)}. They’ll confirm your spot by email, usually within a day.`}</p>
      </div>
      <div class="card req-card">
        <p class="kicker">${virt ? `${icon('video')} Virtual` : `${icon('pin')} ${esc(c.city)}`}</p>
        <p class="circ-name">${esc(c.name)}</p>
        <p class="circ-when">${esc(circleWhen(c))}</p>
        <p class="caption">${virt ? 'Video call · join from anywhere' : esc(c.place)}</p>
      </div>
      ${p.joined ? '' : '<p class="serif-s center">While you wait, start your Life List and write your Dream.</p>'}
      <button class="btn btn-red" data-act="finish-signup">Start exploring</button>
      <p class="code-status">Demo: next you’ll see Maya’s sample account.</p>`),
  };
}

function route() {
  const [a, b, c] = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
  if (a === 'welcome') return welcomeScreen();
  if (a === 'signin') return signinScreen();
  if (a === 'signup') return signupScreen();
  if (a === 'code') return codeScreen();
  if (a === 'setup') return setupScreen();
  if (a === 'circle') return circleScreen();
  if (a === 'requested') return requestedScreen();
  if (!a) return todayScreen();
  if (a === 'goals') return pathScreen();
  if (a === 'goal' && b === 'yearly' && c === 'edit') return yearlyEditScreen();
  if (a === 'goal' && b === 'yearly') return yearlyScreen();
  if (a === 'goal' && b === 'item') return itemScreen();
  if (a === 'goal' && b === 'habit') return habitScreen();
  if (a === 'goal' && b === 'dream') return dreamScreen();
  if (a === 'monthly') return monthlyScreen();
  if (a === 'history') return historyScreen();
  if (a === 'life') return lifeScreen();
  if (a === 'profile' && b === 'edit') return meEditScreen();
  if (a === 'profile') return meScreen();
  if (a === 'level') return levelScreen(Number(b)) || todayScreen();
  if (a === 'lead') return leadScreen() || todayScreen();
  if (a === 'thread') return threadScreen();
  if (a === 'ask') return askScreen();
  if (a === 'messages') return messagesScreen();
  if (a === 'club') return clubScreen();
  if (a === 'chat') return chatScreen(b) || messagesScreen();
  if (a === 'meeting') return meetingScreen() || todayScreen();
  if (a === 'scribe') return scribeScreen();
  if (a === 'circles') return circlesScreen() || todayScreen();
  if (a === 'night') return nightScreen() || todayScreen();
  return todayScreen();
}

// ---- Rendering --------------------------------------------------------------

const TABS = [['today', '#/', 'Today'], ['path', '#/goals', 'Path'], ['life', '#/life', 'Life List'], ['circle', '#/thread', 'Circle'], ['me', '#/profile', 'Me']];
const tabs = () => TABS;
let justStamped = false;

function render({ keepScroll = false } = {}) {
  // Not signed in? Start at the welcome screen. Signed in? Skip the sign-in screens.
  const go = authRedirect(location.hash.replace(/^#\/?/, '').split('/')[0] || '');
  if (go !== null) history.replaceState(null, '', `#/${go}`);
  if (!location.hash.startsWith('#/meeting')) stopClock();
  const scr = route(); const y = window.scrollY;
  document.body.classList.toggle('is-auth', !!scr.auth);
  const bar = scr.hero ? '' : `
    <header class="bar">
      ${scr.back ? `<a class="bar-btn" href="${scr.back}" aria-label="Back">${icon('back')}</a>` : '<span class="bar-btn"></span>'}
      <span class="bar-title">${esc(scr.title || '')}</span>
      ${scr.action ? (scr.action.href
        ? `<a class="bar-btn" href="${scr.action.href}" aria-label="${scr.action.label}">${icon(scr.action.icon)}</a>`
        : `<button class="bar-btn" data-act="${scr.action.act}" aria-label="${scr.action.label}">${icon(scr.action.icon)}</button>`)
        : '<span class="bar-btn"></span>'}
    </header>`;
  $('#app').innerHTML = scr.auth ? scr.body : `${bar}<main class="page ${scr.hero ? 'page-hero' : ''} ${scr.wide ? 'is-wide' : ''}">${scr.body}</main>`;
  $('#tabs').innerHTML = `<a class="rail-logo" href="#/" aria-label="AXEN, Today">${MARK}</a>` + tabs().map(([k, href, label]) => `
    <a href="${href}" class="${scr.tab === k ? 'active' : ''}" ${scr.tab === k ? 'aria-current="page"' : ''}>${icon({ today: 'today', path: 'path', life: 'stars', me: 'me', circle: 'users' }[k])}${k === 'circle' && circleBadge() && scr.tab !== 'circle' ? `<i class="tab-badge">${circleBadge()}</i>` : ''}<span>${label}</span></a>`).join('');
  window.scrollTo(0, keepScroll ? y : 0);
  if (scr.after) scr.after();
  // On a phone the Circle tabs scroll sideways: keep the current one in view.
  const cur = $('.subnav [aria-current]'); if (cur) { const nav = cur.parentElement; nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2; }
}

// ---- Overlays ---------------------------------------------------------------

function sheet(html, onSubmit) {
  const root = $('#sheet-root');
  root.innerHTML = `<div class="scrim" data-act="close"></div>
    <div class="sheet" role="dialog" aria-modal="true"><span class="grip"></span>
      <button class="sheet-x" data-act="close" aria-label="Close">${icon('x')}</button>${html}</div>`;
  root.classList.add('open');
  const form = $('form', root);
  if (form && onSubmit) form.addEventListener('submit', (e) => { e.preventDefault(); onSubmit(new FormData(form)); });
}
function closeSheet() { const r = $('#sheet-root'); r.classList.remove('open'); r.innerHTML = ''; }

function toast(msg) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2600);
}

// The seal: a red stamp pressed onto the moment.
function seal(word, line = '') {
  const el = document.createElement('div'); el.className = 'seal-pop';
  el.innerHTML = `<div class="seal">${MARK}<b>${esc(word)}</b></div>${line ? `<p>${esc(line)}</p>` : ''}`;
  document.body.appendChild(el);
  if (navigator.vibrate) navigator.vibrate(18);
  setTimeout(() => el.classList.add('out'), 1500);
  setTimeout(() => el.remove(), 1900);
}

// Five quiet minutes: a breathing guide and a timer. Finishing marks the habit.
function zen() {
  const el = document.createElement('div'); el.className = `zen sky-${sky()}`;
  el.innerHTML = `
    <button class="zen-x" data-z="close" aria-label="Close">${icon('x')}</button>
    <p class="kicker light">Five quiet minutes</p>
    <p class="zen-habit">${esc(S.habit.text)}</p>
    <div class="breath"><span></span><b>Breathe in</b></div>
    <p class="zen-time">5:00</p>
    <button class="btn btn-glass" data-z="done">I’m done</button>`;
  document.body.appendChild(el);
  const t0 = Date.now(); const word = $('.breath b', el); const time = $('.zen-time', el);
  const tick = () => {
    const s = Math.floor((Date.now() - t0) / 1000); const left = Math.max(0, 300 - s);
    time.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    word.textContent = Math.floor(s / 4) % 2 ? 'Breathe out' : 'Breathe in';
    if (left === 0) finish();
  };
  const iv = setInterval(tick, 250);
  const close = () => { clearInterval(iv); el.classList.add('out'); setTimeout(() => el.remove(), 450); };
  function finish() {
    close();
    const { doneToday, streak } = habitState();
    if (!doneToday) { S.habit.streak = streak + 1; S.habit.lastDone = isoDay(today()); save(); }
    render({ keepScroll: true });
    seal('Done', `${S.habit.streak} days in a row`);
  }
  el.addEventListener('click', (e) => { const z = e.target.closest('[data-z]'); if (!z) return; if (z.dataset.z === 'close') close(); else finish(); });
}

// ---- Next week's Items: a list of up to MAX_ITEMS lines ---------------------------
// Circle sharing and the Scribe sheet keep the list as people type; forms read it on submit.
function nextSync(box) {
  const list = [...box.querySelectorAll('input[name="next"]')].map((x) => x.value);
  if (box.dataset.next === 'mtg' && MTG) MTG.next[MTG.people[MTG.i]] = list;
  if (box.dataset.next === 'sc') scribeSet(box.dataset.id, 'next', list);
}
function nextAdd(box, text = '') {
  const rows = box.querySelectorAll('.next-row'); if (rows.length >= MAX_ITEMS) return null;
  const row = rows[0].cloneNode(true); const input = row.querySelector('input'); input.value = text;
  box.insertBefore(row, box.querySelector('.next-more'));
  box.querySelector('.next-more').hidden = rows.length + 1 >= MAX_ITEMS;
  return input;
}
function nextMore(btn) { const box = btn.closest('.next-list'); const input = nextAdd(box); if (input) input.focus(); nextSync(box); }
function nextDrop(btn) {
  const box = btn.closest('.next-list'); const row = btn.closest('.next-row');
  if (box.querySelectorAll('.next-row').length > 1) row.remove(); else row.querySelector('input').value = '';
  box.querySelector('.next-more').hidden = false; nextSync(box);
}
// In a form: choosing Foided for an Item offers it for next week; changing your mind takes it back.
function carryInto(form, text, on) {
  const box = form && form.querySelector('.next-list'); if (!box) return;
  const inputs = [...box.querySelectorAll('input[name="next"]')]; const has = inputs.find((x) => x.value === text);
  if (on && !has) { const empty = inputs.find((x) => !x.value.trim()); if (empty) empty.value = text; else nextAdd(box, text); }
  if (!on && has) { if (inputs.length > 1) has.closest('.next-row').remove(); else has.value = ''; box.querySelector('.next-more').hidden = false; }
}

// ---- Actions ----------------------------------------------------------------

const SUGGEST = ['Write one section of my business plan', 'Bake for Saturday’s market and ask 5 customers for feedback', 'Ask one café owner what they wish they’d known'];

const ACTIONS = {
  close: closeSheet,

  // Report back: a seal (and an optional line) for each of this week's Items.
  report() {
    const list = S.items.list;
    sheet(`
      <form class="form">
        <p class="kicker">Report back</p>
        <h2 class="sheet-title">How did each one go?</h2>
        <p class="caption">Done: you did it. Flearned: it didn’t work, and you learned. Foided: you avoided it. Honest is better than perfect.</p>
        <ol class="report-items">${list.map((it, i) => `
          <li><p class="serif-s">${esc(it.text)}</p>${outPick(`out-${i}`, it.outcome, 'required')}
            <input name="note-${i}" maxlength="160" value="${esc(it.note)}" placeholder="A line for your circle (optional)"></li>`).join('')}</ol>
        <button class="btn btn-ink" type="submit">Seal them</button>
      </form>`, (fd) => {
      const outs = list.map((_, i) => String(fd.get(`out-${i}`) || ''));
      reportItems(outs, list.map((_, i) => String(fd.get(`note-${i}`) || '').trim()));
      closeSheet(); justStamped = true; render({ keepScroll: true });
      if (outs.every((o) => o === 'foid')) toast('Foided is still an outcome. Make next week’s steps smaller.');
      else seal('Sealed', tallyText(outs));
    });
  },

  // Next week's Items: foided ones are offered first (untick to drop them), then new ones.
  commit() {
    const carry = carryOver();
    sheet(`
      <form class="form">
        <p class="kicker">Commit</p>
        <h2 class="sheet-title">Next week, I will…</h2>
        <p class="caption">Up to ${MAX_ITEMS} steps. Each one in your control, stated positively. You’ll say them aloud in circle.</p>
        ${carry.length ? `<p class="kicker">Foided this week · carry over?</p>
          <div class="pick">${carry.map((t) => `<label class="pick-row"><input type="checkbox" name="carry" value="${esc(t)}" checked><span>${esc(t)}</span></label>`).join('')}</div>
          <p class="caption">Untick one to let it go and start fresh.</p>
          <p class="kicker">New steps</p>` : ''}
        <div class="field">${nextFields([], 'form', '', 'Write one section of my business plan')}</div>
        <div class="suggest">${SUGGEST.map((x) => `<button type="button" class="pill" data-act="suggest">${esc(x)}</button>`).join('')}</div>
        <button class="btn btn-ink" type="submit">I commit</button>
      </form>`, (fd) => {
      const texts = [...fd.getAll('carry'), ...fd.getAll('next')].map((t) => String(t).trim()).filter(Boolean);
      if (!texts.length) { toast('Add at least one step.'); return; }
      if (texts.length > MAX_ITEMS) { toast(`That’s ${texts.length}. Keep it to ${MAX_ITEMS} or fewer.`); return; }
      commitItems(texts); closeSheet(); render({ keepScroll: true });
      toast(`${texts.length} step${texts.length === 1 ? '' : 's'} committed. Your Scribe has them.`);
    });
  },
  'item-tick'(btn) {
    const on = tickItem(Number(btn.dataset.i)); render({ keepScroll: true });
    if (on) toast(itemsReported() ? 'All done. Well climbed.' : 'Done. Tell your circle if you like.');
  },
  'item-share'(btn) {
    const it = S.items.list[Number(btn.dataset.i)]; postAdd('done', `Done: ${it.text}`);
    it.shared = true; save(); render({ keepScroll: true }); toast('Posted to your circle.');
  },
  'item-add'() {
    sheet(`
      <form class="form">
        <p class="kicker">This week · ${S.items.list.length} of ${MAX_ITEMS}</p>
        <h2 class="sheet-title">Add a step</h2>
        <label class="field"><span>I will…</span><input name="text" maxlength="160" required placeholder="In your control, stated positively"></label>
        <button class="btn btn-ink" type="submit">Add it</button>
      </form>`, (fd) => {
      if (!addItem(String(fd.get('text') || '').trim())) { toast(`You can have up to ${MAX_ITEMS}.`); return; }
      closeSheet(); render({ keepScroll: true });
    });
  },
  'item-remove'(btn) {
    const it = S.items.list[Number(btn.dataset.i)];
    if (!confirm(`Remove “${it.text}” from this week?`)) return;
    removeItem(Number(btn.dataset.i)); render({ keepScroll: true });
  },
  'next-more'(btn) { nextMore(btn); },
  'next-x'(btn) { nextDrop(btn); },

  suggest(btn) {
    const box = $('#sheet-root .next-list'); const empty = [...box.querySelectorAll('input[name="next"]')].find((x) => !x.value.trim());
    const input = empty || nextAdd(box); if (!input) { toast(`That’s ${MAX_ITEMS} already.`); return; }
    input.value = btn.textContent; input.focus();
  },

  zen,

  'edit-habit'() {
    sheet(`
      <form class="form">
        <p class="kicker">Daily</p><h2 class="sheet-title">Your five minutes</h2>
        <p class="caption">Meditate, read, journal, floss. Small enough to do every day.</p>
        <label class="field"><input name="text" required value="${esc(S.habit.text)}"></label>
        <button class="btn btn-ink" type="submit">Save</button>
      </form>`, (fd) => {
      const text = String(fd.get('text') || '').trim(); if (!text) return;
      if (text !== S.habit.text) { S.habit.text = text; S.habit.streak = 0; S.habit.lastDone = ''; }
      save(); closeSheet(); render({ keepScroll: true });
    });
  },

  log() {
    const y = S.yearly; const unit = y.metric.label.replace(/s$/, '').toLowerCase();
    sheet(`
      <form class="form">
        <p class="kicker">${esc(y.metric.label)} · ${y.metric.done} of ${y.metric.target}</p>
        <h2 class="sheet-title">Log one ${esc(unit)}</h2>
        <label class="field"><span>What happened? (optional)</span><input name="note" placeholder="Sold 40 loaves"></label>
        <button class="btn btn-ink" type="submit">Log it</button>
      </form>`, (fd) => {
      y.metric.done += 1; const note = String(fd.get('note') || '').trim();
      y.log.unshift({ date: isoDay(today()), text: `${y.metric.label.replace(/s$/, '')} ${y.metric.done}${note ? `: ${note}` : ''}` });
      save(); closeSheet(); render({ keepScroll: true });
      if (y.metric.done === y.metric.target) seal('Summit', 'You reached this year’s goal.');
      else toast(`${y.metric.target - y.metric.done} to go. One step at a time.`);
    });
  },

  month(btn) {
    const i = Number(btn.dataset.i); const g = S.monthly[i]; const [m, theme, prompt] = MONTHS[i]; const mi = monthIdx();
    sheet(`
      <form class="form">
        <p class="kicker">${fmt(new Date(today().getFullYear(), i, 1), { month: 'long' })} · ${theme}</p>
        <h2 class="sheet-title">${prompt}</h2>
        <label class="field"><span>My goal</span><input name="goal" value="${esc(g.goal)}" placeholder="Choose one from your Life List"></label>
        ${i <= mi ? `<div class="choices row">${Object.entries(OUT_LABEL).map(([k, l]) => `<label class="choice c-${k}"><input type="radio" name="o" value="${k}" ${g.outcome === k ? 'checked' : ''}><b>${l}</b></label>`).join('')}</div>` : ''}
        <button class="btn btn-ink" type="submit">Save</button>
      </form>`, (fd) => {
      g.goal = String(fd.get('goal') || '').trim();
      if (fd.get('o')) g.outcome = String(fd.get('o'));
      save(); closeSheet(); render({ keepScroll: true });
    });
  },

  member(btn) {
    const c = byId(btn.dataset.id) || CIRCLE.find((x) => x.id === btn.dataset.id); if (!c) return; const L = LEVELS[c.level - 1];
    sheet(`
      <div class="form member">
        <div class="member-head">${face(c, 'face-xl')}<div><h2 class="sheet-title">${esc(c.name)}</h2><p class="caption">${esc(memberCity(c))} · Level ${L.roman}, ${L.name}</p></div></div>
        <div><p class="kicker">Dream</p><p class="serif-m">${esc(c.dream)}</p></div>
        <div><p class="kicker">This week, ${esc(c.name.split(' ')[0])} will</p>${(c.items || []).length ? `<ol class="member-items">${c.items.map((t) => `<li class="serif-s">${esc(t)}</li>`).join('')}</ol>` : '<p class="serif-m">Commits their first steps at the next meeting.</p>'}</div>
        ${(c.last || []).length ? `<div class="last">Last week ${minis(c.last)} <span class="caption">${tallyText(c.last)}</span></div>` : ''}
        ${c.bio ? `<p>${esc(c.bio)}</p>` : ''}
        ${isLead() ? `<div><p class="kicker">Attendance · last 6 meetings</p>${attDots(c.id)}</div>` : ''}
        <div class="row2"><button class="btn btn-quiet" data-act="dm" data-id="${c.id}">${icon('chat')} Message</button><button class="btn btn-red" data-act="hi5" data-name="${esc(c.name.split(' ')[0])}">High five</button></div>
      </div>`);
  },

  hi5(btn) { closeSheet(); seal('High five', `Sent to ${btn.dataset.name}.`); },

  'life-filter'(btn) { lifeFilter = btn.dataset.f; render({ keepScroll: true }); },

  'life-toggle'(btn) {
    const x = S.lifelist.find((l) => l.id === Number(btn.dataset.id)); if (!x) return;
    x.done = !x.done; save(); closeSheet(); render({ keepScroll: true });
    if (x.done) seal('Lived', x.text);
  },

  'life-open'(btn) {
    const x = S.lifelist.find((l) => l.id === Number(btn.dataset.id)); if (!x) return;
    sheet(`
      <div class="form">
        <p class="kicker">Life List · No. ${S.lifelist.indexOf(x) + 1} · ${CATEGORIES[x.cat] || ''}</p>
        <h2 class="sheet-title serif">${esc(x.text)}</h2>
        <button class="btn ${x.done ? 'btn-quiet' : 'btn-red'}" data-act="life-toggle" data-id="${x.id}">${x.done ? 'Not lived yet' : `${icon('check')} I lived this`}</button>
        <button class="btn btn-quiet" data-act="life-month" data-id="${x.id}">Make it my ${fmt(today(), { month: 'long' })} goal</button>
        <button class="btn btn-quiet danger" data-act="life-remove" data-id="${x.id}">Remove from my list</button>
      </div>`);
  },

  'life-month'(btn) {
    const x = S.lifelist.find((l) => l.id === Number(btn.dataset.id)); if (!x) return;
    S.monthly[monthIdx()].goal = x.text; save(); closeSheet(); render({ keepScroll: true });
    toast(`Your ${fmt(today(), { month: 'long' })} goal is set.`);
  },

  'life-remove'(btn) { S.lifelist = S.lifelist.filter((l) => l.id !== Number(btn.dataset.id)); save(); closeSheet(); render({ keepScroll: true }); },

  'add-life'() {
    sheet(`
      <form class="form">
        <p class="kicker">Life List · No. ${S.lifelist.length + 1}</p>
        <h2 class="sheet-title">What do you want in life?</h2>
        <p class="caption">Unlimited time, money and ability. What would you do?</p>
        <label class="field"><input name="text" required placeholder="Learn to sail"></label>
        <label class="field"><span>Kind of goal</span><select name="cat">${Object.entries(CATEGORIES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <button class="btn btn-ink" type="submit">Add it</button>
      </form>`, (fd) => {
      const text = String(fd.get('text') || '').trim(); if (!text) return;
      const id = Math.max(0, ...S.lifelist.map((l) => l.id)) + 1;
      S.lifelist.push({ id, text, cat: String(fd.get('cat')), done: false });
      save(); closeSheet(); render({ keepScroll: true });
      toast(S.lifelist.length >= 150 ? 'That’s 150. You did it.' : `${150 - S.lifelist.length} more to 150.`);
    });
  },

  ms(btn) {
    const k = btn.dataset.k; const i = S.levels.done.indexOf(k);
    if (i >= 0) S.levels.done.splice(i, 1); else S.levels.done.push(k);
    save(); render({ keepScroll: true });
  },

  'level-up'() {
    S.levels.current = Math.min(5, S.levels.current + 1); save();
    location.hash = `#/level/${S.levels.current}`;
    seal(`Level ${level().roman}`, `Welcome to ${level().name}.`);
  },

  resend(btn) { toast('New code sent. Check your email.'); resendTimer(btn); },

  'view-as'(btn) {
    S.viewAs = btn.dataset.k; save(); closeSheet();
    const go = S.viewAs === 'facilitator' ? '#/lead' : '#/';
    if (location.hash === go) render(); else location.hash = go;
    toast({ facilitator: 'Viewing as a Facilitator: Maya co-founded the club with Barry.', standin: 'Stand-in: Barry has asked Maya to run Tuesday.', member: 'Viewing as a member.' }[S.viewAs]);
  },
  'lead-approve'(btn) { const r = leadApprove(btn.dataset.id); render({ keepScroll: true }); seal('Welcome', `${first(r)} is on the rope.`); },
  'lead-decline'(btn) {
    const r = lead().requests.find((x) => x.rid === btn.dataset.id);
    if (!confirm(`Decline ${first(r)}’s request? We’ll let them know kindly and suggest other circles.`)) return;
    leadDecline(btn.dataset.id); render({ keepScroll: true }); toast(`${first(r)} will get a kind note with other circles to try.`);
  },
  'lead-signoff'(btn) { const p = leadSignOff(btn.dataset.id); render({ keepScroll: true }); seal(`Level ${LEVELS[p.level - 1].roman}`, `${first(p)} climbs to ${LEVELS[p.level - 1].name}.`); },
  'lead-nudge'(btn) {
    const p = byId(btn.dataset.id); if (lead().nudged.includes(p.id)) return;
    leadNudge(p.id); render({ keepScroll: true }); toast(`Sent to ${first(p)}: “Missed you at circle. Want to talk this week?”`);
  },
  'standin-yes'() { standinAnswer(true); location.hash = '#/lead'; seal('Thank you', 'Barry knows you’re running it.');  },
  'standin-no'() { standinAnswer(false); render({ keepScroll: true }); toast('Barry will ask someone else.'); },
  'cofac-add'() {
    const L = lead(); const opts = roster().filter((p) => !facilitators().includes(p.id));
    sheet(`
      <form class="form">
        <p class="kicker">Facilitators</p>
        <h2 class="sheet-title">Add a co-Facilitator</h2>
        <p class="caption">They can do everything you can: approve members, sign off gates, run meetings and change settings. Remove them any time, for example when you’re back from a long trip.</p>
        <div class="pick">${opts.map((p) => `<label class="pick-row"><input type="radio" name="who" value="${p.id}" required>${face(p)}<span>${esc(p.name)} · Level ${LEVELS[p.level - 1].roman}</span></label>`).join('')}</div>
        <button class="btn btn-ink" type="submit">Add</button>
      </form>`, (fd) => { const id = String(fd.get('who')); addCofac(id); closeSheet(); render({ keepScroll: true }); toast(`${first(byId(id))} is now a co-Facilitator.`); });
  },
  'cofac-remove'(btn) { const p = byId(btn.dataset.id); if (!confirm(`Remove ${first(p)} as co-Facilitator?`)) return; removeCofac(p.id); render({ keepScroll: true }); toast(`${first(p)} is a member again.`); },
  'stepin-ask'() {
    const opts = roster().filter((p) => !p.me && rsvpOf(p.id).a !== 'no');
    sheet(`
      <form class="form">
        <p class="kicker">${esc(whenWord())}’s meeting</p>
        <h2 class="sheet-title">Ask someone to step in</h2>
        <p class="caption">Anyone can run a meeting. They get that night’s tools only, and it counts toward Level V: Lead an AXEN.</p>
        <div class="pick">${opts.map((p) => `<label class="pick-row"><input type="radio" name="who" value="${p.id}" required ${lead().stepIn === p.id ? 'checked' : ''}>${face(p)}<span>${esc(p.name)} · Level ${LEVELS[p.level - 1].roman}</span></label>`).join('')}</div>
        <button class="btn btn-ink" type="submit">${icon('send')} Ask</button>
      </form>`, (fd) => { const id = String(fd.get('who')); askStepIn(id); closeSheet(); render({ keepScroll: true }); toast(`Asked ${first(byId(id))}. They’ll see it on their Home screen.`); });
  },
  'circles-confirm'() { confirmCircles(); render({ keepScroll: true }); seal('Set', 'Everyone sees their circle and role.'); },
  'circles-remake'() { if (!confirm('Start over? The app suggests circles again from who’s coming.')) return; remakeCircles(); render({ keepScroll: true }); },
  'circle-move'(btn) {
    const id = btn.dataset.id; const p = byId(id); const cs = nightCircles(); const at = cs.findIndex((c) => c.people.includes(id));
    sheet(`
      <div class="form">
        <p class="kicker">Move</p>
        <h2 class="sheet-title">${esc(p.me ? 'You' : p.name)}</h2>
        <div class="pick">${cs.map((c) => `<button class="pick-row" data-act="circle-move-to" data-id="${id}" data-to="${c.i}" ${c.i === at ? 'disabled' : ''}><b>Circle ${c.i + 1}</b><span class="caption">${esc(names(c.people))}</span></button>`).join('')}
          <button class="pick-row" data-act="circle-move-to" data-id="${id}" data-to="${cs.length}"><b>A new circle</b></button></div>
      </div>`);
  },
  'circle-move-to'(btn) { moveTo(btn.dataset.id, Number(btn.dataset.to)); closeSheet(); render({ keepScroll: true }); toast('Moved.'); },
  'night-role'(btn) {
    const i = Number(btn.dataset.i); const role = btn.dataset.role; const c = nightCircles()[i];
    sheet(`
      <form class="form">
        <p class="kicker">Circle ${i + 1}</p>
        <h2 class="sheet-title">${role}</h2>
        <p class="caption">${ROLE_HINTS[role]} Suggested: whoever has done it least.</p>
        <div class="pick">${c.people.map((id) => { const p = byId(id); return `<label class="pick-row"><input type="radio" name="who" value="${id}" ${c.roles[role] === id ? 'checked' : ''}>${face(p)}<span>${esc(p.me ? 'You' : p.name)}${p.fresh ? ' · new' : ''}</span></label>`; }).join('')}</div>
        <button class="btn btn-ink" type="submit">Save</button>
      </form>`, (fd) => { const id = String(fd.get('who')); setRole(i, role, id); closeSheet(); render({ keepScroll: true }); toast(`${first(byId(id))} is ${role} in Circle ${i + 1}.`); });
  },
  walkin() {
    const placed = new Set(nightCircles().flatMap((c) => c.people)); const opts = roster().filter((p) => !placed.has(p.id));
    if (!opts.length) { toast('Everyone in the club is already in a circle.'); return; }
    sheet(`
      <div class="form">
        <p class="kicker">At the door</p>
        <h2 class="sheet-title">Who turned up?</h2>
        <p class="caption">They join the smallest circle.</p>
        <div class="pick">${opts.map((p) => `<button class="pick-row" data-act="walkin-add" data-id="${p.id}">${face(p)}<span>${esc(p.me ? 'You' : p.name)}</span></button>`).join('')}</div>
      </div>`);
  },
  'walkin-add'(btn) { addWalkIn(btn.dataset.id); closeSheet(); render({ keepScroll: true }); toast(`${first(byId(btn.dataset.id))} is in.`); },
  'night-check'(btn) { nightCheck(btn.dataset.l, btn.dataset.k); render({ keepScroll: true }); },
  'night-pick'(btn) {
    const ids = comingIds().filter((id) => id !== 'maya'); const X = night(); X.picks ||= {};
    X.picks[btn.dataset.k] = ids[Math.floor(Math.random() * ids.length)]; save(); render({ keepScroll: true });
  },
  'night-end'() {
    if (!confirm('End the night and save who came?')) return;
    const r = nightEnd(); seal('Sealed', 'See you on the mountaintop!');
    setTimeout(() => { toast(`${r.here} came, in ${r.circles} circles.${isStandin() ? ' Thanks for stepping in!' : ''}`); location.hash = isStandin() ? '#/' : '#/lead'; }, 1600);
  },
  async 'lead-copy'() {
    try { await navigator.clipboard.writeText(leadCode()); toast(`Copied: ${leadCode()}`); } catch (e) { toast(`Your code: ${leadCode()}`); }
  },
  'lead-newcode'() { if (!confirm('Make a new code? The old one will stop working.')) return; leadNewCode(); render({ keepScroll: true }); toast('New code made.'); },
  'lead-settings'() {
    const L = lead(); const virt = isVirtual();
    sheet(`
      <form class="form">
        <p class="kicker">Club settings</p>
        <h2 class="sheet-title">${esc(myClub().name)}</h2>
        <label class="field"><span>${virt ? 'Video call link' : 'Where you meet'}</span><input name="where" value="${esc(virt ? L.link : (L.venue || myClub().place))}"></label>
        <p class="caption">${virt ? 'Members see Join call 10 minutes before the meeting.' : 'Members see this place, with a map link.'} To change the day or time, talk with the club first.</p>
        <button class="btn btn-ink" type="submit">Save</button>
      </form>`, (fd) => {
      const v = String(fd.get('where') || '').trim(); if (virt) L.link = v || L.link; else L.venue = v;
      save(); closeSheet(); render({ keepScroll: true }); toast('Saved.');
    });
  },
  'lead-message'() {
    sheet(`
      <form class="form">
        <p class="kicker">Message the club</p>
        <h2 class="sheet-title">To all ${roster().length - 1} members</h2>
        <label class="field"><textarea name="msg" rows="4" required placeholder="See you Tuesday! Bring one thing you flearned this week."></textarea></label>
        <button class="btn btn-ink" type="submit">${icon('send')} Send</button>
      </form>`, () => { closeSheet(); toast('Sent to everyone in the club.'); });
  },
  'mtg-here'() { const id = MTG.people[MTG.i]; MTG.here[id] = !MTG.here[id]; render({ keepScroll: true }); },
  'mtg-prev'() { if (MTG.i > 0) { MTG.i -= 1; stopClock(); render(); } },
  'mtg-next'() { MTG.i += 1; stopClock(); render(); },
  'mtg-clock'() {
    if (clock.iv) { clearInterval(clock.iv); clock.iv = null; clockPaint(); return; }
    if (clockLeft() <= 0) return;
    clock.left = clockLeft();
    clock.iv = setInterval(() => {
      clock.left -= 1;
      if (clock.left === 120) { if (navigator.vibrate) navigator.vibrate([200, 120, 200]); toast('Knock knock: 2 minutes left.'); }
      if (clock.left <= 0) { clearInterval(clock.iv); clock.iv = null; if (navigator.vibrate) navigator.vibrate([60, 60, 60, 60, 60]); }
      clockPaint();
    }, 1000);
    clockPaint();
  },
  'mtg-turn'(btn) {
    const d = Number(btn.dataset.d); const t = Math.max(8, Math.min(12, MTG.turn + d)); if (t === MTG.turn) return;
    MTG.turn = t; if (clock.left !== null) clock.left = Math.max(0, clock.left + d * 60);
    render({ keepScroll: true });
  },
  'rsvp-yes'() { rsvpYes(); render({ keepScroll: true }); toast('See you there. Your circle can see you’re coming.'); },
  'rsvp-change'() { rsvpChange(); render({ keepScroll: true }); },
  'rsvp-cal'() { calendarFile(); toast('Added: a weekly event that opens in your calendar.'); },
  'rsvp-no'() {
    const m = nextMeeting(today()); const role = myRole(); const list = S.items.list; const r = rsvp();
    const open = list.some((it) => !it.outcome);
    sheet(`
      <form class="form">
        <p class="kicker">${fmt(m, { weekday: 'long', month: 'short', day: 'numeric' })} · ${esc(myClub().name)}</p>
        <h2 class="sheet-title">Can’t make it</h2>
        <p class="caption">Life happens. Thanks for letting your circle know.</p>
        <label class="field"><span>Why? (optional, your circle sees it)</span><input name="why" maxlength="120" value="${esc(r.why)}" placeholder="Working late this week"></label>
        <p class="kicker">Send your steps ahead (optional)</p>
        <ol class="report-items">${list.map((it, i) => `<li><p class="serif-s">${esc(it.text)}${it.outcome ? ` · <em>${OUT_LABEL[it.outcome]}</em>` : ''}</p>
          ${it.outcome ? '' : outPick(`out-${i}`, '', `data-carry="${esc(it.text)}"`)}</li>`).join('')}</ol>
        <div class="field"><span>Next week, I will… (up to ${MAX_ITEMS})</span>${nextFields(open ? [] : carryOver(), 'form', '', 'Your next step')}</div>
        ${role && !r.cover ? `<label class="check"><input type="checkbox" name="cover" checked> Ask the circle to cover ${esc(role)}</label>` : ''}
        ${isLead() && host() === 'maya' ? `<label class="field"><span>You’re running it. Who will step in?</span><select name="stepin">${roster().filter((p) => !p.me && rsvpOf(p.id).a !== 'no').sort((a, b) => facilitators().includes(b.id) - facilitators().includes(a.id)).map((p) => `<option value="${p.id}">${esc(p.name)}${facilitators().includes(p.id) ? ' (Facilitator)' : ''}</option>`).join('')}</select></label>` : ''}
        ${isStandin() && canRun() ? '<p class="caption">We’ll let Barry know you can’t step in after all.</p>' : ''}
        <button class="btn btn-ink" type="submit">Tell my circle</button>
      </form>`, (fd) => {
      if (fd.get('stepin')) askStepIn(String(fd.get('stepin')));
      if (isStandin() && canRun()) standinAnswer(false);
      const next = fd.getAll('next').map((t) => String(t).trim()).filter(Boolean).slice(0, MAX_ITEMS);
      const pid = rsvpAway({ why: String(fd.get('why') || '').trim(), out: list.map((_, i) => String(fd.get(`out-${i}`) || '')), next, cover: !!fd.get('cover') });
      closeSheet(); render({ keepScroll: true });
      toast(fd.get('stepin') ? `Asked ${first(byId(String(fd.get('stepin'))))} to run it. Your circle knows.` : 'Your circle knows. See you next time.');
      if (rsvp().coverAsked && pid) setTimeout(() => { const c2 = rsvpCovered(pid); if (c2) { render({ keepScroll: true }); toast(`${first(byId(c2.who))} will cover ${c2.role} for you.`); } }, 3500);
    });
  },
  'rsvp-remind'() {
    rsvpRemind(); render({ keepScroll: true }); toast('Reminder sent by email.');
    setTimeout(() => { const who = rsvpAnswered(); if (who.length) { render({ keepScroll: true }); toast(`${who.map((id) => first(byId(id))).join(', ')} said yes.`); } }, 4000);
  },
  'scribe-post'() {
    const n = scribePost();
    if (!n) { toast('Record at least one person’s Items first.'); return; }
    location.hash = '#/thread'; seal('Posted', `AXEN Items for ${n} ${n === 1 ? 'person' : 'people'} sent to your circle.`);
  },
  'mtg-save'() { const s = mtgSave(); location.hash = canRun() ? '#/night' : '#/'; seal('Sealed', `${s.here} on the rope · ${s.done} done · ${s.flearn} flearned · ${s.foid} foided`); },

  'post-five'(btn) { const on = postFive(btn.dataset.id); render({ keepScroll: true }); if (on) toast('High five sent 🙌'); },
  'post-reply'(btn) {
    const p = social().posts.find((x) => x.pid === btn.dataset.id); const who = person(p.who);
    sheet(`
      <form class="form">
        <p class="kicker">Reply to ${esc(who.name.split(' ')[0])}</p>
        <p class="note">“${esc(p.text)}”</p>
        <label class="field"><textarea name="text" rows="3" required placeholder="${p.kind === 'stuck' ? 'You’ve got this. Have you tried…' : 'Nice!'}"></textarea></label>
        <button class="btn btn-ink" type="submit">${icon('send')} Reply</button>
      </form>`, (fd) => { postReply(p.pid, String(fd.get('text')).trim()); closeSheet(); render({ keepScroll: true }); });
  },
  'post-more'(btn) {
    const p = social().posts.find((x) => x.pid === btn.dataset.id); const who = person(p.who); const fn = who.name.split(' ')[0];
    sheet(`
      <p class="kicker">Post by ${esc(who.name)}</p>
      <div class="menu">
        ${who.me ? `<button class="btn btn-quiet" data-act="post-delete" data-id="${p.pid}">Delete my post</button>` : `
        <button class="btn btn-quiet" data-act="post-mute" data-name="${esc(fn)}">Mute ${esc(fn)} for a week</button>
        <button class="btn btn-quiet" data-act="post-report">Report this post</button>`}
      </div>
      <p class="caption">Reports go to ${isLead() ? 'the AXEN team' : 'your Facilitator and the AXEN team'}, never to the person.</p>`);
  },
  'post-delete'(btn) { social().posts = social().posts.filter((x) => x.pid !== btn.dataset.id); save(); closeSheet(); render({ keepScroll: true }); toast('Post deleted.'); },
  'post-mute'(btn) { closeSheet(); toast(`Demo: ${btn.dataset.name}’s posts would be hidden for a week.`); },
  'post-report'() { closeSheet(); toast('Demo: the report would go to the Facilitator and the AXEN team.'); },
  'ask-new'() {
    sheet(`
      <form class="form">
        <p class="kicker">Ask for help</p>
        <h2 class="sheet-title">What do you need help with?</h2>
        <label class="field"><textarea name="text" rows="3" required placeholder="Be specific: what would help, and how much time you’re asking for."></textarea></label>
        <label class="field"><span>Topic</span><select name="tag">${ASK_TAGS.map((t) => `<option>${t}</option>`).join('')}</select></label>
        <div class="field"><span>Who should see it?</span><div class="pick">
          <label class="pick-row"><input type="radio" name="scope" value="club" checked><span>My club · ${esc(myClub().name)}</span></label>
          <label class="pick-row"><input type="radio" name="scope" value="near"><span>Near me · ${esc(myArea())}</span></label>
          <label class="pick-row"><input type="radio" name="scope" value="all"><span>All of AXEN</span></label></div></div>
        <p class="caption">People who can see your ask also see your first name and your club. Nobody sees your email. Start with your club; go wider if nobody there can help.</p>
        <button class="btn btn-ink" type="submit">Post my ask</button>
      </form>`, (fd) => {
      const scope = String(fd.get('scope') || 'all'); askAdd(String(fd.get('text')).trim(), String(fd.get('tag')), scope); closeSheet(); render(); toast({ club: `Posted to ${myClub().name}.`, near: `Posted for members near you (${myArea()}).`, all: 'Posted to all of AXEN.' }[scope]);
      const aid = myAsks()[0].aid;
      setTimeout(() => { const o = fakeOffer(aid); if (!o) return; if (location.hash === '#/ask') render({ keepScroll: true }); toast(`${o.name.split(' ')[0]} offered to help!`); }, 4000);
    });
  },
  'ask-help'(btn) {
    const a = social().asks.find((x) => x.aid === btn.dataset.id); const fn = a.name.split(' ')[0];
    sheet(`
      <form class="form">
        <p class="kicker">Offer to help ${esc(fn)}</p>
        <p class="note">“${esc(a.text)}”</p>
        <label class="field"><span>A short note</span><textarea name="text" rows="3" required>Hi ${esc(fn)}! ${askMatches(a).length ? `I know a bit about ${esc(askMatches(a)[0].toLowerCase())}. ` : ''}Happy to help.</textarea></label>
        <p class="caption">${esc(fn)} sees your note and decides whether to chat. Your email stays private.</p>
        <button class="btn btn-ink" type="submit">${icon('hand')} Send offer</button>
      </form>`, () => {
      askOffer(a.aid); closeSheet(); render({ keepScroll: true }); toast(`Sent. If ${fn} accepts, a chat opens in Messages.`);
      setTimeout(() => {
        chatFromAsk({ name: a.name, where: a.where, about: a.text, text: `Thank you, ${S.member.name.split(' ')[0]}! When are you free to talk?`, auto: 'Perfect, talk then!' });
        if (/^#\/(thread|ask|messages)/.test(location.hash)) render({ keepScroll: true });
        toast(`${fn} accepted your offer. Say hi in Messages.`);
      }, 5000);
    });
  },
  'ask-accept'(btn) {
    const a = social().asks.find((x) => x.aid === btn.dataset.id); const o = askAccept(a.aid, Number(btn.dataset.i));
    const c = chatFromAsk({ name: o.name, where: o.where, about: a.text, text: o.text, auto: 'Great! When works for a quick call this week?' });
    location.hash = `#/chat/${c.cid}`; toast(`You accepted ${o.name.split(' ')[0]}’s offer. Say hi!`);
  },
  'ask-solve'(btn) { askSolve(btn.dataset.id); render({ keepScroll: true }); seal('Solved', 'Thank the people who helped.'); },
  'skills-edit'() {
    sheet(`
      <form class="form">
        <p class="kicker">You can help with</p>
        <label class="field"><span>Skills, separated by commas</span><input name="skills" value="${esc(social().skills.join(', '))}"></label>
        <p class="caption">Asks that need these are marked for you. Think of what you’d happily spend 20 minutes on.</p>
        <button class="btn btn-ink" type="submit">Save</button>
      </form>`, (fd) => { setSkills(String(fd.get('skills')).split(',').map((x) => x.trim()).filter(Boolean)); closeSheet(); render({ keepScroll: true }); });
  },

  'ask-filter'(btn) { askFilter = btn.dataset.k; render({ keepScroll: true }); },
  'club-join'() { clubJoin(true); render({ keepScroll: true }); seal('In', 'You’re part of this month’s AXEN goal.'); },
  'club-log'() {
    const g = clubGoal();
    sheet(`
      <form class="form">
        <p class="kicker">AXEN goal · ${g.month[1]}</p>
        <h2 class="sheet-title">${esc(g.text)}</h2>
        <label class="field"><span>How many ${esc(g.unit)}?</span><input name="n" type="number" inputmode="numeric" min="1" max="100000" required value="1"></label>
        <label class="field"><span>A short note (optional)</span><input name="note" maxlength="120" placeholder="What did you do?"></label>
        <p class="caption">${esc(g.how)} Every AXEN member sees it in Latest from AXEN.</p>
        <button class="btn btn-ink" type="submit">Add it</button>
      </form>`, (fd) => {
      const n = Math.max(1, Math.round(Number(fd.get('n')) || 1)); const before = clubGoal().total;
      clubLog(n, String(fd.get('note') || '').trim()); closeSheet(); render({ keepScroll: true });
      const after = clubGoal();
      if (before < after.target && after.total >= after.target) seal('Summit', 'The club reached its goal!'); else seal(`+${fmtN(n)}`, `${fmtN(after.total)} of ${fmtN(after.target)} ${after.unit}`);
    });
  },
  'win-five'(btn) { const on = winFive(btn.dataset.id); render({ keepScroll: true }); if (on) toast('High five sent 🙌'); },
  'win-remove'(btn) { if (!confirm('Remove this win from AXEN wins?')) return; winRemove(btn.dataset.id); render({ keepScroll: true }); },
  'win-share'() {
    const opts = winOptions();
    sheet(`
      <form class="form">
        <p class="kicker">Share a win with all of AXEN</p>
        <h2 class="sheet-title">What are you proud of?</h2>
        <div class="pick">${opts.map(([k, t], i) => `<label class="pick-row"><input type="radio" name="w" value="${i}" ${i === 0 ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}
          <label class="pick-row"><input type="radio" name="w" value="other" ${opts.length ? '' : 'checked'}><span>Something else</span></label></div>
        <label class="field"><span>In your words (for “Something else”, or to add a line)</span><textarea name="text" rows="2" maxlength="240" placeholder="Sold my first loaf to a stranger!"></textarea></label>
        <p class="caption">Every AXEN member will see this with your name and photo. Members can high-five it but can’t comment.</p>
        <button class="btn btn-ink" type="submit">Share it</button>
      </form>`, (fd) => {
      const w = String(fd.get('w')); const extra = String(fd.get('text') || '').trim();
      if (w === 'other' && !extra) { toast('Write a line about your win first.'); return; }
      const [kind, text] = w === 'other' ? ['other', extra] : opts[Number(w)];
      winShare(kind, w === 'other' || !extra ? text : `${text} ${extra}`); closeSheet(); render(); seal('Shared', 'All of AXEN can see it.');
    });
  },
  dm(btn) { closeSheet(); location.hash = `#/chat/${chatFor(btn.dataset.id).cid}`; },
  'chat-new'() {
    sheet(`
      <p class="kicker">New message</p>
      <h2 class="sheet-title">Message someone in your club</h2>
      ${messageable().map(([label, list]) => `<p class="kicker pick-head">${label}</p>
        <div class="pick">${list.map((x) => `<button class="pick-row" data-act="dm" data-id="${x.id}">${face(x)}<span>${esc(x.name)}</span></button>`).join('')}</div>`).join('')}
      <p class="caption">To message someone in another club, help them (or get help) through Ask for help.</p>`);
  },
  'chat-more'() {
    const cid = location.hash.split('/')[2]; const c = chatGet(cid); const fn = firstOf(chatWith(c));
    sheet(`
      <p class="kicker">Chat with ${esc(chatWith(c).name)}</p>
      <div class="menu">
        ${!c.blocked && !(c.wa.me && c.wa.them) ? `<button class="btn btn-quiet" data-act="wa-share" data-id="${cid}">${icon('phone')} Switch to WhatsApp</button>` : ''}
        <button class="btn btn-quiet" data-act="${c.blocked ? 'chat-unblock' : 'chat-block'}" data-id="${cid}">${c.blocked ? 'Unblock' : 'Block'} ${esc(fn)}</button>
        <button class="btn btn-quiet" data-act="chat-report" data-id="${cid}">Report this chat</button>
      </div>`);
  },
  'wa-share'(btn) {
    const c = chatGet(btn.dataset.id); const fn = firstOf(chatWith(c)); const my = chats().myNumber;
    sheet(`
      <form class="form">
        <p class="kicker">Switch to WhatsApp</p>
        <h2 class="sheet-title">Share your number with ${esc(fn)}?</h2>
        <label class="field"><span>Your WhatsApp number</span><input name="num" type="tel" inputmode="tel" autocomplete="tel" required pattern="[+0-9 ()\-]{8,}" value="${esc(my || '+1 ')}"></label>
        <label class="check"><input type="checkbox" name="remember" checked> Remember it for next time</label>
        <p class="caption">${c.wa.them ? `${esc(fn)} already shared theirs, so you’ll both see a Chat on WhatsApp button.` : `${esc(fn)} only sees it if they share theirs too.`} Once shared, ${esc(fn)} keeps your number, even if you block them later.</p>
        <button class="btn btn-wa" type="submit">${icon('phone')} Share my number</button>
      </form>`, (fd) => {
      const theyHad = c.wa.them;
      waShare(c.cid, String(fd.get('num')).trim(), !!fd.get('remember')); closeSheet(); render();
      if (theyHad) { seal('Connected', `You and ${fn} are on WhatsApp.`); return; }
      toast(`Offer sent. Waiting for ${fn}.`);
      setTimeout(() => { if (waTheyAgree(c.cid)) { if (location.hash === `#/chat/${c.cid}`) render(); toast(`${fn} shared their number too.`); } }, 3500);
    });
  },
  'wa-open'(btn) { const c = chatGet(btn.dataset.id); toast(`Demo: this opens WhatsApp with ${firstOf(chatWith(c))} (${c.theirNumber}).`); },
  'wa-decline'(btn) { waDecline(btn.dataset.id); render(); },
  'wa-cancel'(btn) { waCancel(btn.dataset.id); render(); toast('Taken back. Your number wasn’t shared.'); },
  'chat-block'(btn) {
    const c = chatGet(btn.dataset.id); const fn = firstOf(chatWith(c));
    if (!confirm(`Block ${fn}? They won’t be able to message you, and they aren’t told.`)) return;
    chatBlock(c.cid, true); closeSheet(); render(); toast(`${fn} is blocked.`);
  },
  'chat-unblock'(btn) { chatBlock(btn.dataset.id, false); closeSheet(); render(); },
  'chat-report'(btn) {
    const c = chatGet(btn.dataset.id); const fn = firstOf(chatWith(c));
    sheet(`
      <form class="form">
        <p class="kicker">Report this chat</p>
        <h2 class="sheet-title">What’s wrong?</h2>
        <div class="pick">${['Spam or selling', 'Harassment or hurtful messages', 'Something else'].map((r, i) => `<label class="pick-row"><input type="radio" name="why" value="${r}" ${i === 0 ? 'checked' : ''}><span>${r}</span></label>`).join('')}</div>
        <label class="check"><input type="checkbox" name="block" checked> Also block ${esc(fn)}</label>
        <p class="caption">The AXEN team will read this chat. ${esc(fn)} isn’t told who reported it.</p>
        <button class="btn btn-ink" type="submit">Send report</button>
      </form>`, (fd) => { if (fd.get('block')) chatBlock(c.cid, true); closeSheet(); render(); toast('Thanks. The AXEN team will look at it.'); });
  },
  'forget-number'() { forgetNumber(); render({ keepScroll: true }); toast('Forgotten. People you already shared it with still have it.'); },

  'circle-tab'(btn) { circleTab = btn.dataset.k; render({ keepScroll: true }); },
  'notify-city'() { toast(`We’ll email you when AXEN comes to ${pending()?.city || 'your city'}.`); },
  'ask-join'(btn) { setPending({ ...pending(), circle: btn.dataset.id, joined: false }); location.hash = '#/requested'; },
  'finish-signup'() {
    const name = (pending()?.name || '').split(/\s+/)[0] || 'friend';
    signIn(); location.hash = '#/';
    seal('Welcome', `Welcome to AXEN, ${name}.`);
    setTimeout(() => toast('Demo: this is Maya’s sample account.'), 1900);
  },
  map() { toast(`Demo: this opens ${myClub().place} in your maps app.`); },
  video() {
    const mins = (nextMeeting(today()) - today()) / 60e3;
    toast(mins <= 10 ? 'Demo: this opens your circle’s video call.' : 'The call opens 10 minutes before the meeting. (Demo)');
  },
  'circle-kind'(btn) {
    S.member.circleKind = btn.dataset.k; save(); closeSheet(); render();
    toast(btn.dataset.k === 'virtual' ? 'Maya’s club now meets on video.' : 'Maya’s club now meets in person.');
  },

  'sign-out'() {
    if (!confirm('Sign out? You’ll see the welcome screen. (Your demo data stays.)')) return;
    signOut(); closeSheet(); location.hash = '#/welcome';
  },

  async install() {
    const ok = await promptInstall();
    closeSheet(); render({ keepScroll: true });
    if (ok) toast('Installed. Find AXEN D on your home screen.');
  },

  versions() {
    const how = isStandalone() ? '' : canInstall() ? installBtn('btn-red')
      : `<p class="caption">${isIOS() ? 'To install: tap <b>Share</b>, then <b>Add to Home Screen</b>.' : 'To install: open the browser menu, then <b>Install app</b> or <b>Add to Home screen</b>.'}</p>`;
    sheet(`
      <div class="form">
        <p class="kicker">AXEN prototype</p>
        <h2 class="sheet-title">You’re in D · Zen</h2>
        <p class="caption">Same member, four designs. D is Claude’s own take. Sample data only: nothing you type leaves this device.</p>
        <div class="vpick">${Object.entries(VERSIONS).map(([v, name]) => `
          <a class="vopt ${v === VERSION ? 'current' : ''}" href="/${v}/${location.hash}"><b>${v.toUpperCase()}</b><span>${name}</span></a>`).join('')}</div>
        <p class="kicker">View as…</p>
        <div class="tabs3 tabs2" role="tablist">
          <button role="tab" aria-selected="${!isLead() && !isStandin()}" data-act="view-as" data-k="member">Member</button>
          <button role="tab" aria-selected="${isStandin()}" data-act="view-as" data-k="standin">Stand-in</button>
          <button role="tab" aria-selected="${isLead()}" data-act="view-as" data-k="facilitator">Facilitator</button>
        </div>
        <p class="kicker">Maya’s club meets…</p>
        <div class="tabs3 tabs2" role="tablist">
          <button role="tab" aria-selected="${!isVirtual()}" data-act="circle-kind" data-k="person">In person</button>
          <button role="tab" aria-selected="${isVirtual()}" data-act="circle-kind" data-k="virtual">On video</button>
        </div>
        ${how}
        <button class="btn btn-quiet" data-act="sign-out">Sign out (see the sign-in screens)</button>
        <button class="btn btn-quiet" data-act="reset">Reset this demo</button>
        <a class="btn btn-quiet" href="/">All versions</a>
      </div>`);
  },

  reset() {
    if (!confirm('Reset this demo to the sample member? Your changes in this version will be lost.')) return;
    resetState(); closeSheet(); location.hash = '#/'; render(); toast('Demo reset.');
  },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const fn = ACTIONS[el.dataset.act]; if (!fn) return;
  e.preventDefault(); fn(el);
});

document.addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-form]'); if (!form) return;
  e.preventDefault();
  const fd = new FormData(form); const v = (k) => String(fd.get(k) ?? '').trim();
  if (form.dataset.form === 'signin') { setPending({ mode: 'signin', email: v('email') }); location.hash = '#/code'; }
  if (form.dataset.form === 'signup') { setPending({ mode: 'signup', name: v('name'), email: v('email') }); location.hash = '#/code'; }
  if (form.dataset.form === 'setup') { setPending({ ...pending(), name: v('name'), city: v('city') }); location.hash = '#/circle'; }
  if (form.dataset.form === 'chat') {
    const cid = form.dataset.cid; chatSend(cid, v('text')); render();
    setTimeout(() => { if (chatAutoReply(cid) && location.hash === `#/chat/${cid}`) render(); }, 2500);
  }
  if (form.dataset.form === 'post') {
    const kind = v('kind') || 'msg'; postAdd(kind, v('text')); render();
    if (kind === 'done') seal('Done', 'Your rope team will see it.'); else toast(kind === 'stuck' ? 'Posted. Your rope team will rally.' : 'Posted to your rope team.');
  }
  if (form.dataset.form === 'circle-city') { setPending({ ...pending(), city: v('city') }); render({ keepScroll: true }); }
  if (form.dataset.form === 'circle-code') { setPending({ ...pending(), circle: 'c3', joined: true }); location.hash = '#/requested'; }
  if (form.dataset.form === 'profile') {
    Object.assign(S.member, { name: v('name') || S.member.name, city: v('city'), bio: v('bio'), why: v('why'), how: v('how'), what: v('what'), type: v('type'), typeName: v('typeName') });
    S.dream.text = v('dream') || S.dream.text; save(); location.hash = '#/profile'; toast('Saved.');
  }
  if (form.dataset.form === 'yearly') {
    const y = S.yearly;
    ['W', 'O1', 'O2', 'P'].forEach((k) => { y.woop[k] = v(k); });
    ['S', 'M', 'A', 'R', 'T'].forEach((k) => { y.smart[k] = v(k); });
    y.text = v('text') || y.text; y.metric.label = v('label') || y.metric.label;
    y.metric.target = Math.max(1, Number(v('target')) || y.metric.target);
    save(); location.hash = '#/goal/yearly'; toast('Saved.');
  }
});

document.addEventListener('input', (e) => { const box = e.target.closest('.next-list'); if (box) nextSync(box); });
document.addEventListener('change', (e) => {
  const t = e.target;
  if (MTG && t.dataset.mtgOut !== undefined) { mtgSetOut(MTG.people[MTG.i], Number(t.dataset.mtgOut), t.value); render({ keepScroll: true }); }
  if (t.dataset.scOut !== undefined) { scribeSetOut(t.dataset.id, Number(t.dataset.scOut), t.value); render({ keepScroll: true }); }
  if (t.dataset.carry !== undefined) carryInto(t.closest('form'), t.dataset.carry, t.value === 'foid');
});
document.addEventListener('input', (e) => { const t = e.target.closest('[data-sc]'); if (t) scribeSet(t.dataset.id, t.dataset.sc, t.value); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
window.addEventListener('hashchange', () => { closeSheet(); render(); });

// ---- Boot -------------------------------------------------------------------

function splash() {
  const el = $('#splash'); if (!el) return;
  if (document.documentElement.classList.contains('no-splash')) { el.remove(); return; }
  try { sessionStorage.setItem('axen-splash', '1'); } catch (e) { /* private mode */ }
  const done = () => { el.classList.add('hide'); setTimeout(() => el.remove(), 600); };
  el.addEventListener('click', done, { once: true });
  setTimeout(done, 2100);
}

splash();
document.title = `AXEN ${VERSION.toUpperCase()} · ${VERSIONS[VERSION]}`;
const tag = $('#vtag');
tag.innerHTML = `<b>${VERSION.toUpperCase()}</b>`; tag.dataset.act = 'versions';
tag.setAttribute('aria-label', `Version ${VERSION.toUpperCase()}, ${VERSIONS[VERSION]}. Switch version`);
save();
render();
// Re-draw when the screen crosses the phone/tablet line (the hero mountain changes shape),
// and when Chrome says the app can be installed (the welcome screen shows a button).
WIDE.addEventListener('change', () => render({ keepScroll: true }));
onInstallChange(() => { if (location.hash === '#/welcome') render({ keepScroll: true }); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
