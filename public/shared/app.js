// AXEN prototype app for versions A, B and C. One app, three styles: each version's
// index.html sets <html data-version="a|b|c"> and loads its own style.css. Version D has its own app (d/app.js).
import {
  MISSION, PRINCIPLES, MONTHS, GOAL_TYPES, OUTCOMES, CATEGORIES, LEVELS,
  CIRCLE, CLUB, CLUBS, ROLES, ROLE_HINTS, POST_KINDS, ASK_TAGS, CHAT_DAYS, WIN_KINDS, MAX_ITEMS, nextMeeting, previousMeeting,
} from './data.js';
import {
  VERSION, VERSIONS, S, save, resetState as reset, esc, $, today, isoDay, fmt, shortDate, pct, initials,
  firstName, monthIdx, daysLeftInYear, MARK, itemStats, climb, climbSvg, tallyText, itemsReported, reportItems, tickItem, addItem, removeItem, carryOver, commitItems, weeksOf, habitState, habitDays, lifeDone, level, levelProgress, gateDone,
  signIn, signOut, pending, setPending, maskEmail, authRedirect, wireCode, resendTimer,
  canInstall, promptInstall, onInstallChange, isStandalone, isIOS,
  isVirtual, myClub, memberCity, facilitator, circleWhen, findClubs, tzAbbr,
  isLead, lead, roster, byId, leadCode, leadApprove, leadDecline, leadSignOff, leadNudge, leadNewCode, needsCheckIn,
  MTG, mtgStart, mtgSetOut, mtgSummary, mtgSave, mtgQuit, dayDiff,
  roleOf, social, person, threadPosts, unread, markSeen, postAdd, postFive, postReply, ago,
  myAsks, clubAsks, askMatches, askAdd, askOffer, askSolve, askAccept, fakeOffer, setSkills,
  chats, chatWith, chatLast, chatUnread, chatList, chatUnreadTotal, chatGet, chatRead, chatFor, chatFromAsk, chatSend, chatAutoReply,
  waShare, waTheyAgree, waCancel, waDecline, chatBlock, forgetNumber, circleBadge,
  club, clubGoal, clubJoin, clubLog, winsList, winFive, winShare, winRemove, winOptions, myArea, isNear, askWhere, askScopeText, messageable,
  myRole, rsvp, rsvpOf, rsvpTally, rsvpYes, rsvpChange, rsvpAway, rsvpCovered, rsvpRemind, rsvpAnswered, calendarFile,
  isScribe, scribe, scribeRow, scribeSet, scribeSetOut, scribePost, scribePeople,
  isStandin, standin, standinAnswer, canRun, host, facilitators, addCofac, removeCofac, askStepIn,
  night, comingIds, nightCircles, myNight, confirmCircles, remakeCircles, moveTo, setRole, addWalkIn, nightCheck, nightEnd,
} from './core.js';

const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  goals: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  list: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.6 2 3 .3-3-.5-5.5.5-8z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  mountain: '<path d="m2 20 7-12 4 6 3-4 6 10z"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.6"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  video: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5-3v9l-5-3z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c3 .2 5 2.1 5 5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/>',
  more: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5v-5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2L4.6 15a1.6 1.6 0 0 1 2.4-2l1 1"/>',
};
const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;

const bar = (done, target, label = '') => `
  <div class="progress" role="progressbar" aria-valuenow="${done}" aria-valuemax="${target}" ${label ? `aria-label="${esc(label)}"` : ''}>
    <span style="width:${pct(done, target)}%"></span>
  </div>`;
const face = (p, cls = '') => (p.photo || p.id) && !p.initials
  ? `<img class="face ${cls}" src="/shared/img/people/${p.photo || p.id}.jpg" alt="${esc(p.name)}" loading="lazy">`
  : `<span class="face face-initials ${cls}">${esc(initials(p.name))}</span>`;
// The words-are-cheap lockup from the 2019 Facebook covers.
const AXW = '<p class="axw" role="img" aria-label="AXEN is greater than words"><span class="wordmark"></span><b>&gt;</b><b>Words</b></p>';
// Two columns on tablet and desktop; on a phone they stack in the same order.
const cols = (a, b) => `<div class="cols"><div class="col">${a}</div><div class="col">${b}</div></div>`;
const installBtn = (cls = 'btn-ghost') => (canInstall() && !isStandalone()
  ? `<button class="btn ${cls} btn-block" data-act="install">${icon('download')} Install the app</button>` : '');
const chip = (outcome) => outcome ? `<span class="chip chip-${outcome}">${OUTCOMES[outcome].label}</span>` : '';

// ---- Shared pieces ----------------------------------------------------------

// One result per Item: Done, Flearned or Foided. `extra` adds attributes to each radio.
const outPick = (name, val, extra = '') => `<div class="outcomes radios">${Object.entries(OUTCOMES).map(([k, o]) => `<label class="btn btn-outcome out-${k}"><input type="radio" name="${name}" value="${k}" ${extra} ${val === k ? 'checked' : ''}>${o.label}</label>`).join('')}</div>`;
// Up to MAX_ITEMS "next week" lines. Foided Items arrive filled in; × or clear a line to drop it.
// kind: 'form' (read with FormData), 'mtg' (circle sharing) or 'sc' (the Scribe sheet, with id).
function nextFields(list, kind, id = '', ph = 'They say it aloud; the Scribe writes it here') {
  const rows = list.length ? list : [''];
  const row = (t) => `<div class="next-row"><input name="next" maxlength="160" value="${esc(t)}" placeholder="${esc(ph)}"><button type="button" class="icon-btn next-x" data-act="next-x" aria-label="Remove this one">×</button></div>`;
  return `<div class="next-list" data-next="${kind}" data-id="${id}">${rows.map(row).join('')}
    <button type="button" class="link next-more" data-act="next-more" ${rows.length >= MAX_ITEMS ? 'hidden' : ''}>${icon('plus')} Add another</button></div>`;
}
const itemsShort = (items) => (items.length ? `${items[0]}${items.length > 1 ? ` +${items.length - 1} more` : ''}` : '');

function itemCard({ full = false } = {}) {
  const list = S.items.list; const done = itemsReported();
  const set = S.items.set ? `Set ${fmt(S.items.set, { weekday: 'short', month: 'short', day: 'numeric' })}` : '';
  return `
  <article class="card card-item">
    <p class="eyebrow">This week’s AXEN Items · ${list.length} of ${MAX_ITEMS}</p>
    <ul class="items">${list.map((it, i) => `
      <li class="it ${it.outcome ? `it-${it.outcome}` : ''}">
        <button class="it-tick ${it.outcome === 'done' ? 'on' : ''}" data-act="item-tick" data-i="${i}" aria-pressed="${it.outcome === 'done'}" aria-label="Done: ${esc(it.text)}">${icon('check')}</button>
        <div class="it-body"><p class="it-text">${esc(it.text)}</p>
          ${it.carried || (it.outcome && it.outcome !== 'done') ? `<p class="it-meta">${it.outcome && it.outcome !== 'done' ? chip(it.outcome) : ''}${it.carried ? '<span class="hint">Carried over</span>' : ''}</p>` : ''}
          ${it.outcome === 'done' && !done ? (it.shared ? '<p class="hint">✅ Your circle knows</p>' : `<button class="link it-share" data-act="item-share" data-i="${i}">Tell your circle</button>`) : ''}
          ${it.note ? `<p class="note">“${esc(it.note)}”</p>` : ''}</div>
        ${full && !done ? `<button class="icon-btn it-x" data-act="item-remove" data-i="${i}" aria-label="Remove">×</button>` : ''}
      </li>`).join('') || '<li class="hint">No Items yet. Add up to five things you’ll do this week.</li>'}</ul>
    ${!done && list.length < MAX_ITEMS ? `<button class="link it-add" data-act="item-add">${icon('plus')} Add an action</button>` : ''}
    <p class="meta">${icon('cal')} ${set}${set ? ' · ' : ''}${done ? tallyText(list.map((it) => it.outcome)) : 'report at your next meeting'}</p>
    ${done
      ? `<button class="btn btn-primary btn-block" data-act="next-items">${icon('plus')} Set next week’s Items</button>`
      : `<button class="btn btn-primary btn-block" data-act="report" ${list.length ? '' : 'disabled'}>Report back</button>
         ${full ? '<p class="hint">An AXEN Item can’t fail. You either do it, flearn (fail and learn), or foid (fail by avoiding).</p>' : ''}`}
  </article>`;
}

function habitCard() {
  const { doneToday, streak } = habitState();
  return `
  <article class="card card-habit">
    <a class="card-link" href="#/goal/habit">
      <p class="eyebrow">Daily habit</p>
      <p class="card-title">${esc(S.habit.text)}</p>
    </a>
    <div class="habit-row">
      <div class="streak">${icon('flame')}<b>${streak}</b><span>day streak</span></div>
      <button class="btn ${doneToday ? 'btn-done' : 'btn-primary'}" data-act="habit">${doneToday ? `${icon('check')} Done today` : 'Mark today done'}</button>
    </div>
    <div class="dots">${habitDays(7).map((x) => `<span class="dot ${x.on ? 'on' : ''} ${x.today ? 'today' : ''}" title="${shortDate(x.d)}">${fmt(x.d, { weekday: 'narrow' })}</span>`).join('')}</div>
  </article>`;
}

function levelsList() {
  return `<ol class="levels">${LEVELS.map((L) => {
    const cur = S.levels.current;
    const state = L.n < cur ? 'is-done' : L.n === cur ? 'is-current' : 'is-locked';
    const p = levelProgress(L.n);
    return `<li class="lvl ${state}" style="--i:${L.n}">
      <a href="#/level/${L.n}">
        <span class="lvl-num">${L.roman}</span>
        <span class="lvl-body"><span class="lvl-name">${L.name}</span><span class="lvl-desc">${L.desc}</span>
          ${L.n === cur ? `<span class="lvl-prog">${bar(p.done, p.total)}<small>${p.done} of ${p.total} milestones</small></span>` : ''}
        </span>
        <span class="lvl-gate"><small>${L.n < cur ? 'Passed' : 'Gate'}</small>${L.n < cur ? icon('check') : L.n > cur ? icon('lock') : ''}<span>${L.gate}</span></span>
      </a>
    </li>`;
  }).join('')}</ol>`;
}

// ---- Screens ----------------------------------------------------------------
// Each returns { title, body, tab, back?, action?, home? }.

function homeScreen() {
  const t = today();
  const m = nextMeeting(t);
  const days = Math.round((new Date(m.getFullYear(), m.getMonth(), m.getDate()) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
  const when = days === 0 ? 'Tonight' : days === 1 ? 'Tomorrow' : fmt(m, { weekday: 'long' });
  const y = S.yearly; const mi = monthIdx(); const mo = MONTHS[mi];
  const pr = PRINCIPLES[Math.floor((t - new Date(t.getFullYear(), 0, 0)) / 864e5) % 10];
  const L = level(); const circ = myClub(); const virt = isVirtual();
  return {
    tab: 'home', home: true, title: 'Home', wide: true,
    body: `
    <section class="hello">
      <p class="eyebrow">${fmt(t, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <h1 class="hello-title">Hi, ${esc(firstName())}.</h1>
      <p class="hello-sub"><a href="#/level/${L.n}">Level ${L.roman} · ${L.name}</a></p>
    </section>

    <div class="cols"><div class="col">
    ${isLead() ? leadCard() : isStandin() ? standinCard() : ''}
    <article class="card card-meeting">
      <div class="meeting-date"><span>${fmt(m, { month: 'short' })}</span><b>${m.getDate()}</b></div>
      <div>
        <p class="eyebrow">Next meeting</p>
        <p class="card-title">${when}, 7:00 PM${virt ? ` ${tzAbbr()}` : ''}</p>
        <p class="meta">${esc(circ.name)} · ${host() === 'maya' ? 'You’re running it' : `${esc(byId(host()).name.split(' ')[0])} facilitates`}</p>
        ${virt ? `<p class="meta">${icon('video')} Video call</p>` : `<button class="meta place-link" data-act="map">${icon('pin')} ${esc(circ.place)}</button>`}
        ${rsvpBlock(when)}
        ${virt && rsvp().me !== 'no' ? `<button class="btn btn-primary btn-block btn-video" data-act="video">${icon('video')} Join video call</button>` : ''}
      </div>
    </article>

    ${threadCard()}

    ${itemCard()}

    <a class="card card-link card-yearly" href="#/goal/yearly">
      <p class="eyebrow">Yearly AXEN Goal · ${daysLeftInYear()} days left</p>
      <p class="card-title">${esc(y.text)}</p>
      ${bar(y.metric.done, y.metric.target, y.metric.label)}
      <p class="meta"><b>${y.metric.done} of ${y.metric.target}</b> ${esc(y.metric.label.toLowerCase())}</p>
    </a>

    </div><div class="col">
    <a class="card card-link card-monthly" href="#/monthly">
      <p class="eyebrow">${mo[0]} · ${mo[1]}</p>
      <p class="card-title">${esc(S.monthly[mi].goal || 'Pick this month’s goal from your Life List')}</p>
      <p class="meta">${mo[2]}</p>
    </a>

    ${clubGoalCard()}

    ${habitCard()}

    <a class="card card-link card-life" href="#/life">
      <p class="eyebrow">Life List</p>
      <p class="card-title"><b class="big">${S.lifelist.length}</b> of 150 goals written</p>
      ${bar(S.lifelist.length, 150, 'Life List')}
      <p class="meta">${lifeDone()} done so far</p>
    </a>

    <aside class="principle">
      <p class="eyebrow">Principle of the day</p>
      <p><b>${pr[0]}.</b> ${pr[1]}</p>
    </aside>

    <aside class="mission">
      ${AXW}
      <p class="eyebrow">Our mission</p>
      <p>${MISSION}</p>
      <p class="formula">Action + the Zen of that action = <b>AXEN</b></p>
    </aside>
    </div></div>`,
  };
}

function goalsScreen() {
  const mi = monthIdx(); const n = itemStats(); const { streak } = habitState();
  const rungs = [
    ['dream', S.dream.text, 'Your north star'],
    ['yearly', S.yearly.text, `${S.yearly.metric.done} of ${S.yearly.metric.target} ${S.yearly.metric.label.toLowerCase()}`],
    ['monthly', S.monthly[mi].goal || 'Not set yet', `${MONTHS[mi][0]} · ${MONTHS[mi][1]}`],
    ['item', itemsShort(S.items.list.map((it) => it.text)) || 'None yet', itemsReported() ? tallyText(S.items.list.map((it) => it.outcome)) : `${S.items.list.length} this week · due at next meeting`],
    ['habit', S.habit.text, `${streak} day streak`],
  ];
  return {
    tab: 'goals', title: 'Goals', sub: 'from dream to daily', wide: true,
    body: `
    <div class="cols"><div class="col">
    <ol class="ladder">
      ${rungs.map(([k, text, meta]) => `
      <li class="rung rung-${k}">
        <a href="${k === 'monthly' ? '#/monthly' : `#/goal/${k}`}">
          <span class="rung-type">${GOAL_TYPES[k].label}</span>
          <span class="rung-text">${esc(text)}</span>
          <span class="rung-meta">${esc(meta)}</span>
          ${icon('right', 'chev')}
        </a>
      </li>`).join('')}
    </ol>

    </div><div class="col">
    <h2 class="section">AXEN Items record</h2>
    <a class="card card-link stats" href="#/history">
      <div class="stat"><b>${n.done}</b><span>Done</span></div>
      <div class="stat"><b>${n.flearn}</b><span>Flearned</span></div>
      <div class="stat"><b>${n.foid}</b><span>Foided</span></div>
      ${icon('right', 'chev')}
    </a>

    <h2 class="section">Monthly goals</h2>
    <a class="card card-link" href="#/monthly">
      <p class="eyebrow">${S.monthly.filter((m) => m.outcome === 'done').length} of 12 done this year</p>
      <div class="months-mini">${MONTHS.map((m, i) => `<span class="mm ${S.monthly[i].outcome ? `mm-${S.monthly[i].outcome}` : ''} ${i === mi ? 'mm-now' : ''}">${m[0][0]}</span>`).join('')}</div>
    </a>
    </div></div>`,
  };
}

function dreamScreen() {
  const m = S.member;
  return {
    tab: 'goals', title: 'Dream', back: '#/goals',
    body: `
    <section class="lead">
      <p class="eyebrow">${GOAL_TYPES.dream.what}</p>
      <p class="statement">${esc(S.dream.text)}</p>
      <p class="hint">${GOAL_TYPES.dream.rule}</p>
    </section>
    <h2 class="section">Broken into years</h2>
    <ol class="timeline">
      ${S.dream.years.map(([yr, t], i) => `<li class="${i === 0 ? 'now' : ''}"><b>${yr}</b><span>${esc(t)}</span></li>`).join('')}
    </ol>
    <h2 class="section">Why · How · What</h2>
    <dl class="whw">
      <div><dt>Why</dt><dd>${esc(m.why)}</dd></div>
      <div><dt>How</dt><dd>${esc(m.how)}</dd></div>
      <div><dt>What</dt><dd>${esc(m.what)}</dd></div>
    </dl>`,
  };
}

function yearlyScreen() {
  const y = S.yearly; const yr = today().getFullYear();
  const SM = { S: 'Specific', M: 'Measurable', A: 'Actionable', R: 'Result-driven', T: 'Time-bound' };
  const WO = { W: 'Wish', O1: 'Outcome', O2: 'Obstacle', P: 'Plan' };
  return {
    tab: 'goals', title: 'Yearly AXEN Goal', back: '#/goals', wide: true, action: { href: '#/goal/yearly/edit', icon: 'edit', label: 'Edit worksheet' },
    body: `
    <section class="lead">
      <p class="eyebrow">${yr} · ${daysLeftInYear()} days left</p>
      <p class="statement">${esc(y.text)}</p>
    </section>

    <div class="cols"><div class="col">
    <article class="card card-metric">
      <div class="metric-top"><b class="big">${y.metric.done}</b><span>of ${y.metric.target} ${esc(y.metric.label.toLowerCase())}</span></div>
      ${bar(y.metric.done, y.metric.target, y.metric.label)}
      <button class="btn btn-primary btn-block" data-act="log-metric">${icon('plus')} Log one</button>
    </article>

    <h2 class="section">AXEN Goal check</h2>
    <ul class="checks">
      <li>${icon('check')} Positive, present tense</li>
      <li>${icon('check')} SMART</li>
      <li>${icon('check')} An action in my control, not just an outcome</li>
      <li>${icon('check')} Ends Dec 31</li>
    </ul>

    <h2 class="section">SMART</h2>
    <dl class="acro">${Object.entries(SM).map(([k, l]) => `<div><dt><b>${k}</b><span>${l}</span></dt><dd>${esc(y.smart[k])}</dd></div>`).join('')}</dl>

    </div><div class="col">
    <h2 class="section">WOOP</h2>
    <dl class="acro">${Object.entries(WO).map(([k, l]) => `<div><dt><b>${k[0]}</b><span>${l}</span></dt><dd>${esc(y.woop[k])}</dd></div>`).join('')}</dl>

    <h2 class="section">Progress log</h2>
    <ul class="log">${y.log.map((l) => `<li><time>${shortDate(l.date)}</time><span>${esc(l.text)}</span></li>`).join('')}</ul>

    <h2 class="section">Stuck? Find the break</h2>
    <p class="hint">No progress means one step is failing.</p>
    <dl class="acro steps">
      <div><dt><b>S</b><span>Situation</span></dt><dd>Is your environment in the way?</dd></div>
      <div><dt><b>T</b><span>Technique</span></dt><dd>Is the method working?</dd></div>
      <div><dt><b>E</b><span>Execute</span></dt><dd>Are you actually doing it?</dd></div>
      <div><dt><b>P</b><span>Product</span></dt><dd>Is the result on target and on pace?</dd></div>
      <div><dt><b>S</b><span>Study</span></dt><dd>What’s working, what isn’t? Loop back until refined.</dd></div>
    </dl>
    </div></div>`,
  };
}

function yearlyEditScreen() {
  const y = S.yearly;
  const f = (name, label, value, rows = 2) => `<label class="field"><span>${label}</span><textarea name="${name}" rows="${rows}">${esc(value)}</textarea></label>`;
  return {
    tab: 'goals', title: 'WOOP + SMART', back: '#/goal/yearly',
    body: `
    <form class="form" data-form="yearly">
      <p class="hint">Map it, then define it. Write your goal positive, present tense, and in your control.</p>
      <h2 class="section">WOOP</h2>
      ${f('W', 'Wish', y.woop.W)}${f('O1', 'Outcome', y.woop.O1)}${f('O2', 'Obstacle', y.woop.O2)}${f('P', 'Plan', y.woop.P)}
      <h2 class="section">SMART</h2>
      ${f('S', 'Specific', y.smart.S)}${f('M', 'Measurable', y.smart.M)}${f('A', 'Actionable', y.smart.A)}${f('R', 'Result-driven', y.smart.R)}${f('T', 'Time-bound', y.smart.T)}
      <h2 class="section">My SMART goal</h2>
      ${f('text', 'The goal, as I recite it at meetings', y.text, 3)}
      <div class="row2">
        <label class="field"><span>I track</span><input name="label" value="${esc(y.metric.label)}"></label>
        <label class="field"><span>Target</span><input name="target" type="number" min="1" value="${y.metric.target}"></label>
      </div>
      <button class="btn btn-primary btn-block" type="submit">Save worksheet</button>
    </form>`,
  };
}

function itemScreen() {
  return {
    tab: 'goals', title: 'AXEN Items', back: '#/goals',
    body: `
    <p class="hint lead-hint">${GOAL_TYPES.item.what} Each one proactive, in your control, stated positively.</p>
    ${itemCard({ full: true })}
    <h2 class="section">Recent weeks</h2>
    ${historyList(weeksOf(S.history).slice(0, 2))}
    <a class="btn btn-ghost btn-block" href="#/history">See all ${weeksOf(S.history).length} weeks</a>`,
  };
}

// The record, a card per week.
function historyList(weeks) {
  return `<ul class="history">${weeks.map((w) => `
    <li class="h-week">
      <div class="h-top"><time>Week of ${shortDate(w.week)}</time><span class="hint">${tallyText(w.items.map((h) => h.outcome))}</span></div>
      <ul class="wk-items">${w.items.map((h) => `
        <li class="h-${h.outcome}"><div class="h-row"><p class="h-text">${esc(h.text)}</p>${chip(h.outcome)}</div>${h.note ? `<p class="note">${esc(h.note)}</p>` : ''}</li>`).join('')}</ul>
    </li>`).join('')}</ul>`;
}

function climbMini() {
  const c = climb();
  return c.weeks.length ? `<a class="card climb-card climb-mini-card" href="#/history">
      <div class="climb-head"><h2>Your climb</h2><span>${c.follow}% follow-through ›</span></div>
      ${climbSvg(c, { id: 'clm', mini: true })}
    </a>` : '';
}
// Your climb: the record as a mountain, with a few highlights. Private to the member.
function climbBlock(c) {
  const pill = (k, n, w) => `<span class="cl-pill cl-pill-${k}"><i></i>${n} ${w}</span>`;
  return `
    <section class="climb-top">
      <p class="eyebrow">Your climb · last ${c.weeks.length} weeks</p>
      <h1 class="climb-big">${c.follow}% follow-through</h1>
      <p class="climb-sub">${c.total} Items set. You acted on ${c.acted} of them, flearns included.</p>
    </section>
    <article class="card climb-card">
      <div class="climb-head"><h2>Your mountain</h2><span>Items a week</span></div>
      ${climbSvg(c, { id: 'clh' })}
      <div class="cl-legend">${pill('done', c.done, 'done')}${pill('flearn', c.flearn, 'flearned')}${pill('foid', c.foid, 'foided')}</div>
    </article>`;
}
function climbHighlights(c) {
  return `
    <div class="cl-tiles">
      <div class="cl-tile cl-tile-streak">${icon('flame')}<b>${c.streak} week${c.streak === 1 ? '' : 's'}</b><span>in a row reporting your Items</span></div>
      ${c.best ? `<div class="cl-tile cl-tile-best">${icon('mountain')}<b>${c.best.done} for ${c.best.n}</b><span>Best week: ${esc(shortDate(c.best.week))}.${c.best.done === c.best.n ? ' Every Item done.' : ''}</span></div>` : ''}
    </div>
    ${c.lesson ? `<article class="cl-flearn">
      <p class="cl-kicker">Your latest flearn</p>
      <p class="cl-quote">“${esc(c.lesson.text)}”</p>
      <p>${esc(c.lesson.note)}</p>
    </article>` : ''}
    ${c.stuck ? `<article class="card cl-stuck">
      <p class="cl-kicker">Stuck</p>
      <p class="cl-stuck-t">${esc(c.stuck.text)}</p>
      <p class="hint">Foided ${c.stuck.weeks} weeks in a row${c.stuck.onList ? ', and it’s on your list again' : ''}. Maybe make it smaller, or ask your circle for help?</p>
      <div class="cl-chain" aria-hidden="true">${'<i></i>'.repeat(c.stuck.weeks)}</div>
      <a class="link" href="#/thread">Ask your circle ›</a>
    </article>` : ''}`;
}

function historyScreen() {
  const c = climb();
  return {
    tab: 'goals', title: 'AXEN Items record', back: '#/goals', wide: true,
    body: cols(`${climbBlock(c)}${climbHighlights(c)}`, `
    <h2 class="section">Week by week</h2>
    <p class="hint">Your Scribe records every AXEN Item. Failure is an outcome. It’s where learning happens. Only you see this page.</p>
    ${historyList(weeksOf(S.history))}`),
  };
}

function habitScreen() {
  const { doneToday, streak } = habitState();
  const days = habitDays(28);
  return {
    tab: 'goals', title: 'Daily habit', back: '#/goals', action: { act: 'edit-habit', icon: 'edit', label: 'Change habit' },
    body: `
    <section class="lead">
      <p class="eyebrow">${GOAL_TYPES.habit.rule}</p>
      <p class="statement">${esc(S.habit.text)}</p>
    </section>
    <article class="card card-streak">
      <div class="streak streak-big">${icon('flame')}<b>${streak}</b><span>day streak</span></div>
      <button class="btn ${doneToday ? 'btn-done' : 'btn-primary'} btn-block" data-act="habit">${doneToday ? `${icon('check')} Done today` : 'Mark today done'}</button>
    </article>
    <h2 class="section">Last 4 weeks</h2>
    <div class="grid28">${days.map((x) => `<span class="cell ${x.on ? 'on' : ''} ${x.today ? 'today' : ''}" title="${shortDate(x.d)}">${x.d.getDate()}</span>`).join('')}</div>`,
  };
}

function monthlyScreen() {
  const mi = monthIdx();
  return {
    tab: 'goals', title: 'Monthly goals', back: '#/goals',
    body: `
    <p class="hint lead-hint">Fill these in from your Life List. Tap a month to change it.</p>
    <ul class="months">${MONTHS.map(([m, theme, prompt], i) => {
      const g = S.monthly[i];
      const status = i === mi ? '<span class="chip chip-now">This month</span>' : i < mi ? chip(g.outcome) || '<span class="chip">Not logged</span>' : '<span class="chip chip-plan">Planned</span>';
      return `<li class="${i === mi ? 'is-now' : ''} ${i < mi ? 'is-past' : ''}">
        <button data-act="month" data-i="${i}">
          <span class="m-name">${m}</span>
          <span class="m-body"><span class="m-theme">${theme}</span><span class="m-goal">${esc(g.goal || prompt)}</span></span>
          ${status}
        </button>
      </li>`;
    }).join('')}</ul>`,
  };
}

let lifeFilter = 'all';
function lifeScreen() {
  const list = S.lifelist.filter((x) => lifeFilter === 'all' || (lifeFilter === 'done' ? x.done : !x.done));
  return {
    tab: 'life', title: 'Life List', sub: 'your 150 goals', wide: true, action: { act: 'add-life', icon: 'plus', label: 'Add a goal' },
    body: `
    <div class="cols"><div class="col col-sticky">
    <article class="card card-lifehead">
      <div class="metric-top"><b class="big">${S.lifelist.length}</b><span>of 150 written · ${lifeDone()} done</span></div>
      ${bar(S.lifelist.length, 150, 'Life List')}
      <p class="hint">Goals, not chores: piano lessons, yes; taxes, no. Beat Dynamo’s 256 and earn a burrito (or two tacos).</p>
    </article>
    </div><div class="col">
    <div class="seg" role="tablist">
      ${['all', 'todo', 'done'].map((f) => `<button role="tab" aria-selected="${lifeFilter === f}" data-act="life-filter" data-f="${f}">${{ all: 'All', todo: 'To do', done: 'Done' }[f]}</button>`).join('')}
    </div>
    <ol class="life">${list.map((x) => `
      <li class="${x.done ? 'is-done' : ''}">
        <button class="tick" data-act="life-toggle" data-id="${x.id}" aria-label="${x.done ? 'Mark not done' : 'Mark done'}">${icon('check')}</button>
        <button class="life-text" data-act="life-open" data-id="${x.id}">
          <span class="life-n">${S.lifelist.indexOf(x) + 1}.</span>
          <span class="life-t">${esc(x.text)}</span>
          <span class="tag tag-${x.cat}">${CATEGORIES[x.cat] || ''}</span>
        </button>
      </li>`).join('')}</ol>
    ${list.length ? '' : '<p class="empty">Nothing here yet.</p>'}
    </div></div>`,
  };
}

function profileScreen() {
  const m = S.member; const L = level(); const p = levelProgress(); const n = itemStats(); const { streak } = habitState();
  const since = fmt(m.since, { month: 'short', year: 'numeric' });
  return {
    tab: 'profile', title: 'Profile', wide: true, action: { href: '#/profile/edit', icon: 'edit', label: 'Edit profile' },
    body: `
    <div class="cols"><div class="col">
    <section class="hero">
      <div class="avatar" style="--p:${p.done / p.total}">${m.photo ? face(m, 'avatar-img') : `<span>${esc(initials(m.name))}</span>`}</div>
      <h1 class="hero-name">${esc(m.name)}</h1>
      <p class="hero-city">${esc(m.city)}</p>
      <a class="badge" href="#/level/${L.n}">${icon('mountain')} Level ${L.roman} · ${L.name}</a>
    </section>

    <div class="stats stats-4">
      <div class="stat"><b>${S.lifelist.length}</b><span>Life List</span></div>
      <div class="stat"><b>${m.meetingsAttended}</b><span>Meetings</span></div>
      <div class="stat"><b>${n.done + n.flearn}</b><span>Items done</span></div>
      <div class="stat"><b>${streak}</b><span>Day streak</span></div>
    </div>
    ${climbMini()}

    <section class="block">
      <p class="eyebrow">My Dream</p>
      <p class="statement-s">${esc(S.dream.text)}</p>
    </section>
    <section class="block">
      <p class="eyebrow">My AXEN Goal</p>
      <p class="statement-s">${esc(S.yearly.text)}</p>
    </section>
    <section class="block">
      <p class="eyebrow">Bio</p>
      <p>${esc(m.bio)}</p>
    </section>

    </div><div class="col">
    <h2 class="section">Levels</h2>
    <p class="hint">Goals are the trees. Levels are the whetstone. Finish each level’s gate to advance.</p>
    ${levelsList()}

    <h2 class="section">Your last circle</h2>
    <p class="hint">Circles change from week to week. At the last meeting (${shortDate(previousMeeting(today()))}) you shared with these four. Tap someone to see their AXEN Item.</p>
    <ul class="circle">${CIRCLE.map((c) => `
      <li><button data-act="member" data-id="${c.id}">
        ${face(c)}
        <span class="c-body"><b>${esc(c.name)}</b><span>${isVirtual() ? `${esc(c.vcity)} · ` : ''}${esc(c.dream)}</span></span>
        <span class="c-lvl">Level ${LEVELS[c.level - 1].roman}</span>
      </button></li>`).join('')}</ul>

    <h2 class="section">About me</h2>
    <dl class="facts">
      <div><dt>Why</dt><dd>${esc(m.why)}</dd></div>
      <div><dt>Personality</dt><dd>${esc(m.type)} · ${esc(m.typeName)}</dd></div>
      <div><dt>Club</dt><dd>${esc(myClub().name)} · ${isVirtual() ? 'Virtual, on video' : `In person, ${esc(myClub().place)}`} · ${circleWhen(myClub())} · Facilitator: ${esc(facilitator(myClub()).name)}</dd></div>
      <div><dt>AXENite since</dt><dd>${since}</dd></div>
      <div><dt>Roles served</dt><dd>${Object.entries(m.roles).map(([r, c]) => `${r} ×${c}`).join(' · ')}</dd></div>
      <div class="locked"><dt>Accountability Buddies</dt><dd>${icon('lock')} Unlocks at Level III</dd></div>
    </dl>
    <button class="btn btn-ghost btn-block sign-out" data-act="sign-out">Sign out</button>
    </div></div>`,
  };
}

function profileEditScreen() {
  const m = S.member;
  const f = (name, label, value, rows = 0) => `<label class="field"><span>${label}</span>${rows ? `<textarea name="${name}" rows="${rows}">${esc(value)}</textarea>` : `<input name="${name}" value="${esc(value)}">`}</label>`;
  return {
    tab: 'profile', title: 'Edit profile', back: '#/profile',
    body: `
    <form class="form" data-form="profile">
      ${f('name', 'Name', m.name)}
      ${f('city', 'City', m.city)}
      ${f('bio', 'Bio', m.bio, 3)}
      ${f('dream', 'My Dream', S.dream.text, 2)}
      ${f('why', 'Why', m.why, 2)}
      ${f('how', 'How', m.how, 2)}
      ${f('what', 'What', m.what, 2)}
      <div class="row2">
        ${f('type', 'Personality type', m.type)}
        ${f('typeName', 'Type name', m.typeName)}
      </div>
      <button class="btn btn-primary btn-block" type="submit">Save profile</button>
    </form>`,
  };
}

function levelScreen(n) {
  const L = LEVELS[n - 1]; if (!L) return null;
  const cur = S.levels.current;
  const canAdvance = n === cur && n < 5 && gateDone(n);
  return {
    tab: 'profile', title: `Level ${L.roman}`, back: '#/profile', wide: true,
    body: `
    <div class="cols"><div class="col">
    <section class="level-head lvl-${n < cur ? 'done' : n === cur ? 'current' : 'locked'}">
      <span class="lvl-big">${L.roman}</span>
      <div><h1 class="level-name">${L.name}</h1><p class="level-tag">${L.tag}</p></div>
    </section>
    <blockquote class="quote"><p>${esc(L.quote[0])}</p><cite>${esc(L.quote[1])}</cite></blockquote>
    ${n > cur ? `<p class="notice">${icon('lock')} Finish Level ${LEVELS[cur - 1].roman}’s gate (${LEVELS[cur - 1].gate}) to unlock this level.</p>` : ''}
    </div><div class="col">
    <ol class="milestones">${L.milestones.map((ms, i) => {
      const done = S.levels.done.includes(`${n}-${i}`) || n < cur;
      return `<li class="${done ? 'is-done' : ''}">
        ${n === cur ? `<button class="tick" data-act="ms-toggle" data-k="${n}-${i}" aria-label="${done ? 'Mark not done' : 'Mark done'}">${icon('check')}</button>` : `<span class="tick">${done ? icon('check') : `<b>${i + 1}</b>`}</span>`}
        <div class="ms-body">
          <p class="ms-name">${esc(ms.name)} ${ms.gate ? '<span class="gate">Gate</span>' : ''}</p>
          ${ms.about ? `<p>${esc(ms.about)}</p>` : ''}
          ${ms.watch ? `<p class="ms-k"><b>Watch</b> ${esc(ms.watch)}</p>` : ''}
          ${ms.source ? `<p class="ms-k"><b>Source</b> ${esc(ms.source)}</p>` : ''}
          <p class="ms-k"><b>Do</b> ${esc(ms.do)}</p>
        </div>
      </li>`;
    }).join('')}</ol>
    ${canAdvance ? `<button class="btn btn-primary btn-block" data-act="level-up">Level up to ${LEVELS[n].roman} · ${LEVELS[n].name}</button>` : ''}
    </div></div>`,
  };
}

// ---- Circle thread and Ask the club (demo) -----------------------------------

const ROLE_TAG = (id) => (facilitators().includes(id) ? 'Facilitator' : roleOf(id)[0] || '');
function circleNav(k) {
  const items = [['thread', '#/thread', 'Thread'], ['messages', '#/messages', 'Messages'], ['ask', '#/ask', 'Ask'], ...(isLead() ? [['lead', '#/lead', 'Facilitator']] : isStandin() ? [['lead', '#/lead', 'Stepping in']] : [])];
  const n = { thread: unread(), messages: chatUnreadTotal() };
  return `<nav class="seg subnav" aria-label="Circle">${items.map(([key, href, label]) => `<a href="${href}" ${key === k ? 'aria-current="page"' : ''}>${label}${key !== k && n[key] ? ` <span class="count">${n[key]}</span>` : ''}</a>`).join('')}</nav>`;
}

function threadCard() {
  const p = threadPosts().find((x) => x.who !== 'maya'); if (!p) return '';
  const who = person(p.who); const n = unread();
  return `
  <a class="card card-link card-thread" href="#/thread">
    <p class="eyebrow">${icon('chat')} Circle thread${n ? ` · <b>${n} new</b>` : ''}</p>
    <div class="thread-peek">${face(who)}<p><b>${esc(who.name.split(' ')[0])}:</b> ${esc(p.text)}</p></div>
  </a>`;
}

function postHtml(p) {
  const who = person(p.who); const k = POST_KINDS[p.kind]; const tag = ROLE_TAG(p.who); const mine5 = social().fived.includes(p.pid);
  return `
  <li class="card post post-${p.kind} ${p.at > social().seen && p.who !== 'maya' ? 'is-new' : ''}">
    <div class="post-top">${face(who)}
      <div><b>${esc(who.name)}${who.me ? ' (you)' : ''}</b><span class="hint">${tag ? `${tag} · ` : ''}${ago(p.at)}</span></div>
      <button class="icon-btn" data-act="post-more" data-id="${p.pid}" aria-label="More">${icon('more')}</button>
    </div>
    ${k.label ? `<span class="post-kind">${k.emoji} ${k.label}</span>` : ''}
    <p class="post-text">${esc(p.text)}</p>
    ${p.replies.length ? `<ul class="replies">${p.replies.map((r) => { const rw = person(r.who); return `<li>${face(rw)}<p><b>${esc(rw.name.split(' ')[0])}</b> ${esc(r.text)}</p></li>`; }).join('')}</ul>` : ''}
    <div class="post-foot">
      <button class="post-btn ${mine5 ? 'on' : ''}" data-act="post-five" data-id="${p.pid}" aria-pressed="${mine5}">🙌 ${p.fives ? `<b>${p.fives}</b>` : 'High five'}</button>
      <button class="post-btn" data-act="post-reply" data-id="${p.pid}">${icon('chat')} Reply</button>
    </div>
  </li>`;
}

function threadScreen() {
  const c = myClub(); const posts = threadPosts(); const virt = isVirtual();
  return {
    tab: 'circle', title: 'Circle', sub: 'Your circle this week', wide: true,
    after: () => setTimeout(markSeen, 1500),
    body: `
    ${circleNav('thread')}
    ${cols(`
      <form class="card composer" data-form="post">
        <div class="composer-top">${face(S.member)}<textarea name="text" rows="2" required placeholder="Share an update with your circle…"></textarea></div>
        <div class="composer-foot">
          <div class="kinds">${[['msg', '💬 Message'], ['done', '✅ Done early'], ['stuck', '🆘 Need a push']].map(([k, l], i) => `<label class="kind"><input type="radio" name="kind" value="${k}" ${i === 0 ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
          <button class="btn btn-primary" type="submit">${icon('send')} Post</button>
        </div>
      </form>
      <ul class="stack posts">${posts.map(postHtml).join('')}</ul>
      <p class="hint center">Only the people in your circle from the last meeting see this thread. A new one starts with each meeting’s circle. Tap ··· on a post to report it or mute someone.</p>
    `, `<div class="wide-only">
      <h2 class="section">This week, your circle is on</h2>
      <ul class="circle week-items">${CIRCLE.map((m) => `
        <li><button data-act="member" data-id="${m.id}">${face(m)}<span class="c-body"><b>${esc(m.name)}</b><span>${esc(itemsShort(m.items))}</span></span></button></li>`).join('')}</ul>
      <article class="card">
        <p class="eyebrow">Next meeting</p>
        <p class="card-title">${esc(c.name)} · ${circleWhen(c)}</p>
        <p class="meta">${virt ? `${icon('video')} On video` : `${icon('pin')} ${esc(c.place)}`}</p>
      </article></div>
    `)}`,
  };
}

// All of AXEN (the AXEN tab): this month's AXEN goal and AXEN wins, across every club.
const fmtN = (n) => n.toLocaleString('en-US');

function clubGoalCard() {
  const g = clubGoal();
  return `
  <article class="card card-club">
    <p class="eyebrow">AXEN goal · ${g.month[0]} · ${g.month[1]} · every club</p>
    <p class="card-title">${esc(g.text)}</p>
    ${bar(g.total, g.target, g.unit)}
    <p class="meta"><b>${fmtN(g.total)} of ${fmtN(g.target)}</b> ${esc(g.unit)} · ${fmtN(g.people)} members${g.joined ? ` · you’re in${g.mine ? `, added ${fmtN(g.mine)}` : ''}` : ''}</p>
    <p class="hint">${esc(g.how)}</p>
    <div class="club-acts">
      ${g.joined ? `<button class="btn btn-primary" data-act="club-log">${icon('plus')} Log what you did</button>` : `<button class="btn btn-primary" data-act="club-join">I’m in</button>`}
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
    <div class="post-top">${face(p)}<div><b>${esc(p.name)}</b><span class="hint">${esc(where)} · ${ago(w.at)}</span></div><span class="chip">${WIN_KINDS[w.kind]}</span></div>
    <p class="post-text">${esc(w.text)}</p>
    <div class="post-foot">
      ${w.mine ? `<span class="post-btn">🙌 <b>${w.fives}</b></span><button class="post-btn" data-act="win-remove" data-id="${w.wid}">Remove</button>`
        : `<button class="post-btn ${on ? 'on' : ''}" data-act="win-five" data-id="${w.wid}" aria-pressed="${on}">🙌 <b>${w.fives}</b> ${on ? 'You high-fived' : 'High five'}</button>`}
    </div>
  </li>`;
}

function clubScreen() {
  const g = clubGoal();
  return {
    tab: 'home', title: 'All of AXEN', back: '#/', wide: true,
    body: `
    ${cols(`
      <article class="card club-goal">
        <p class="eyebrow">${g.month[0]} · ${g.month[1]} · AXEN goal, every club together</p>
        <h2 class="club-goal-title">${esc(g.text)}</h2>
        ${bar(g.total, g.target, g.unit)}
        <p class="meta"><b>${fmtN(g.total)} of ${fmtN(g.target)}</b> ${esc(g.unit)} · ${g.pct}% · ${fmtN(g.people)} members taking part</p>
        <p class="hint">${esc(g.how)}</p>
        ${g.joined
          ? `<p class="club-mine">${icon('check')} You’re in${g.mine ? ` · you added <b>${fmtN(g.mine)}</b> ${esc(g.unit)}` : ''}</p>
             <button class="btn btn-primary btn-block" data-act="club-log">${icon('plus')} Log what you did</button>`
          : `<button class="btn btn-primary btn-block" data-act="club-join">I’m in</button>`}
      </article>
      <h2 class="section">Latest from AXEN</h2>
      <ul class="club-log">${g.log.slice(0, 5).map((l) => `
        <li>${face(l.me ? S.member : { name: l.name, initials: true })}<p><b>${l.me ? 'You' : esc(l.name)}</b> added ${fmtN(l.n)} ${esc(g.unit)}${l.where ? ` <span class="hint">· ${esc(l.where)}</span>` : ''}${l.note ? `<br><span class="hint">“${esc(l.note)}”</span>` : ''}</p><time class="hint">${ago(l.at)}</time></li>`).join('')}</ul>
    `, `
      <div class="wins-head"><h2 class="section">AXEN wins</h2><button class="btn btn-ghost" data-act="win-share">${icon('plus')} Share a win</button></div>
      <p class="hint">Big moments members chose to share with all of AXEN. No comments, just high fives.</p>
      <ul class="stack wins">${winsList().map(winHtml).join('')}</ul>
      <p class="hint center">Demo: these people and totals are made up.</p>
    `)}`,
  };
}

// Messages: a deliberately simple chat. Text only, no notifications, deleted after 90 days.
const firstOf = (p) => p.name.split(' ')[0];

function messagesScreen() {
  const list = chatList(); const X = chats();
  return {
    tab: 'circle', title: 'Circle', sub: 'Messages',
    body: `
    ${circleNav('messages')}
    <p class="chat-rules">${icon('chat')} Simple chat: text only, no notifications. Messages are deleted after ${CHAT_DAYS} days. For photos, calls and alerts, switch a chat to WhatsApp.</p>
    <ul class="convos">${list.map((c) => { const w = chatWith(c); const last = chatLast(c); const n = chatUnread(c); return `
      <li><a class="card convo ${n ? 'is-unread' : ''}" href="#/chat/${c.cid}">${face(w)}
        <div class="convo-body"><b>${esc(w.name)}</b><span class="hint">${c.blocked ? 'Blocked' : c.wa.me && c.wa.them ? `${icon('phone')} On WhatsApp too` : c.origin === 'ask' ? 'From Ask for help' : esc(w.where)}</span>
          <p>${last ? `${last.from === 'me' ? 'You: ' : ''}${esc(last.text)}` : 'Say hi.'}</p></div>
        <span class="convo-meta">${last ? ago(last.at) : ''}${n ? `<span class="count">${n}</span>` : ''}</span>
      </a></li>`; }).join('')}</ul>
    <button class="btn btn-ghost btn-block" data-act="chat-new">${icon('plus')} New message</button>
    <p class="hint center">You can message anyone in your club, and anyone whose help offer you accepted (or who accepted yours).</p>
    <article class="card my-number">
      <p class="eyebrow">Your WhatsApp number</p>
      ${X.myNumber ? `<p class="card-title">${esc(X.myNumber)}</p><p class="hint">Saved for switching chats to WhatsApp. People only see it in a chat where you both chose to share.</p>
        <button class="btn btn-ghost" data-act="forget-number">Forget my number</button>`
      : '<p class="hint">Not saved. You only give it when you switch a chat to WhatsApp, and only that person sees it.</p>'}
    </article>`,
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
      <div class="row2"><button class="btn btn-ghost" data-act="wa-decline" data-id="${c.cid}">Not now</button><button class="btn btn-wa" data-act="wa-share" data-id="${c.cid}">Share mine too</button></div></div>`;
  if (c.wa.me) return `
    <div class="wa"><div><b>Waiting for ${esc(fn)}</b><span>When ${esc(fn)} shares theirs, you’ll both get a Chat on WhatsApp button.</span></div>
      <button class="btn btn-ghost" data-act="wa-cancel" data-id="${c.cid}">Take it back</button></div>`;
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
      <div class="chat-head">${face(w)}<div><b>${esc(w.name)}</b><span class="hint">${esc(w.where)}</span></div></div>
      ${c.about ? `<p class="chat-about"><span class="eyebrow">From Ask for help</span>“${esc(c.about)}”</p>` : ''}
      ${waBanner(c)}
      <ol class="msgs">${c.msgs.map((m) => (m.from === 'sys'
        ? `<li class="msg-sys">${esc(m.text)}</li>`
        : `<li class="msg msg-${m.from}"><p>${esc(m.text)}</p><time>${ago(m.at)}</time></li>`)).join('') || `<li class="msg-sys">Say hi to ${esc(fn)}.</li>`}</ol>
      ${c.blocked
        ? `<div class="chat-blocked"><p>You blocked ${esc(fn)}. They can’t message you, and they aren’t told.</p><button class="btn btn-ghost" data-act="chat-unblock" data-id="${c.cid}">Unblock</button></div>`
        : `<form class="chat-compose" data-form="chat" data-cid="${c.cid}"><input name="text" maxlength="1000" autocomplete="off" required placeholder="Message ${esc(fn)}" aria-label="Message"><button class="btn btn-primary" type="submit" aria-label="Send">${icon('send')}</button></form>
           <p class="hint center">Text only · no notifications · deleted after ${CHAT_DAYS} days</p>`}
    </div>`,
  };
}

// Ask for help: your club, people in your area (South Florida for Maya), or all of AXEN.
// Ask: your club (the default), near you, or all of AXEN.
let askFilter = 'club';
const askList = () => clubAsks().filter((a) => askFilter === 'all' || (askFilter === 'near' ? isNear(a) : a.club));

function askHtml(a) {
  const match = askMatches(a); const helped = social().helped.includes(a.aid);
  return `
  <li class="card ask ${match.length ? 'is-match' : ''}">
    <div class="post-top">${face({ name: a.name })}<div><b>${esc(a.name)}</b><span class="hint">${esc(askWhere(a))} · ${ago(a.at)}</span></div><span class="chip">${esc(a.tag)}</span></div>
    <p class="post-text">${esc(a.text)}</p>
    ${match.length ? `<p class="match">★ You know this: ${match.map(esc).join(', ')}</p>` : ''}
    <div class="post-foot">
      <span class="hint">${a.offers ? `${a.offers} offer${a.offers === 1 ? '' : 's'} so far` : 'No offers yet'}</span>
      <button class="btn ${helped ? 'btn-done' : match.length ? 'btn-primary' : 'btn-ghost'}" data-act="ask-help" data-id="${a.aid}" ${helped ? 'disabled' : ''}>${helped ? `${icon('check')} Offered` : `${icon('hand')} I can help`}</button>
    </div>
  </li>`;
}

function askScreen() {
  const mine = myAsks(); const X = social();
  return {
    tab: 'circle', title: 'Circle', sub: 'Ask for help', wide: true,
    body: `
    ${circleNav('ask')}
    ${cols(`
      <section class="ask-intro">
        <h2 class="hello-title">Ask for help</h2>
        <p class="hint">Stuck on something for your goal? Ask your club, people near you, or all of AXEN. People who can help offer, and you chat once you accept.</p>
        <button class="btn btn-primary btn-block" data-act="ask-new">${icon('plus')} Ask for help</button>
      </section>
      ${mine.length ? `<h2 class="section">Your asks</h2><ul class="stack">${mine.map((a) => `
        <li class="card ask ask-mine">
          <div class="post-top"><div><b>You asked</b><span class="hint">${ago(a.at)} · ${esc(a.tag)} · ${esc(askScopeText(a.scope || 'all'))}</span></div></div>
          <p class="post-text">${esc(a.text)}</p>
          ${a.offers.length ? `<ul class="offers">${a.offers.map((o, i) => `
            <li>${face({ name: o.name })}<div><b>${esc(o.name)}</b><span class="hint">${esc(o.where)}</span><p>“${esc(o.text)}”</p></div>
              ${a.accepted.includes(i) ? `<span class="chip chip-done">${icon('check')} Chatting</span>` : `<button class="btn btn-primary" data-act="ask-accept" data-id="${a.aid}" data-i="${i}">Accept</button>`}</li>`).join('')}</ul>`
            : '<p class="hint">No offers yet. We’ll let you know when someone offers.</p>'}
          <button class="btn btn-ghost btn-block" data-act="ask-solve" data-id="${a.aid}">${icon('check')} Solved: close this ask</button>
        </li>`).join('')}</ul>` : ''}
      <h2 class="section">You can help with</h2>
      <div class="skills">${X.skills.map((k) => `<span class="chip">${esc(k)}</span>`).join('')}<button class="chip chip-add" data-act="skills-edit">${icon('edit')} Edit</button></div>
      <p class="hint">Asks that need these skills are marked for you.</p>
    `, `
      <h2 class="section">Asks</h2>
      <div class="seg ask-filter" role="tablist">
        <button role="tab" aria-selected="${askFilter === 'club'}" data-act="ask-filter" data-k="club">My club</button>
        <button role="tab" aria-selected="${askFilter === 'near'}" data-act="ask-filter" data-k="near">Near me</button>
        <button role="tab" aria-selected="${askFilter === 'all'}" data-act="ask-filter" data-k="all">All of AXEN</button>
      </div>
      <p class="hint ask-area">${{ club: `From people in ${esc(myClub().name)}. You might see them Tuesday.`, near: `From AXEN members in ${esc(myArea())}, where you live.`, all: 'From AXEN members in every club, in person and virtual.' }[askFilter]}</p>
      <ul class="stack asks">${askList().map(askHtml).join('') || `<li class="hint ask-none">Nothing here yet. Try another filter, or ask something yourself.</li>`}</ul>
      <p class="hint center">Demo: these people and asks are made up.</p>
    `)}`,
  };
}

// ---- Coming this week? ---------------------------------------------------------
// Members come when they can, so the app asks every week and assumes nothing.

function rsvpBlock(when) {
  const r = rsvp(); const t = rsvpTally(); const role = myRole();
  const day = when === 'Tonight' ? 'tonight' : when === 'Tomorrow' ? 'tomorrow' : when;
  const others = t.yes.filter((p) => !p.me);
  const who = `<div class="attending">
      ${t.yes.length ? `<span class="faces">${t.yes.slice(0, 6).map((p) => face(p)).join('')}</span>` : ''}
      <span>${t.yes.length} coming${t.open.length ? ` · ${t.open.length} ha${t.open.length === 1 ? 's' : 've'}n’t said` : ''}</span>
    </div>`;
  if (!r.me) {
    return `
    <div class="rsvp">
      <p class="rsvp-q">Coming ${esc(day)}?</p>
      <div class="row2"><button class="btn btn-primary" data-act="rsvp-yes">I’ll be there</button><button class="btn btn-ghost" data-act="rsvp-no">Can’t make it</button></div>
      <p class="hint">Come when you can. ${others.length} ${others.length === 1 ? 'is' : 'are'} coming${others.some((p) => CIRCLE.some((c) => c.id === p.id)) ? `, including ${esc(names(others.filter((p) => CIRCLE.some((c) => c.id === p.id)).map((p) => p.id)))}` : ''}.</p>
    </div>`;
  }
  if (r.me === 'yes') {
    return `
    <div class="rsvp">
      <p class="rsvp-state is-yes">${icon('check')} You’re coming <button class="link" data-act="rsvp-change">Change</button></p>
      ${who}
      ${tonightBlock()}
      <div class="rsvp-btns">
        <button class="btn btn-ghost" data-act="rsvp-cal">${icon('cal')} Add to calendar</button>
        ${role === 'Scribe' ? `<a class="btn btn-ghost" href="#/scribe">${icon('edit')} Scribe sheet</a>` : ''}
      </div>
    </div>`;
  }
  return `
    <div class="rsvp">
      <p class="rsvp-state is-no">You’re away this time <button class="link" data-act="rsvp-change">Change</button></p>
      ${r.ahead ? `<p class="meta">${icon('check')} Your AXEN Items were sent ahead</p>` : `<button class="btn btn-ghost" data-act="rsvp-no">Send your Items ahead</button>`}
      ${r.cover ? `<p class="meta">${icon('check')} ${esc(first(byId(r.cover)))} is covering ${esc(r.coverRole || role)}</p>` : r.coverAsked ? '<p class="meta">Asked the circle to cover your role</p>' : ''}
      ${who}
    </div>`;
}

// Tonight's circle, once the Facilitator has set the circles. Until then, a line on how it works.
function tonightBlock() {
  const c = myNight(); const role = myRole();
  if (!c) return `<p class="hint">Circles of 4–5 are made on the night from who’s coming.</p>`;
  const others = c.people.filter((id) => id !== 'maya');
  return `
    <div class="tonight">
      <p class="eyebrow">Tonight · Circle ${c.i + 1}</p>
      <div class="attending"><span class="faces">${others.map((id) => face(byId(id))).join('')}</span><span>with ${esc(names(others))}</span></div>
      ${role ? `<p class="meta">You’re the <b>${esc(role)}</b> · ${esc(ROLE_HINTS[role])}</p>` : ''}
      <a class="btn btn-primary btn-block" href="#/meeting">${icon('play')} Open circle sharing</a>
    </div>`;
}

// Who's coming, for whoever runs the meeting: faces for the yeses, then names for the rest.
function rsvpList() {
  const t = rsvpTally();
  const row = (p, k) => { const r = rsvpOf(p.id); return `
    <li class="rsvp-${k}">${face(p)}<span><b>${esc(p.me ? 'You' : first(p))}</b>${k === 'no' && (r.why || (r.out || []).length || r.ahead) ? `<small>${esc(r.why || '')}${(r.out || []).length || r.ahead ? ' Items sent ahead.' : ''}</small>` : ''}</span>
      <em>${k === 'no' ? 'Away' : 'Hasn’t said'}</em></li>`; };
  return `
    <div class="attending rsvp-yeses"><span class="faces">${t.yes.slice(0, 7).map((p) => face(p)).join('')}</span><span>${t.yes.length} coming</span></div>
    <ul class="rsvp-list">${t.no.map((p) => row(p, 'no')).join('')}${t.open.map((p) => row(p, 'open')).join('')}</ul>`;
}

// ---- Facilitator tools (demo: "View as: Facilitator" or "Stand-in") -----------

const first = (p) => (p ? p.name.split(/\s+/)[0] : '');
const agoText = (d) => { const n = dayDiff(new Date(d.replace(/-/g, '/')), today()); return n <= 0 ? 'today' : n === 1 ? 'yesterday' : `${n} days ago`; };
const attDots = (id) => `<span class="att" aria-label="Attendance, last 6 meetings">${(lead().attendance[id] || []).map((x) => `<i class="${x ? 'on' : ''}"></i>`).join('') || '<small>New: no meetings yet</small>'}</span>`;
const whenWord = () => { const t = today(); const m = nextMeeting(t); const d = dayDiff(t, m); return d === 0 ? 'Tonight' : d === 1 ? 'Tomorrow' : fmt(m, { weekday: 'long' }); };
const names = (ids) => { const n = ids.map((id) => first(byId(id))); return n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`; };

function leadTodo() { const L = lead(); return isLead() ? L.requests.length + L.gates.length + needsCheckIn().filter((p) => !L.nudged.includes(p.id)).length : 0; }

// Home: what needs the person running the meeting.
function leadCard() {
  const L = lead(); const n = leadTodo(); const X = night();
  return `
  <a class="card card-link card-lead" href="#/lead">
    <p class="eyebrow">${icon('users')} ${isLead() ? `You facilitate ${esc(myClub().name)}` : 'You’re stepping in'}</p>
    <p class="card-title">${host() === 'maya' ? `You’re running ${esc(whenWord().toLowerCase() === 'tonight' ? 'tonight' : whenWord())}` : `${esc(first(byId(host())))} is running ${esc(whenWord())}`}</p>
    <p class="meta">${rsvpTally().yes.length} coming · ${X.confirmed ? `${nightCircles().length} circles set` : 'circles not made yet'}${n ? ` · ${n} thing${n === 1 ? '' : 's'} need you` : ''}</p>
  </a>`;
}
// Home, stand-in view: Barry's request.
function standinCard() {
  const X = standin();
  if (X.accepted && night().done) return `<article class="card card-lead"><p class="eyebrow">${icon('check')} You stepped in</p><p class="card-title">Thanks for running the meeting</p><p class="meta">It counts toward Level V: Lead an AXEN.</p></article>`;
  if (X.accepted) return leadCard();
  if (X.declined) return `<article class="card card-lead"><p class="eyebrow">Stepping in</p><p class="meta">You told Barry not this time. No problem. <button class="link" data-act="standin-yes">Actually, I can</button></p></article>`;
  return `
  <article class="card card-lead standin-ask">
    <p class="eyebrow">${icon('users')} Barry asked you</p>
    <p class="card-title">Can you step in and run ${esc(whenWord())}’s meeting?</p>
    <p class="hint">You’d get that night’s tools: who’s coming, making circles, and running the Opening and Goal call. It counts toward Level V: Lead an AXEN.</p>
    <div class="row2"><button class="btn btn-primary" data-act="standin-yes">Yes, I’ll run it</button><button class="btn btn-ghost" data-act="standin-no">Not this time</button></div>
  </article>`;
}

function leadScreen() {
  if (!isLead() && !isStandin()) return null;
  const L = lead(); const c = myClub(); const virt = isVirtual(); const people = roster();
  const tally = rsvpTally(); const X = night(); const h = byId(host());
  const head = (eyebrow, title, sub) => `<section class="lead-head"><p class="eyebrow">${eyebrow}</p><h1 class="hello-title">${title}</h1><p class="hello-sub">${sub}</p></section>`;
  if (isStandin() && !canRun()) {
    return { tab: 'circle', title: 'Circle', sub: 'Stepping in', body: `${circleNav('lead')}${head('Stepping in', esc(whenWord()), `${esc(c.name)} · ${circleWhen(c)}`)}${standinCard()}` };
  }
  const runCard = `
    <article class="card card-meet-lead">
      <p class="eyebrow">Next meeting · ${esc(whenWord())}, 7:00 PM</p>
      <p class="card-title">${h.me ? 'You’re running it' : `${esc(first(h))} is running it`}</p>
      <p class="label">${tally.yes.length} coming · ${tally.no.length} away · ${tally.open.length} ha${tally.open.length === 1 ? 's' : 've'}n’t said</p>
      ${rsvpList()}
      ${tally.open.length ? `<button class="btn btn-ghost btn-block" data-act="rsvp-remind" ${rsvp().reminded ? 'disabled' : ''}>${rsvp().reminded ? `${icon('check')} Reminder sent` : `${icon('send')} Remind ${esc(names(tally.open.map((p) => p.id)))}`}</button>` : ''}
      <a class="btn btn-primary btn-block" href="#/circles">${icon('users')} ${X.confirmed ? `Tonight’s circles · ${nightCircles().length} set` : 'Make tonight’s circles'}</a>
      <a class="btn btn-ghost btn-block" href="#/night">${icon('play')} Run the night</a>
      ${L.meetings[0] ? `<p class="hint">Last meeting: ${L.meetings[0].here} of ${L.meetings[0].of} there, in ${L.meetings[0].circles || 3} circles.</p>` : ''}
    </article>`;
  if (isStandin()) {
    return {
      tab: 'circle', title: 'Circle', sub: 'Stepping in', wide: true,
      body: `${circleNav('lead')}${head('You’re stepping in', esc(whenWord()), `${esc(c.name)} · ${virt ? 'On video' : esc(L.venue || c.place)}`)}
      ${cols(runCard, `<article class="card"><p class="eyebrow">Stepping in</p><p>Barry asked you to run this meeting. You have that night’s tools: who’s coming, circles and roles, and running the Opening and Goal call.</p>
        <p class="hint">Join requests, Level gate sign-offs and club settings stay with Barry. Your tools end when the meeting is over.</p></article>`)}`,
    };
  }
  const todo = [
    ...L.gates.map((g) => { const p = byId(g.id); const Lv = LEVELS[g.level - 1]; return `
      <li class="card todo">${face(p)}<div class="todo-body"><b>Sign off ${esc(first(p))}’s gate</b><span class="hint">Finished Level ${Lv.roman}’s gate: ${esc(Lv.gate)}. Signing off opens Level ${LEVELS[g.level].roman}.</span></div>
        <button class="btn btn-primary" data-act="lead-signoff" data-id="${p.id}">Sign off</button></li>`; }),
    ...needsCheckIn().map((p) => { const done = L.nudged.includes(p.id); return `
      <li class="card todo">${face(p)}<div class="todo-body"><b>Check in with ${esc(first(p))}</b><span class="hint">Missed the last 2 meetings.</span></div>
        <button class="btn ${done ? 'btn-done' : 'btn-primary'}" data-act="lead-nudge" data-id="${p.id}">${done ? `${icon('check')} Sent` : 'Nudge'}</button></li>`; }),
  ];
  const facs = facilitators();
  return {
    tab: 'circle', title: 'Circle', sub: 'Facilitator tools', wide: true,
    body: `
    ${circleNav('lead')}
    ${head('You facilitate', esc(c.name), `${virt ? 'On video' : esc(L.venue || c.place)} · ${circleWhen(c)} · ${people.length} members`)}
    ${cols(`${runCard}
      <h2 class="section">Join requests${L.requests.length ? ` <span class="count">${L.requests.length}</span>` : ''}</h2>
      ${L.requests.length ? `<ul class="stack">${L.requests.map((r) => `
        <li class="card request">
          <div class="request-top">${face({ name: r.name })}<div><b>${esc(r.name)}</b><span class="hint">${esc(virt ? r.vcity : r.city)} · asked ${agoText(r.asked)}</span></div></div>
          <p class="statement-s"><span class="eyebrow">Dream</span>${esc(r.dream)}</p>
          ${r.note ? `<p class="note">“${esc(r.note)}”</p>` : ''}
          <div class="row2"><button class="btn btn-ghost" data-act="lead-decline" data-id="${r.rid}">Decline</button><button class="btn btn-primary" data-act="lead-approve" data-id="${r.rid}">${icon('check')} Approve</button></div>
        </li>`).join('')}</ul>` : '<p class="empty">No requests right now. Share your club code to invite someone.</p>'}

      <h2 class="section">Needs you</h2>
      ${todo.length ? `<ul class="stack">${todo.join('')}</ul>` : '<p class="empty">All caught up.</p>'}
    `, `
      <h2 class="section">Facilitators</h2>
      <ul class="circle roster">${facs.map((id) => { const p = byId(id); const tag = id === 'barry' ? 'Founder' : p.me ? 'Co-founder (you)' : 'Co-Facilitator'; return `
        <li><div class="fac-row">${face(p)}<span class="c-body"><b>${esc(p.name)}</b><span>${tag}</span></span>
          ${L.cofacs.includes(id) ? `<button class="btn btn-ghost btn-sm" data-act="cofac-remove" data-id="${id}">Remove</button>` : ''}</div></li>`; }).join('')}</ul>
      ${L.stepIn ? `<p class="hint">${icon('check')} You asked ${esc(first(byId(L.stepIn)))} to step in ${esc(whenWord())}.</p>` : ''}
      <div class="row2 settings-btns"><button class="btn btn-ghost" data-act="cofac-add">${icon('plus')} Co-Facilitator</button><button class="btn btn-ghost" data-act="stepin-ask">${icon('users')} Ask to step in</button></div>
      <p class="hint">A co-Facilitator can do everything you can, for as long as you choose. Someone stepping in gets one night’s tools.</p>

      <h2 class="section">Members</h2>
      <ul class="circle roster">${people.map((p) => `
        <li>${p.me ? '<a href="#/profile">' : `<button data-act="member" data-id="${p.id}">`}${face(p)}
          <span class="c-body"><b>${esc(p.name)}${p.me ? ' (you)' : ''}${p.fresh ? ' <span class="chip chip-now">New</span>' : ''}</b>${attDots(p.id)}</span>
          <span class="c-lvl">Level ${LEVELS[p.level - 1].roman}</span>
        ${p.me ? '</a>' : '</button>'}</li>`).join('')}</ul>
      <p class="hint">Dots: attendance at the last 6 meetings.</p>

      <h2 class="section">Invite</h2>
      <article class="card invite">
        <p class="eyebrow">Club code</p>
        <p class="code-big">${esc(leadCode())}</p>
        <p class="hint">Give this to someone you’ve met. It lets them join without sending a request.</p>
        <div class="row2"><button class="btn btn-primary" data-act="lead-copy">${icon('copy')} Copy</button><button class="btn btn-ghost" data-act="lead-newcode">New code</button></div>
      </article>

      <h2 class="section">Club settings</h2>
      <article class="card">
        <dl class="facts">
          <div><dt>${virt ? 'Video link' : 'Where'}</dt><dd>${esc(virt ? L.link : (L.venue || c.place))}</dd></div>
          <div><dt>When</dt><dd>${circleWhen(c)}</dd></div>
          <div><dt>Members</dt><dd>${people.length}</dd></div>
        </dl>
        <div class="row2 settings-btns"><button class="btn btn-ghost" data-act="lead-settings">${icon('edit')} Edit</button><button class="btn btn-ghost" data-act="lead-message">${icon('send')} Message all</button></div>
      </article>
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
    <article class="card ncircle ${c.people.includes('maya') ? 'is-mine' : ''}">
      <div class="ncircle-top"><b class="circ-name">Circle ${c.i + 1}</b><span class="hint">${c.people.length} people${c.people.includes('maya') ? ' · yours' : ''}</span></div>
      <ul class="ncircle-people">${c.people.map((id) => { const p = byId(id); const r = Object.keys(c.roles).find((k) => c.roles[k] === id); return `
        <li><button data-act="circle-move" data-id="${id}">${face(p)}<span><b>${esc(p.me ? 'You' : p.name)}${p.fresh ? ' <span class="chip chip-now">New</span>' : ''}</b>${r ? `<small>${r}</small>` : ''}</span></button></li>`; }).join('')}</ul>
      <div class="ncircle-roles">${ROLES.map((r) => `<button data-act="night-role" data-i="${c.i}" data-role="${r}"><small>${r}</small><b>${esc(first(byId(c.roles[r])) || 'Pick')}</b></button>`).join('')}</div>
    </article>`;
  const half = Math.ceil(cs.length / 2);
  return {
    tab: 'circle', title: 'Tonight’s circles', back: '#/lead', wide: true,
    body: `
    <section class="lead-head">
      <p class="eyebrow">${esc(whenWord())} · ${coming.length} coming</p>
      <h1 class="hello-title">Tonight’s circles</h1>
      <p class="hello-sub">${X.confirmed ? 'Set. Tap a person to move them, or a role to change who has it.' : 'Suggested from who’s coming: last week’s circles where they fit, with new and returning people spread out. Roles go to whoever has done them least.'}</p>
    </section>
    ${cols(cs.slice(0, half).map(card).join('') || '<p class="empty">Nobody has said yes yet.</p>', `${cs.slice(half).map(card).join('')}
      ${X.confirmed
        ? `<p class="card scribe-done">${icon('check')} Circles set. Everyone sees their circle and role.</p><button class="btn btn-ghost btn-block" data-act="circles-remake">Start over from who’s coming</button>`
        : `<button class="btn btn-primary btn-block" data-act="circles-confirm">${icon('check')} Confirm circles</button><p class="hint">Everyone sees their circle and role once you confirm. You can still change them at the door.</p>`}
      <button class="btn btn-ghost btn-block" data-act="walkin">${icon('plus')} Add someone who turned up</button>
      ${notIn.length ? `<p class="label">Not in a circle tonight</p><p class="hint">${notIn.map((p) => `${esc(p.me ? 'You' : first(p))} (${rsvpOf(p.id).a === 'no' ? 'away' : 'hasn’t said'})`).join(' · ')}</p>` : ''}`)}`,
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
    <li class="${on ? 'on' : ''}"><button class="tick" data-act="night-check" data-l="${l}" data-k="${k}" aria-pressed="${on}" aria-label="Done">${icon('check')}</button><div><b>${title}</b><p class="hint">${desc()}</p></div></li>`; }).join('')}</ul>`;
  return {
    tab: 'circle', title: 'Run the night', back: '#/lead', wide: true,
    body: `
    <section class="lead-head">
      <p class="eyebrow">${esc(whenWord())} · ${rsvpTally().yes.length} coming · ${cs.length} circles</p>
      <h1 class="hello-title">Run the night</h1>
      <p class="hello-sub">Ninety minutes, three parts.</p>
    </section>
    ${cols(`
      <h2 class="section">Opening · 0–15</h2>
      ${list(OPENING, 'opening')}
      <h2 class="section">Circle sharing · 15–75</h2>
      <article class="card">
        <p class="card-title">${X.confirmed ? `${cs.length} circles set` : 'Circles not set yet'}</p>
        <p class="hint">Split into circles of 4–5. Each one runs itself: the Time Keeper keeps the clock, the Scribe records Items, the Accountability Caller reads last week’s.</p>
        <a class="btn ${X.confirmed ? 'btn-ghost' : 'btn-primary'} btn-block" href="#/circles">${icon('users')} ${X.confirmed ? 'See circles' : 'Make circles'}</a>
        ${mine ? `<a class="btn btn-primary btn-block" href="#/meeting">${icon('play')} Open your circle (Circle ${mine.i + 1})</a>` : ''}
      </article>
    `, `
      <h2 class="section">Goal call · 75–90</h2>
      ${list(GOALCALL, 'goalcall')}
      ${X.done
        ? `<p class="card scribe-done">${icon('check')} Meeting saved. See you on the mountaintop!</p>`
        : `<button class="btn btn-primary btn-block" data-act="night-end">End the night</button><p class="hint">Saves who came. Each circle’s Scribe posts their Items.</p>`}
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
const CLOCK_CUE = { '': 'Open · Share · Commit. Knock at 2 minutes left.', knock: 'Knock knock: 2 minutes left. Time to commit next week’s AXEN Items.', over: 'Time. Move on once they’ve committed.' };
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
      <section class="lead-head"><p class="eyebrow">Meeting wrap-up</p><h1 class="hello-title">Nice work.</h1>
        <p class="hello-sub">${s.here} of ${n} here tonight.</p></section>
      <p class="hint center">Next: the Goal call. Leverage, wins, and the close: “See you on the mountaintop!”</p>
      <div class="card stats">
        <div class="stat"><b>${s.done}</b><span>Done</span></div><div class="stat"><b>${s.flearn}</b><span>Flearned</span></div><div class="stat"><b>${s.foid}</b><span>Foided</span></div>
      </div>
      <h2 class="section">Next week’s AXEN Items</h2>
      <ul class="history">${MTG.people.map((id) => { const p = byId(id); return `
        <li class="h-week"><div class="h-top"><time>${esc(p.name)}${MTG.here[id] ? '' : ' · away'}</time><span class="hint">${tallyText(MTG.out[id])}</span></div>
          <ul class="wk-items">${(MTG.next[id] || []).filter((t) => t.trim()).map((t) => `<li><p class="h-text">${esc(t)}</p></li>`).join('') || '<li><p class="hint">Not set yet</p></li>'}</ul></li>`; }).join('')}</ul>
      <button class="btn btn-primary btn-block" data-act="mtg-save">Save and end meeting</button>
      <button class="btn btn-ghost btn-block" data-act="mtg-prev">Back</button>`,
    };
  }
  const id = MTG.people[i]; const p = byId(id); const here = MTG.here[id];
  const tk = byId(MTG.roles['Time Keeper']); const sc = byId(MTG.roles.Scribe);
  const nxt = i < n - 1 ? byId(MTG.people[i + 1]) : null;
  return {
    tab: 'circle', title: 'Circle sharing', back: canRun() ? '#/night' : '#/',
    after: clockPaint,
    body: `${AGENDA}${steps}
    <p class="eyebrow center">Report back · ${i + 1} of ${n}</p>
    <section class="mtg-person">
      ${face(p, 'face-xl')}
      <h1 class="hero-name">${esc(p.name)}${p.me ? ' (you)' : ''}</h1>
      <button class="chip mtg-here ${here ? 'chip-done' : ''}" data-act="mtg-here">${here ? `${icon('check')} Here` : 'Away · tap if here'}</button>
    </section>
    <article class="card mtg-item">
      <p class="eyebrow">Last week, ${esc(first(p))} said they’d${MTG.ahead[id] ? ' · <b>sent ahead</b>' : ''}</p>
      ${p.items.length ? `<p class="label">How did each go? · Scribe: ${esc(first(sc))}</p>
      <ol class="report-items">${p.items.map((t, j) => `<li><p class="it-text">${esc(t)}</p>${outPick(`mtg-out-${j}`, (MTG.out[id] || [])[j], `data-mtg-out="${j}"`)}</li>`).join('')}</ol>`
        : '<p class="item-text">Nothing yet: this is their first meeting.</p>'}
    </article>
    <div class="field"><span>Next week, ${esc(first(p))} will… (up to ${MAX_ITEMS})</span>${nextFields(MTG.next[id] || [], 'mtg')}</div>
    <article class="card mtg-timer">
      <div class="mtg-timer-top">
        <div><p class="eyebrow">Time Keeper · ${esc(first(tk))}</p><b class="mtg-clock" id="clock">${clockText()}</b></div>
        <button class="btn btn-ghost" id="clock-btn" data-act="mtg-clock">Start</button>
      </div>
      <div class="mtg-bar" style="--knock:${pct(turnSecs() - 120, turnSecs())}%"><span id="clock-bar"></span></div>
      <p class="mtg-cue" id="clock-cue">${CLOCK_CUE['']}</p>
      <div class="mtg-turn"><span>Each turn</span><button class="icon-btn" data-act="mtg-turn" data-d="-1" aria-label="Shorter" ${MTG.turn <= 8 ? 'disabled' : ''}>−</button><b>${MTG.turn} min</b><button class="icon-btn" data-act="mtg-turn" data-d="1" aria-label="Longer" ${MTG.turn >= 12 ? 'disabled' : ''}>+</button></div>
    </article>
    <div class="row2 mtg-nav">
      <button class="btn btn-ghost" data-act="mtg-prev" ${i === 0 ? 'disabled' : ''}>Back</button>
      <button class="btn btn-primary" data-act="mtg-next">${nxt ? `Next: ${esc(first(nxt))}` : 'Wrap up'}</button>
    </div>`,
  };
}

// The Scribe sheet: record each person's result, notes and next AXEN Item as they
// share, then post them to the circle thread (the handbook: "records and posts them").
function scribeRowHtml(p) {
  const r = scribeRow(p.id); const away = rsvpOf(p.id).a === 'no';
  return `
  <article class="card scribe-row ${away ? 'is-away' : ''}">
    <div class="scribe-who">${face(p)}<div><b>${esc(p.name)}${p.me ? ' (you)' : ''}</b><span class="hint">${away ? `Away${r.ahead ? ' · sent their Items ahead' : ''}` : rsvpOf(p.id).a === 'yes' ? 'Coming' : 'Hasn’t said'}</span></div></div>
    <p class="label">Last week’s Items</p>
    ${p.items.length ? `<ol class="report-items">${p.items.map((t, j) => `<li><p class="scribe-item">${esc(t)}</p>${outPick(`sc-out-${p.id}-${j}`, r.out[j], `data-sc-out="${j}" data-id="${p.id}"`)}</li>`).join('')}</ol>` : '<p class="scribe-item">First meeting: no Items yet.</p>'}
    <label class="field"><span>Notes: wins, obstacles, asks</span><textarea rows="2" data-sc="notes" data-id="${p.id}" placeholder="A line or two">${esc(r.notes)}</textarea></label>
    <div class="field"><span>Next week, ${p.me ? 'I' : esc(first(p))} will… (up to ${MAX_ITEMS})</span>${nextFields(r.next, 'sc', p.id, 'They say it aloud; you write it here')}</div>
  </article>`;
}
function scribeScreen() {
  const X = scribe(); const people = scribePeople().map(byId); const half = Math.ceil(people.length / 2);
  const m = nextMeeting(today()); const c = myNight(); const sc = c && byId(c.roles.Scribe);
  if (!c) {
    return { tab: 'circle', title: 'Scribe sheet', back: '#/', body: `<section class="lead-head"><p class="eyebrow">Scribe sheet</p><h1 class="hello-title">Not yet</h1>
      <p class="hello-sub">Circles and roles are set on the night. Once yours is, the Scribe sheet lists your circle here.</p></section>` };
  }
  return {
    tab: 'circle', title: 'Scribe sheet', back: '#/', wide: true,
    body: `
    <section class="lead-head">
      <p class="eyebrow">${isScribe() ? 'You’re the Scribe' : `Scribe: ${esc(sc ? sc.name : '')}`} · Circle ${c.i + 1} · ${fmt(m, { weekday: 'long', month: 'short', day: 'numeric' })}</p>
      <h1 class="hello-title">Scribe sheet</h1>
      <p class="hello-sub">As each person shares, record how last week went and what they’ll do next. Then post it all to your circle.</p>
    </section>
    ${X.posted ? `<p class="card scribe-done">${icon('check')} Posted to your circle. Changes? Post again.</p>` : ''}
    ${cols(people.slice(0, half).map(scribeRowHtml).join(''), `${people.slice(half).map(scribeRowHtml).join('')}
      <button class="btn btn-primary btn-block" data-act="scribe-post">${icon('send')} Post Items to the circle</button>
      <p class="hint">Only your circle sees the thread. Your own next steps become your AXEN Items.</p>`)}`,
  };
}

// ---- Welcome, sign in and sign up --------------------------------------------
// A demo: no email is sent. Any 6 digits work as the code.

function welcomeScreen() {
  return {
    auth: true, welcome: true,
    body: `
    <section class="welcome">
      <div class="welcome-top">
        ${AXW}
        <p class="welcome-tag">A get things done kind of club</p>
      </div>
      <div class="welcome-body">
        <h1 class="welcome-line">See you on the mountaintop.</h1>
        <p class="welcome-sub">Write the goals that matter. Report back every week. Climb with your circle.</p>
        <a class="btn btn-primary btn-block btn-join" href="#/signup">Join AXEN</a>
        <a class="btn btn-ghost btn-block btn-member" href="#/signin">I’m a member · Sign in</a>
        ${installBtn('btn-ghost btn-install')}
        <p class="welcome-fine">Action + the Zen of that action = <b>AXEN</b></p>
      </div>
    </section>`,
  };
}

const authPage = (back, inner) => `
  <section class="auth">
    <a class="auth-back top-btn" href="${back}" aria-label="Back">${icon('back')}</a>
    <span class="wordmark auth-mark" role="img" aria-label="AXEN"></span>
    ${inner}
  </section>`;

function signinScreen() {
  return {
    auth: true,
    body: authPage('#/welcome', `
      <p class="eyebrow">Sign in</p>
      <h1 class="auth-title">Welcome back</h1>
      <p class="hint">Enter your email and we’ll send you a 6-digit code. No password to remember.</p>
      <form class="form" data-form="signin">
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com" value="${esc(pending()?.mode === 'signin' ? pending().email : '')}"></label>
        <button class="btn btn-primary btn-block" type="submit">${icon('mail')} Send me a code</button>
      </form>
      <p class="auth-switch">New to AXEN? <a href="#/signup">Join</a></p>`),
  };
}

function signupScreen() {
  const p = pending()?.mode === 'signup' ? pending() : {};
  return {
    auth: true,
    body: authPage('#/welcome', `
      <p class="eyebrow">Join AXEN</p>
      <h1 class="auth-title">Start your climb</h1>
      <p class="hint">Tell us who you are. We’ll email you a code to confirm it’s you.</p>
      <form class="form" data-form="signup">
        <label class="field"><span>Your name</span><input name="name" autocomplete="name" required placeholder="First and last name" value="${esc(p.name || '')}"></label>
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com" value="${esc(p.email || '')}"></label>
        <button class="btn btn-primary btn-block" type="submit">${icon('mail')} Send me a code</button>
      </form>
      <p class="auth-switch">Already a member? <a href="#/signin">Sign in</a></p>`),
  };
}

function codeScreen() {
  const p = pending() || {};
  return {
    auth: true,
    after: () => {
      wireCode($('#view'), codeEntered);
      resendTimer($('#resend'));
    },
    body: authPage(p.mode === 'signup' ? '#/signup' : '#/signin', `
      <p class="eyebrow">Check your email</p>
      <h1 class="auth-title">Enter your code</h1>
      <p class="hint">We sent a 6-digit code to <b>${esc(maskEmail(p.email || ''))}</b>. It works for 10 minutes.</p>
      <div class="code" role="group" aria-label="6-digit code">
        ${Array.from({ length: 6 }, (_, i) => `<input class="code-box" inputmode="numeric" pattern="[0-9]*" ${i === 0 ? 'autocomplete="one-time-code"' : 'autocomplete="off"'} aria-label="Digit ${i + 1}">`).join('')}
      </div>
      <p class="code-status" aria-live="polite">Demo: any 6 digits work.</p>
      <button class="btn btn-ghost btn-block" id="resend" data-act="resend">Send a new code</button>
      <p class="auth-switch"><a href="${p.mode === 'signup' ? '#/signup' : '#/signin'}">Use a different email</a></p>`),
  };
}

function codeEntered() {
  const box = $('.code'); const status = $('.code-status');
  box.classList.add('checking'); status.textContent = 'Checking…';
  $$('.code-box').forEach((b) => b.blur());
  setTimeout(() => {
    if (pending()?.mode === 'signup') { location.hash = '#/setup'; return; }
    signIn(); location.hash = '#/';
    highFive(`Welcome back, ${firstName()}!`);
  }, 700);
}

function setupScreen() {
  const p = pending() || {};
  return {
    auth: true,
    body: authPage('#/signup', `
      <p class="eyebrow">Join AXEN · step 1 of 2</p>
      <h1 class="auth-title">About you</h1>
      <p class="hint">Your circle will see this. You can change it any time.</p>
      <form class="form" data-form="setup">
        <label class="photo-pick">
          <input type="file" name="photo" accept="image/*">
          <span class="photo-ph">${icon('camera')}</span>
          <span class="photo-label">Add a photo</span>
        </label>
        <label class="field"><span>Your name</span><input name="name" autocomplete="name" required value="${esc(p.name || '')}"></label>
        <label class="field"><span>City</span><input name="city" autocomplete="address-level2" placeholder="Fort Lauderdale, FL" value="${esc(p.city || '')}"></label>
        <button class="btn btn-primary btn-block" type="submit">Next: find your club</button>
      </form>`),
  };
}

function circleCard(c) {
  const f = facilitator(c); const virt = c.kind === 'virtual';
  return `
  <li class="circ">
    <div class="circ-top"><b class="circ-name">${esc(c.name)}</b><span class="chip ${virt ? 'chip-virtual' : ''}">${virt ? 'Virtual' : 'In person'}</span></div>
    <p class="meta">${icon(virt ? 'video' : 'pin')} ${virt ? 'Video call · join from anywhere' : `${esc(c.place)} · ${esc(c.city)}`}</p>
    <p class="meta">${icon('cal')} ${circleWhen(c)}</p>
    <div class="circ-foot">
      ${face(f)}
      <span class="circ-fac"><b>${esc(f.name)}</b><br>Facilitator · ${c.members} members</span>
      <button class="btn btn-primary" data-act="ask-join" data-id="${c.id}">Ask to join</button>
    </div>
  </li>`;
}

let circleTab = 'person';
function circleScreen() {
  const p = pending() || {}; const city = p.city || '';
  const list = findClubs(circleTab, city);
  const near = circleTab === 'person';
  return {
    auth: true,
    body: authPage('#/setup', `
      <p class="eyebrow">Join AXEN · step 2 of 2</p>
      <h1 class="auth-title">Find your club</h1>
      <p class="hint">An AXEN club meets every week. Come when you can: on the night you split into circles of 4–5 to report back and cheer each other on. Meet in person, or on video from anywhere.</p>
      <details class="code-shortcut">
        <summary>Have a club code from a Facilitator?</summary>
        <form class="inline-form" data-form="circle-code">
          <label class="field"><span>Club code</span><input name="code" required autocapitalize="characters" placeholder="e.g. FTL-AXEN"></label>
          <button class="btn btn-primary" type="submit">Join</button>
        </form>
      </details>
      <div class="seg" role="tablist">
        <button role="tab" aria-selected="${near}" data-act="circle-tab" data-k="person">${icon('pin')} Near me</button>
        <button role="tab" aria-selected="${!near}" data-act="circle-tab" data-k="virtual">${icon('video')} Virtual</button>
      </div>
      ${near ? `
        <form class="inline-form" data-form="circle-city">
          <label class="field"><span>Your city</span><input name="city" value="${esc(city)}" placeholder="Fort Lauderdale, FL" autocomplete="address-level2"></label>
          <button class="btn btn-ghost" type="submit">Search</button>
        </form>
        ${list.length
          ? `<p class="hint">${city ? `${list.length} club${list.length === 1 ? '' : 's'} near ${esc(city)}` : 'Clubs meeting in person'}</p><ul class="circs">${list.map(circleCard).join('')}</ul>`
          : `<div class="card circ-empty">
              <p class="card-title">No AXEN club in ${esc(city)} yet.</p>
              <p class="hint">AXEN meets in person in a few cities so far. A virtual club works from anywhere.</p>
              <button class="btn btn-primary btn-block" data-act="circle-tab" data-k="virtual">${icon('video')} See virtual clubs</button>
              <button class="btn btn-ghost btn-block" data-act="notify-city">Tell me when AXEN comes to ${esc(city)}</button>
            </div>`}`
      : `<p class="hint">Anyone can join any virtual club, wherever you live. Circles meet in breakout rooms. Times are in your time zone (${esc(tzAbbr())}).</p>
         <ul class="circs">${list.map(circleCard).join('')}</ul>`}
      <p class="code-status">Demo: these clubs and places are made up.</p>`),
  };
}

function requestedScreen() {
  const p = pending() || {}; const c = CLUBS.find((x) => x.id === p.circle) || CIRCLES[0]; const f = facilitator(c);
  const virt = c.kind === 'virtual';
  return {
    auth: true,
    body: authPage('#/circle', `
      <div class="req-face">${face(f, 'face-xl')}</div>
      <p class="eyebrow">${p.joined ? 'You’re in' : 'Request sent'}</p>
      <h1 class="auth-title">${p.joined ? `Welcome to ${esc(c.name)}` : 'Almost there'}</h1>
      <p class="hint">${p.joined
        ? `${esc(f.name)} facilitates ${esc(c.name)}. Your first meeting is ${circleWhen(c)}. You’ll be put in a circle on the night.`
        : `We sent your request to <b>${esc(f.name)}</b>, who facilitates ${esc(c.name)}. They’ll confirm your spot by email, usually within a day.`}</p>
      <div class="card req-card">
        <b class="circ-name">${esc(c.name)}</b>
        <p class="meta">${icon(virt ? 'video' : 'pin')} ${virt ? 'Video call' : `${esc(c.place)} · ${esc(c.city)}`}</p>
        <p class="meta">${icon('cal')} ${circleWhen(c)}</p>
      </div>
      ${p.joined ? '' : '<p class="hint">While you wait, start your Life List and write your Dream.</p>'}
      <button class="btn btn-primary btn-block" data-act="finish-signup">Start exploring</button>
      <p class="code-status">Demo: next you’ll see Maya’s sample account.</p>`),
  };
}

function route() {
  const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
  const [a, b, c] = parts;
  if (a === 'welcome') return welcomeScreen();
  if (a === 'signin') return signinScreen();
  if (a === 'signup') return signupScreen();
  if (a === 'code') return codeScreen();
  if (a === 'setup') return setupScreen();
  if (a === 'circle') return circleScreen();
  if (a === 'requested') return requestedScreen();
  if (!a) return homeScreen();
  if (a === 'goals') return goalsScreen();
  if (a === 'goal' && b === 'dream') return dreamScreen();
  if (a === 'goal' && b === 'yearly' && c === 'edit') return yearlyEditScreen();
  if (a === 'goal' && b === 'yearly') return yearlyScreen();
  if (a === 'goal' && b === 'item') return itemScreen();
  if (a === 'goal' && b === 'habit') return habitScreen();
  if (a === 'monthly') return monthlyScreen();
  if (a === 'history') return historyScreen();
  if (a === 'life') return lifeScreen();
  if (a === 'profile' && b === 'edit') return profileEditScreen();
  if (a === 'profile') return profileScreen();
  if (a === 'level') return levelScreen(Number(b)) || homeScreen();
  if (a === 'lead') return leadScreen() || homeScreen();
  if (a === 'thread') return threadScreen();
  if (a === 'ask') return askScreen();
  if (a === 'messages') return messagesScreen();
  if (a === 'club') return clubScreen();
  if (a === 'chat') return chatScreen(b) || messagesScreen();
  if (a === 'meeting') return meetingScreen() || homeScreen();
  if (a === 'scribe') return scribeScreen();
  if (a === 'circles') return circlesScreen() || homeScreen();
  if (a === 'night') return nightScreen() || homeScreen();
  return homeScreen();
}

// ---- Rendering --------------------------------------------------------------

const TABS = [['home', '#/', 'Home'], ['goals', '#/goals', 'Goals'], ['life', '#/life', 'Life List'], ['circle', '#/thread', 'Circle'], ['profile', '#/profile', 'Profile']];
const tabs = () => TABS;

function render({ keepScroll = false } = {}) {
  // Not signed in? Start at the welcome screen. Signed in? Skip the sign-in screens.
  const go = authRedirect(location.hash.replace(/^#\/?/, '').split('/')[0] || '');
  if (go !== null) history.replaceState(null, '', `#/${go}`);
  if (!location.hash.startsWith('#/meeting')) stopClock();
  const scr = route();
  const y = window.scrollY;
  document.body.dataset.screen = (location.hash.replace(/^#\/?/, '').split('/')[0] || 'home');
  document.body.classList.toggle('is-auth', !!scr.auth);
  document.body.classList.toggle('is-welcome', !!scr.welcome);
  $('#top').classList.toggle('no-back', !scr.back);
  $('#top').innerHTML = `
    <div class="top-inner">
      ${scr.back ? `<a class="top-btn top-back" href="${scr.back}" aria-label="Back">${icon('back')}</a>` : '<span class="top-btn"></span>'}
      ${scr.home ? `<span class="wordmark" role="img" aria-label="AXEN"></span>` : `<h1 class="top-title">${esc(scr.title)}</h1>`}
      ${scr.action ? (scr.action.href
        ? `<a class="top-btn top-action" href="${scr.action.href}" aria-label="${scr.action.label}">${icon(scr.action.icon)}</a>`
        : `<button class="top-btn top-action" data-act="${scr.action.act}" aria-label="${scr.action.label}">${icon(scr.action.icon)}</button>`)
        : '<span class="top-btn"></span>'}
    </div>
    ${scr.sub ? `<p class="top-sub">${esc(scr.sub)}</p>` : ''}`;
  $('#view').innerHTML = scr.auth ? scr.body : `<div class="screen ${scr.wide ? 'is-wide' : ''}">${scr.body}</div>`;
  $('#tabs').innerHTML = '<a class="rail-logo" href="#/" aria-label="AXEN home"><span class="wordmark"></span></a>' + tabs().map(([k, href, label]) => `
    <a href="${href}" class="${scr.tab === k ? 'active' : ''}" ${scr.tab === k ? 'aria-current="page"' : ''}>
      ${icon({ home: 'home', goals: 'goals', life: 'list', profile: 'user', circle: 'users' }[k])}${k === 'circle' && circleBadge() && scr.tab !== 'circle' ? `<i class="tab-badge">${circleBadge()}</i>` : ''}<span>${label}</span>
    </a>`).join('');
  window.scrollTo(0, keepScroll ? y : 0);
  if (scr.after) scr.after();
  // On a phone the Circle tabs scroll sideways: keep the current one in view.
  const cur = $('.subnav [aria-current]'); if (cur) { const nav = cur.parentElement; nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2; }
}

// ---- Sheets, toasts and the high five ---------------------------------------

function sheet(html, onSubmit) {
  const root = $('#sheet-root');
  root.innerHTML = `<div class="scrim" data-act="close-sheet"></div>
    <div class="sheet" role="dialog" aria-modal="true">
      <button class="sheet-x" data-act="close-sheet" aria-label="Close">${icon('x')}</button>
      ${html}
    </div>`;
  root.classList.add('open');
  const form = $('form', root);
  if (form && onSubmit) {
    form.addEventListener('submit', (e) => { e.preventDefault(); onSubmit(new FormData(form)); });
  }
  const first = $('textarea, input', root);
  if (first) setTimeout(() => first.focus(), 250);
}
function closeSheet() { const r = $('#sheet-root'); r.classList.remove('open'); r.innerHTML = ''; }

function toast(msg) {
  document.querySelectorAll('.toast').forEach((old) => old.remove());
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2400);
}

function highFive(text = 'High five!') {
  const el = document.createElement('div');
  el.className = 'hi5';
  // Petals are drawn only by version B (Garden); the other versions hide them.
  el.innerHTML = `<i class="petals" aria-hidden="true">${Array.from({ length: 12 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</i><div class="hi5-inner">${MARK}<b>${esc(text)}</b></div>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1600);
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

const ACTIONS = {
  'close-sheet': closeSheet,

  // Report back: a result (and an optional line) for each of this week's Items.
  report() {
    const list = S.items.list;
    sheet(`
      <form class="form">
        <p class="eyebrow">Report back</p>
        <h2 class="sheet-title">How did each one go?</h2>
        <p class="hint">An AXEN Item can’t fail. You do it, you flearn (fail and learn), or you foid (fail by avoiding).</p>
        <ol class="report-items">${list.map((it, i) => `
          <li><p class="it-text">${esc(it.text)}</p>${outPick(`out-${i}`, it.outcome, 'required')}
            <input name="note-${i}" maxlength="160" value="${esc(it.note)}" placeholder="A line about it (optional)"></li>`).join('')}</ol>
        <button class="btn btn-primary btn-block" type="submit">Save</button>
      </form>`, (fd) => {
      const outs = list.map((_, i) => String(fd.get(`out-${i}`) || ''));
      reportItems(outs, list.map((_, i) => String(fd.get(`note-${i}`) || '').trim()));
      closeSheet(); render({ keepScroll: true });
      if (outs.every((o) => o === 'foid')) toast('Foids happen. Keep showing up.');
      else highFive(tallyText(outs));
    });
  },

  // Next week's Items: foided ones are offered first (untick to drop them), then new ones.
  'next-items'() {
    const carry = carryOver();
    sheet(`
      <form class="form">
        <p class="eyebrow">Commit</p>
        <h2 class="sheet-title">Next week, I will…</h2>
        <p class="hint">Up to ${MAX_ITEMS} actions. Each one proactive, in your control, stated positively. You’ll say them aloud in circle.</p>
        ${carry.length ? `<p class="label">Foided this week: carry over?</p>
          <div class="pick">${carry.map((t) => `<label class="pick-row"><input type="checkbox" name="carry" value="${esc(t)}" checked><span>${esc(t)}</span></label>`).join('')}</div>
          <p class="hint">Untick one to drop it and start fresh.</p>
          <p class="label">New actions</p>` : ''}
        <div class="field">${nextFields([], 'form', '', 'e.g. Write the marketing section of my business plan')}</div>
        <button class="btn btn-primary btn-block" type="submit">Commit</button>
      </form>`, (fd) => {
      const texts = [...fd.getAll('carry'), ...fd.getAll('next')].map((t) => String(t).trim()).filter(Boolean);
      if (!texts.length) { toast('Add at least one action.'); return; }
      if (texts.length > MAX_ITEMS) { toast(`That’s ${texts.length}. Keep it to ${MAX_ITEMS} or fewer.`); return; }
      commitItems(texts); closeSheet(); render({ keepScroll: true });
      toast(`${texts.length} Item${texts.length === 1 ? '' : 's'} committed. Your Scribe has them.`);
    });
  },
  'item-tick'(btn) {
    const on = tickItem(Number(btn.dataset.i)); render({ keepScroll: true });
    if (on) toast(itemsReported() ? 'All done. Nice work!' : 'Done! Tell your circle if you like.');
  },
  'item-share'(btn) {
    const it = S.items.list[Number(btn.dataset.i)]; postAdd('done', `Done: ${it.text}`);
    it.shared = true; save(); render({ keepScroll: true }); toast('Posted to your circle ✅');
  },
  'item-add'() {
    sheet(`
      <form class="form">
        <p class="eyebrow">This week · ${S.items.list.length} of ${MAX_ITEMS}</p>
        <h2 class="sheet-title">Add an action</h2>
        <label class="field"><span>I will…</span><input name="text" maxlength="160" required placeholder="Proactive, in your control, stated positively"></label>
        <button class="btn btn-primary btn-block" type="submit">Add it</button>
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

  habit() {
    const { doneToday, streak } = habitState();
    if (doneToday) {
      S.habit.streak = Math.max(0, streak - 1);
      const y = new Date(today()); y.setDate(y.getDate() - 1); S.habit.lastDone = isoDay(y);
    } else {
      S.habit.streak = streak + 1; S.habit.lastDone = isoDay(today());
    }
    save(); render({ keepScroll: true });
    if (!doneToday) toast(`${S.habit.streak} days in a row. Nice.`);
  },

  'edit-habit'() {
    sheet(`
      <form class="form">
        <p class="eyebrow">Daily habit</p>
        <h2 class="sheet-title">Change your habit</h2>
        <p class="hint">Five minutes. Every day. Meditate, read, journal, floss.</p>
        <label class="field"><span>My habit</span><input name="text" required value="${esc(S.habit.text)}"></label>
        <button class="btn btn-primary btn-block" type="submit">Save</button>
      </form>`, (fd) => {
      const text = String(fd.get('text') || '').trim(); if (!text) return;
      if (text !== S.habit.text) { S.habit.text = text; S.habit.streak = 0; S.habit.lastDone = ''; }
      save(); closeSheet(); render({ keepScroll: true });
    });
  },

  'log-metric'() {
    const y = S.yearly; const label = y.metric.label.replace(/s$/, '').toLowerCase();
    sheet(`
      <form class="form">
        <p class="eyebrow">${esc(y.metric.label)}: ${y.metric.done} of ${y.metric.target}</p>
        <h2 class="sheet-title">Log one ${esc(label)}</h2>
        <label class="field"><span>Note (optional)</span><input name="note" placeholder="e.g. Sold 40 loaves"></label>
        <button class="btn btn-primary btn-block" type="submit">Log it</button>
      </form>`, (fd) => {
      y.metric.done += 1;
      const note = String(fd.get('note') || '').trim();
      y.log.unshift({ date: isoDay(today()), text: `${y.metric.label.replace(/s$/, '')} ${y.metric.done}${note ? `: ${note}` : ''}` });
      save(); closeSheet(); render({ keepScroll: true });
      if (y.metric.done === y.metric.target) highFive('Goal reached!'); else toast(`${y.metric.done} of ${y.metric.target}. Keep going.`);
    });
  },

  month(btn) {
    const i = Number(btn.dataset.i); const g = S.monthly[i]; const [m, theme, prompt] = MONTHS[i];
    const past = i < monthIdx();
    sheet(`
      <form class="form">
        <p class="eyebrow">${m} · ${theme}</p>
        <h2 class="sheet-title">${prompt}</h2>
        <label class="field"><span>My goal</span><input name="goal" value="${esc(g.goal)}" placeholder="Pick one from your Life List"></label>
        ${past || i === monthIdx() ? `<p class="label">How did it go?</p>
        <div class="outcomes radios">
          ${Object.entries(OUTCOMES).map(([k, o]) => `<label class="btn btn-outcome out-${k}"><input type="radio" name="outcome" value="${k}" ${g.outcome === k ? 'checked' : ''}>${o.label}</label>`).join('')}
        </div>` : ''}
        <button class="btn btn-primary btn-block" type="submit">Save</button>
      </form>`, (fd) => {
      g.goal = String(fd.get('goal') || '').trim();
      if (fd.get('outcome')) g.outcome = String(fd.get('outcome'));
      save(); closeSheet(); render({ keepScroll: true });
    });
  },

  member(btn) {
    const c = byId(btn.dataset.id) || CIRCLE.find((x) => x.id === btn.dataset.id); if (!c) return;
    const L = LEVELS[c.level - 1];
    sheet(`
      <div class="form member">
        <div class="member-head">
          ${face(c, 'face-xl')}
          <div><h2 class="sheet-title">${esc(c.name)}</h2><p class="hint">${esc(memberCity(c))} · Level ${L.roman} · ${L.name}</p></div>
        </div>
        <div><p class="eyebrow">Dream</p><p class="statement-s">${esc(c.dream)}</p></div>
        <div><p class="eyebrow">This week’s AXEN Items</p>${(c.items || []).length ? `<ul class="member-items">${c.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="statement-s">Commits their first AXEN Items at the next meeting.</p>'}
          ${(c.last || []).length ? `<p class="meta">Last week: ${tallyText(c.last)}</p>` : ''}</div>
        ${c.bio ? `<div><p class="eyebrow">Bio</p><p>${esc(c.bio)}</p></div>` : ''}
        ${isLead() ? `<div><p class="eyebrow">Attendance · last 6 meetings</p>${attDots(c.id)}</div>` : ''}
        <div class="row2"><button class="btn btn-ghost" data-act="dm" data-id="${c.id}">${icon('chat')} Message</button><button class="btn btn-primary" data-act="send-hi5" data-name="${esc(c.name.split(' ')[0])}">High five</button></div>
      </div>`);
  },

  'send-hi5'(btn) { closeSheet(); highFive(`High five, ${btn.dataset.name}!`); },

  'life-filter'(btn) { lifeFilter = btn.dataset.f; render({ keepScroll: true }); },

  'life-toggle'(btn) {
    const x = S.lifelist.find((l) => l.id === Number(btn.dataset.id)); if (!x) return;
    x.done = !x.done; save(); render({ keepScroll: true });
    if (x.done) highFive('Crossed off!');
  },

  'life-open'(btn) {
    const x = S.lifelist.find((l) => l.id === Number(btn.dataset.id)); if (!x) return;
    const mo = MONTHS[monthIdx()];
    sheet(`
      <div class="form">
        <p class="eyebrow">Life List #${S.lifelist.indexOf(x) + 1} · ${CATEGORIES[x.cat] || ''}</p>
        <h2 class="sheet-title">${esc(x.text)}</h2>
        <button class="btn btn-primary btn-block" data-act="life-toggle" data-id="${x.id}" data-close="1">${x.done ? 'Mark not done' : `${icon('check')} Mark done`}</button>
        <button class="btn btn-ghost btn-block" data-act="life-month" data-id="${x.id}">Make it my ${mo[0]} goal (${mo[1]})</button>
        <button class="btn btn-ghost btn-danger btn-block" data-act="life-delete" data-id="${x.id}">Remove from my list</button>
      </div>`);
  },

  'life-month'(btn) {
    const x = S.lifelist.find((l) => l.id === Number(btn.dataset.id)); if (!x) return;
    S.monthly[monthIdx()].goal = x.text; save(); closeSheet(); render({ keepScroll: true });
    toast(`Set as your ${MONTHS[monthIdx()][0]} goal.`);
  },

  'life-delete'(btn) {
    S.lifelist = S.lifelist.filter((l) => l.id !== Number(btn.dataset.id)); save(); closeSheet(); render({ keepScroll: true });
  },

  'add-life'() {
    sheet(`
      <form class="form">
        <p class="eyebrow">Life List #${S.lifelist.length + 1}</p>
        <h2 class="sheet-title">Add a goal</h2>
        <p class="hint">What would you do with unlimited time, money and ability?</p>
        <label class="field"><span>Goal</span><input name="text" required placeholder="e.g. Learn to sail"></label>
        <label class="field"><span>Category</span><select name="cat">${Object.entries(CATEGORIES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <button class="btn btn-primary btn-block" type="submit">Add to my Life List</button>
      </form>`, (fd) => {
      const text = String(fd.get('text') || '').trim(); if (!text) return;
      const id = Math.max(0, ...S.lifelist.map((l) => l.id)) + 1;
      S.lifelist.push({ id, text, cat: String(fd.get('cat')), done: false });
      lifeFilter = 'all'; save(); closeSheet(); render();
      window.scrollTo(0, document.body.scrollHeight);
      toast(`${S.lifelist.length} of 150.`);
    });
  },

  'ms-toggle'(btn) {
    const k = btn.dataset.k; const i = S.levels.done.indexOf(k);
    if (i >= 0) S.levels.done.splice(i, 1); else S.levels.done.push(k);
    save(); render({ keepScroll: true });
  },

  'level-up'() {
    S.levels.current = Math.min(5, S.levels.current + 1); save();
    location.hash = `#/level/${S.levels.current}`;
    highFive(`Level ${level().roman}!`);
  },

  resend(btn) { toast('New code sent. Check your email.'); resendTimer(btn); },

  'view-as'(btn) {
    S.viewAs = btn.dataset.k; save(); closeSheet();
    const go = S.viewAs === 'facilitator' ? '#/lead' : '#/';
    if (location.hash === go) render(); else location.hash = go;
    toast({ facilitator: 'Viewing as a Facilitator: Maya co-founded the club with Barry.', standin: 'Stand-in: Barry has asked Maya to run Tuesday.', member: 'Viewing as a member.' }[S.viewAs]);
  },
  'lead-approve'(btn) { const r = leadApprove(btn.dataset.id); render({ keepScroll: true }); highFive(`${first(r)} is in!`); },
  'lead-decline'(btn) {
    const r = lead().requests.find((x) => x.rid === btn.dataset.id);
    if (!confirm(`Decline ${first(r)}’s request? We’ll let them know kindly and suggest other circles.`)) return;
    leadDecline(btn.dataset.id); render({ keepScroll: true }); toast(`${first(r)} will get a kind note with other circles to try.`);
  },
  'lead-signoff'(btn) { const p = leadSignOff(btn.dataset.id); render({ keepScroll: true }); highFive(`${first(p)}: Level ${LEVELS[p.level - 1].roman}!`); },
  'lead-nudge'(btn) {
    const p = byId(btn.dataset.id); if (lead().nudged.includes(p.id)) return;
    leadNudge(p.id); render({ keepScroll: true }); toast(`Sent to ${first(p)}: “Missed you at circle. Want to talk this week?”`);
  },
  'standin-yes'() { standinAnswer(true); location.hash = '#/lead'; highFive('Thank you!'); setTimeout(() => toast('Barry knows you’re running it.'), 1600); },
  'standin-no'() { standinAnswer(false); render({ keepScroll: true }); toast('Barry will ask someone else.'); },
  'cofac-add'() {
    const L = lead(); const opts = roster().filter((p) => !facilitators().includes(p.id));
    sheet(`
      <form class="form">
        <p class="eyebrow">Facilitators</p>
        <h2 class="sheet-title">Add a co-Facilitator</h2>
        <p class="hint">They can do everything you can: approve members, sign off gates, run meetings and change settings. Remove them any time, for example when you’re back from a long trip.</p>
        <div class="pick">${opts.map((p) => `<label class="pick-row"><input type="radio" name="who" value="${p.id}" required>${face(p)}<span>${esc(p.name)} · Level ${LEVELS[p.level - 1].roman}</span></label>`).join('')}</div>
        <button class="btn btn-primary btn-block" type="submit">Add</button>
      </form>`, (fd) => { const id = String(fd.get('who')); addCofac(id); closeSheet(); render({ keepScroll: true }); toast(`${first(byId(id))} is now a co-Facilitator.`); });
  },
  'cofac-remove'(btn) { const p = byId(btn.dataset.id); if (!confirm(`Remove ${first(p)} as co-Facilitator?`)) return; removeCofac(p.id); render({ keepScroll: true }); toast(`${first(p)} is a member again.`); },
  'stepin-ask'() {
    const opts = roster().filter((p) => !p.me && rsvpOf(p.id).a !== 'no');
    sheet(`
      <form class="form">
        <p class="eyebrow">${esc(whenWord())}’s meeting</p>
        <h2 class="sheet-title">Ask someone to step in</h2>
        <p class="hint">Anyone can run a meeting. They get that night’s tools only, and it counts toward Level V: Lead an AXEN.</p>
        <div class="pick">${opts.map((p) => `<label class="pick-row"><input type="radio" name="who" value="${p.id}" required ${lead().stepIn === p.id ? 'checked' : ''}>${face(p)}<span>${esc(p.name)} · Level ${LEVELS[p.level - 1].roman}</span></label>`).join('')}</div>
        <button class="btn btn-primary btn-block" type="submit">${icon('send')} Ask</button>
      </form>`, (fd) => { const id = String(fd.get('who')); askStepIn(id); closeSheet(); render({ keepScroll: true }); toast(`Asked ${first(byId(id))}. They’ll see it on their Home screen.`); });
  },
  'circles-confirm'() { confirmCircles(); render({ keepScroll: true }); highFive('Circles set!'); },
  'circles-remake'() { if (!confirm('Start over? The app suggests circles again from who’s coming.')) return; remakeCircles(); render({ keepScroll: true }); },
  'circle-move'(btn) {
    const id = btn.dataset.id; const p = byId(id); const cs = nightCircles(); const at = cs.findIndex((c) => c.people.includes(id));
    sheet(`
      <div class="form">
        <p class="eyebrow">Move</p>
        <h2 class="sheet-title">${esc(p.me ? 'You' : p.name)}</h2>
        <div class="pick">${cs.map((c) => `<button class="pick-row" data-act="circle-move-to" data-id="${id}" data-to="${c.i}" ${c.i === at ? 'disabled' : ''}><b>Circle ${c.i + 1}</b><span class="hint">${esc(names(c.people))}</span></button>`).join('')}
          <button class="pick-row" data-act="circle-move-to" data-id="${id}" data-to="${cs.length}"><b>A new circle</b></button></div>
      </div>`);
  },
  'circle-move-to'(btn) { moveTo(btn.dataset.id, Number(btn.dataset.to)); closeSheet(); render({ keepScroll: true }); toast('Moved.'); },
  'night-role'(btn) {
    const i = Number(btn.dataset.i); const role = btn.dataset.role; const c = nightCircles()[i];
    sheet(`
      <form class="form">
        <p class="eyebrow">Circle ${i + 1}</p>
        <h2 class="sheet-title">${role}</h2>
        <p class="hint">${ROLE_HINTS[role]} Suggested: whoever has done it least.</p>
        <div class="pick">${c.people.map((id) => { const p = byId(id); return `<label class="pick-row"><input type="radio" name="who" value="${id}" ${c.roles[role] === id ? 'checked' : ''}>${face(p)}<span>${esc(p.me ? 'You' : p.name)}${p.fresh ? ' · new' : ''}</span></label>`; }).join('')}</div>
        <button class="btn btn-primary btn-block" type="submit">Save</button>
      </form>`, (fd) => { const id = String(fd.get('who')); setRole(i, role, id); closeSheet(); render({ keepScroll: true }); toast(`${first(byId(id))} is ${role} in Circle ${i + 1}.`); });
  },
  walkin() {
    const placed = new Set(nightCircles().flatMap((c) => c.people)); const opts = roster().filter((p) => !placed.has(p.id));
    if (!opts.length) { toast('Everyone in the club is already in a circle.'); return; }
    sheet(`
      <div class="form">
        <p class="eyebrow">At the door</p>
        <h2 class="sheet-title">Who turned up?</h2>
        <p class="hint">They join the smallest circle.</p>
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
    const r = nightEnd(); highFive('See you on the mountaintop!');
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
        <p class="eyebrow">Club settings</p>
        <h2 class="sheet-title">${esc(myClub().name)}</h2>
        <label class="field"><span>${virt ? 'Video call link' : 'Where you meet'}</span><input name="where" value="${esc(virt ? L.link : (L.venue || myClub().place))}"></label>
        <p class="hint">${virt ? 'Members see a Join video call button 10 minutes before the meeting.' : 'Members see this place, with a map link, on their Home screen.'} To change the day or time, talk with the club first.</p>
        <button class="btn btn-primary btn-block" type="submit">Save</button>
      </form>`, (fd) => {
      const v = String(fd.get('where') || '').trim(); if (virt) L.link = v || L.link; else L.venue = v;
      save(); closeSheet(); render({ keepScroll: true }); toast('Saved.');
    });
  },
  'lead-message'() {
    sheet(`
      <form class="form">
        <p class="eyebrow">Message the club</p>
        <h2 class="sheet-title">To all ${roster().length - 1} members</h2>
        <label class="field"><span>Message</span><textarea name="msg" rows="4" required placeholder="See you Tuesday! Bring one thing you flearned this week."></textarea></label>
        <button class="btn btn-primary btn-block" type="submit">${icon('send')} Send</button>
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
  'mtg-save'() { const s = mtgSave(); location.hash = canRun() ? '#/night' : '#/'; highFive('Circle saved!'); setTimeout(() => toast(`${s.here} here · ${s.done} done · ${s.flearn} flearned · ${s.foid} foided`), 1600); },

  'rsvp-yes'() { rsvpYes(); render({ keepScroll: true }); toast('See you there. Your circle can see you’re coming.'); },
  'rsvp-change'() { rsvpChange(); render({ keepScroll: true }); },
  'rsvp-cal'() { calendarFile(); toast('Added: a weekly event that opens in your calendar.'); },
  'rsvp-no'() {
    const m = nextMeeting(today()); const role = myRole(); const list = S.items.list; const r = rsvp();
    const open = list.some((it) => !it.outcome);
    sheet(`
      <form class="form">
        <p class="eyebrow">${fmt(m, { weekday: 'long', month: 'short', day: 'numeric' })} · ${esc(myClub().name)}</p>
        <h2 class="sheet-title">Can’t make it</h2>
        <p class="hint">Life happens. Thanks for letting your circle know.</p>
        <label class="field"><span>Why? (optional, your circle sees this)</span><input name="why" maxlength="120" value="${esc(r.why)}" placeholder="e.g. Working late this week"></label>
        <p class="label">Send your AXEN Items ahead (optional)</p>
        <ol class="report-items">${list.map((it, i) => `<li><p class="it-text">${esc(it.text)}${it.outcome ? ` · <b>${OUTCOMES[it.outcome].label}</b>` : ''}</p>
          ${it.outcome ? '' : outPick(`out-${i}`, '', `data-carry="${esc(it.text)}"`)}</li>`).join('')}</ol>
        <div class="field"><span>Next week, I will… (up to ${MAX_ITEMS})</span>${nextFields(open ? [] : carryOver(), 'form', '', 'Your next step')}</div>
        ${role && !r.cover ? `<label class="check"><input type="checkbox" name="cover" checked> Ask the circle to cover ${esc(role)}</label>` : ''}
        ${isLead() && host() === 'maya' ? `<label class="field"><span>You’re running it. Who will step in?</span><select name="stepin">${roster().filter((p) => !p.me && rsvpOf(p.id).a !== 'no').sort((a, b) => facilitators().includes(b.id) - facilitators().includes(a.id)).map((p) => `<option value="${p.id}">${esc(p.name)}${facilitators().includes(p.id) ? ' (Facilitator)' : ''}</option>`).join('')}</select></label>` : ''}
        ${isStandin() && canRun() ? '<p class="hint">We’ll let Barry know you can’t step in after all.</p>' : ''}
        <button class="btn btn-primary btn-block" type="submit">Tell my circle</button>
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
    location.hash = '#/thread'; highFive('Posted!');
    setTimeout(() => toast(`AXEN Items for ${n} ${n === 1 ? 'person' : 'people'} posted to your circle.`), 1600);
  },

  'post-five'(btn) { const on = postFive(btn.dataset.id); render({ keepScroll: true }); if (on) toast('High five sent 🙌'); },
  'post-reply'(btn) {
    const p = social().posts.find((x) => x.pid === btn.dataset.id); const who = person(p.who);
    sheet(`
      <form class="form">
        <p class="eyebrow">Reply to ${esc(who.name.split(' ')[0])}</p>
        <p class="note">“${esc(p.text)}”</p>
        <label class="field"><span>Your reply</span><textarea name="text" rows="3" required placeholder="${p.kind === 'stuck' ? 'You’ve got this. Have you tried…' : 'Nice!'}"></textarea></label>
        <button class="btn btn-primary btn-block" type="submit">${icon('send')} Reply</button>
      </form>`, (fd) => { postReply(p.pid, String(fd.get('text')).trim()); closeSheet(); render({ keepScroll: true }); });
  },
  'post-more'(btn) {
    const p = social().posts.find((x) => x.pid === btn.dataset.id); const who = person(p.who);
    sheet(`
      <p class="eyebrow">Post by ${esc(who.name)}</p>
      <div class="menu">
        ${who.me ? '<button class="btn btn-ghost btn-block" data-act="post-delete" data-id="' + p.pid + '">Delete my post</button>' : `
        <button class="btn btn-ghost btn-block" data-act="post-mute" data-name="${esc(who.name.split(' ')[0])}">Mute ${esc(who.name.split(' ')[0])} for a week</button>
        <button class="btn btn-ghost btn-block" data-act="post-report">Report this post</button>`}
      </div>
      <p class="hint">Reports go to ${isLead() ? 'the AXEN team' : 'your Facilitator and the AXEN team'}, never to the person.</p>`);
  },
  'post-delete'(btn) { social().posts = social().posts.filter((x) => x.pid !== btn.dataset.id); save(); closeSheet(); render({ keepScroll: true }); toast('Post deleted.'); },
  'post-mute'(btn) { closeSheet(); toast(`Demo: ${btn.dataset.name}’s posts would be hidden for a week.`); },
  'post-report'() { closeSheet(); toast('Demo: the report would go to the Facilitator and the AXEN team.'); },
  'ask-new'() {
    sheet(`
      <form class="form">
        <p class="eyebrow">Ask for help</p>
        <h2 class="sheet-title">What do you need help with?</h2>
        <label class="field"><span>Your ask</span><textarea name="text" rows="3" required placeholder="Be specific: what would help, and how much time you’re asking for."></textarea></label>
        <label class="field"><span>Topic</span><select name="tag">${ASK_TAGS.map((t) => `<option>${t}</option>`).join('')}</select></label>
        <div class="field"><span>Who should see it?</span><div class="pick">
          <label class="pick-row"><input type="radio" name="scope" value="club" checked><span>My club · ${esc(myClub().name)}</span></label>
          <label class="pick-row"><input type="radio" name="scope" value="near"><span>Near me · ${esc(myArea())}</span></label>
          <label class="pick-row"><input type="radio" name="scope" value="all"><span>All of AXEN</span></label></div></div>
        <p class="hint">People who can see your ask also see your first name and your club. Nobody sees your email. Start with your club; go wider if nobody there can help.</p>
        <button class="btn btn-primary btn-block" type="submit">Post my ask</button>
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
        <p class="eyebrow">Offer to help ${esc(fn)}</p>
        <p class="note">“${esc(a.text)}”</p>
        <label class="field"><span>A short note</span><textarea name="text" rows="3" required>Hi ${esc(fn)}! ${askMatches(a).length ? `I know a bit about ${esc(askMatches(a)[0].toLowerCase())}. ` : ''}Happy to help.</textarea></label>
        <p class="hint">${esc(fn)} sees your note and decides whether to chat. Your email stays private.</p>
        <button class="btn btn-primary btn-block" type="submit">${icon('hand')} Send offer</button>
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
  'ask-solve'(btn) { askSolve(btn.dataset.id); render({ keepScroll: true }); highFive('Solved!'); },
  'skills-edit'() {
    sheet(`
      <form class="form">
        <p class="eyebrow">You can help with</p>
        <label class="field"><span>Skills, separated by commas</span><input name="skills" value="${esc(social().skills.join(', '))}"></label>
        <p class="hint">Asks that need these are marked for you. Think of what you’d happily spend 20 minutes on.</p>
        <button class="btn btn-primary btn-block" type="submit">Save</button>
      </form>`, (fd) => { setSkills(String(fd.get('skills')).split(',').map((x) => x.trim()).filter(Boolean)); closeSheet(); render({ keepScroll: true }); });
  },

  'ask-filter'(btn) { askFilter = btn.dataset.k; render({ keepScroll: true }); },
  'club-join'() { clubJoin(true); render({ keepScroll: true }); highFive('You’re in!'); },
  'club-log'() {
    const g = clubGoal();
    sheet(`
      <form class="form">
        <p class="eyebrow">AXEN goal · ${g.month[1]}</p>
        <h2 class="sheet-title">${esc(g.text)}</h2>
        <label class="field"><span>How many ${esc(g.unit)}?</span><input name="n" type="number" inputmode="numeric" min="1" max="100000" required value="1"></label>
        <label class="field"><span>A short note (optional)</span><input name="note" maxlength="120" placeholder="What did you do?"></label>
        <p class="hint">${esc(g.how)} Every AXEN member sees it in Latest from AXEN.</p>
        <button class="btn btn-primary btn-block" type="submit">Add it</button>
      </form>`, (fd) => {
      const n = Math.max(1, Math.round(Number(fd.get('n')) || 1)); const before = clubGoal().total;
      clubLog(n, String(fd.get('note') || '').trim()); closeSheet(); render({ keepScroll: true });
      const after = clubGoal(); highFive(before < after.target && after.total >= after.target ? 'AXEN goal reached!' : `+${fmtN(n)} ${after.unit}!`);
    });
  },
  'win-five'(btn) { const on = winFive(btn.dataset.id); render({ keepScroll: true }); if (on) toast('High five sent 🙌'); },
  'win-remove'(btn) { if (!confirm('Remove this win from AXEN wins?')) return; winRemove(btn.dataset.id); render({ keepScroll: true }); },
  'win-share'() {
    const opts = winOptions();
    sheet(`
      <form class="form">
        <p class="eyebrow">Share a win with all of AXEN</p>
        <h2 class="sheet-title">What are you proud of?</h2>
        <div class="pick">${opts.map(([k, t], i) => `<label class="pick-row"><input type="radio" name="w" value="${i}" ${i === 0 ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}
          <label class="pick-row"><input type="radio" name="w" value="other" ${opts.length ? '' : 'checked'}><span>Something else</span></label></div>
        <label class="field"><span>In your words (for “Something else”, or to add a line)</span><textarea name="text" rows="2" maxlength="240" placeholder="Sold my first loaf to a stranger!"></textarea></label>
        <p class="hint">Every AXEN member will see this with your name and photo. Members can high-five it but can’t comment.</p>
        <button class="btn btn-primary btn-block" type="submit">Share it</button>
      </form>`, (fd) => {
      const w = String(fd.get('w')); const extra = String(fd.get('text') || '').trim();
      if (w === 'other' && !extra) { toast('Write a line about your win first.'); return; }
      const [kind, text] = w === 'other' ? ['other', extra] : opts[Number(w)];
      winShare(kind, w === 'other' || !extra ? text : `${text} ${extra}`); closeSheet(); render(); highFive('Shared!');
    });
  },
  dm(btn) { closeSheet(); location.hash = `#/chat/${chatFor(btn.dataset.id).cid}`; },
  'chat-new'() {
    sheet(`
      <p class="eyebrow">New message</p>
      <h2 class="sheet-title">Message someone in your club</h2>
      ${messageable().map(([label, list]) => `<p class="eyebrow pick-head">${label}</p>
        <div class="pick">${list.map((x) => `<button class="pick-row" data-act="dm" data-id="${x.id}">${face(x)}<span>${esc(x.name)}</span></button>`).join('')}</div>`).join('')}
      <p class="hint">To message someone in another club, help them (or get help) through Ask for help.</p>`);
  },
  'chat-more'() {
    const cid = location.hash.split('/')[2]; const c = chatGet(cid); const fn = firstOf(chatWith(c));
    sheet(`
      <p class="eyebrow">Chat with ${esc(chatWith(c).name)}</p>
      <div class="menu">
        ${!c.blocked && !(c.wa.me && c.wa.them) ? `<button class="btn btn-ghost btn-block" data-act="wa-share" data-id="${cid}">${icon('phone')} Switch to WhatsApp</button>` : ''}
        <button class="btn btn-ghost btn-block" data-act="${c.blocked ? 'chat-unblock' : 'chat-block'}" data-id="${cid}">${c.blocked ? 'Unblock' : 'Block'} ${esc(fn)}</button>
        <button class="btn btn-ghost btn-block" data-act="chat-report" data-id="${cid}">Report this chat</button>
      </div>`);
  },
  'wa-share'(btn) {
    const c = chatGet(btn.dataset.id); const fn = firstOf(chatWith(c)); const my = chats().myNumber;
    sheet(`
      <form class="form">
        <p class="eyebrow">Switch to WhatsApp</p>
        <h2 class="sheet-title">Share your number with ${esc(fn)}?</h2>
        <label class="field"><span>Your WhatsApp number</span><input name="num" type="tel" inputmode="tel" autocomplete="tel" required pattern="[+0-9 ()\-]{8,}" value="${esc(my || '+1 ')}"></label>
        <label class="check"><input type="checkbox" name="remember" ${my ? 'checked' : 'checked'}> Remember it for next time</label>
        <p class="hint">${c.wa.them ? `${esc(fn)} already shared theirs, so you’ll both see a Chat on WhatsApp button.` : `${esc(fn)} only sees it if they share theirs too.`} Once shared, ${esc(fn)} keeps your number, even if you block them later.</p>
        <button class="btn btn-wa btn-block" type="submit">${icon('phone')} Share my number</button>
      </form>`, (fd) => {
      const theyHad = c.wa.them;
      waShare(c.cid, String(fd.get('num')).trim(), !!fd.get('remember')); closeSheet(); render();
      if (theyHad) { highFive('On WhatsApp!'); return; }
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
        <p class="eyebrow">Report this chat</p>
        <h2 class="sheet-title">What’s wrong?</h2>
        <div class="pick">${['Spam or selling', 'Harassment or hurtful messages', 'Something else'].map((r, i) => `<label class="pick-row"><input type="radio" name="why" value="${r}" ${i === 0 ? 'checked' : ''}><span>${r}</span></label>`).join('')}</div>
        <label class="check"><input type="checkbox" name="block" checked> Also block ${esc(fn)}</label>
        <p class="hint">The AXEN team will read this chat. ${esc(fn)} isn’t told who reported it.</p>
        <button class="btn btn-primary btn-block" type="submit">Send report</button>
      </form>`, (fd) => { if (fd.get('block')) chatBlock(c.cid, true); closeSheet(); render(); toast('Thanks. The AXEN team will look at it.'); });
  },
  'forget-number'() { forgetNumber(); render({ keepScroll: true }); toast('Forgotten. People you already shared it with still have it.'); },

  'circle-tab'(btn) { circleTab = btn.dataset.k; render({ keepScroll: true }); },
  'notify-city'() { toast(`We’ll email you when AXEN comes to ${pending()?.city || 'your city'}.`); },
  'ask-join'(btn) { setPending({ ...pending(), circle: btn.dataset.id, joined: false }); location.hash = '#/requested'; },
  'finish-signup'() {
    const name = (pending()?.name || '').split(/\s+/)[0] || 'friend';
    signIn(); location.hash = '#/';
    highFive(`Welcome, ${name}!`);
    setTimeout(() => toast('Demo: this is Maya’s sample account.'), 1700);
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
    if (ok) toast('Installed. Find AXEN on your home screen.');
  },

  versions() {
    const how = isStandalone() ? '' : canInstall() ? installBtn('btn-primary')
      : `<p class="hint">${isIOS() ? 'To install: tap <b>Share</b>, then <b>Add to Home Screen</b>.' : 'To install: open the browser menu, then <b>Install app</b> or <b>Add to Home screen</b>.'}</p>`;
    sheet(`
      <div class="form">
        <p class="eyebrow">AXEN prototype</p>
        <h2 class="sheet-title">You’re looking at ${VERSION.toUpperCase()} · ${VERSIONS[VERSION]}</h2>
        <p class="hint">Four designs, one sample member. Switch to compare. Nothing you type leaves this device.</p>
        <div class="vpick">${Object.entries(VERSIONS).map(([v, name]) => `
          <a class="vopt v-${v} ${v === VERSION ? 'is-current' : ''}" href="/${v}/${location.hash}"><b>${v.toUpperCase()}</b><span>${name}</span></a>`).join('')}
        </div>
        <p class="label">View as…</p>
        <div class="seg" role="tablist">
          <button role="tab" aria-selected="${!isLead() && !isStandin()}" data-act="view-as" data-k="member">Member</button>
          <button role="tab" aria-selected="${isStandin()}" data-act="view-as" data-k="standin">Stand-in</button>
          <button role="tab" aria-selected="${isLead()}" data-act="view-as" data-k="facilitator">Facilitator</button>
        </div>
        <p class="label">Maya’s club meets…</p>
        <div class="seg" role="tablist">
          <button role="tab" aria-selected="${!isVirtual()}" data-act="circle-kind" data-k="person">In person</button>
          <button role="tab" aria-selected="${isVirtual()}" data-act="circle-kind" data-k="virtual">On video</button>
        </div>
        ${how}
        <button class="btn btn-ghost btn-block" data-act="sign-out">Sign out (see the sign-in screens)</button>
        <button class="btn btn-ghost btn-block" data-act="reset">Reset this demo</button>
        <a class="btn btn-ghost btn-block" href="/">All versions</a>
      </div>`);
  },

  reset() {
    if (!confirm('Reset this demo to the sample member? Your changes in this version will be lost.')) return;
    reset(); closeSheet(); location.hash = '#/'; render(); toast('Demo reset.');
  },
};

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const fn = ACTIONS[btn.dataset.act];
  if (!fn) return;
  e.preventDefault();
  fn(btn);
  if (btn.dataset.close) closeSheet();
});

document.addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-form]');
  if (!form) return;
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
    if (kind === 'done') highFive('Nice work!'); else toast(kind === 'stuck' ? 'Posted. Your circle will rally.' : 'Posted to your circle.');
  }
  if (form.dataset.form === 'circle-city') { setPending({ ...pending(), city: v('city') }); render({ keepScroll: true }); }
  if (form.dataset.form === 'circle-code') { setPending({ ...pending(), circle: 'c3', joined: true }); location.hash = '#/requested'; }
  if (form.dataset.form === 'profile') {
    Object.assign(S.member, { name: v('name') || S.member.name, city: v('city'), bio: v('bio'), why: v('why'), how: v('how'), what: v('what'), type: v('type'), typeName: v('typeName') });
    S.dream.text = v('dream') || S.dream.text;
    save(); location.hash = '#/profile'; toast('Profile saved.');
  }
  if (form.dataset.form === 'yearly') {
    const y = S.yearly;
    ['W', 'O1', 'O2', 'P'].forEach((k) => { y.woop[k] = v(k); });
    ['S', 'M', 'A', 'R', 'T'].forEach((k) => { y.smart[k] = v(k); });
    y.text = v('text') || y.text;
    y.metric.label = v('label') || y.metric.label;
    y.metric.target = Math.max(1, Number(v('target')) || y.metric.target);
    save(); location.hash = '#/goal/yearly'; toast('Worksheet saved.');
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

// The 2019 opening screen: once per visit, tap to skip.
function splash() {
  const el = $('#splash');
  if (!el) return;
  if (document.documentElement.classList.contains('no-splash')) { el.remove(); return; }
  try { sessionStorage.setItem('axen-splash', '1'); } catch (e) { /* private mode */ }
  const done = () => { el.classList.add('hide'); setTimeout(() => el.remove(), 450); };
  el.addEventListener('click', done, { once: true });
  setTimeout(done, 1600);
}

function boot() {
  splash();
  document.title = `AXEN ${VERSION.toUpperCase()} · ${VERSIONS[VERSION]}`;
  const tag = $('#vtag');
  tag.innerHTML = `<b>${VERSION.toUpperCase()}</b>`;
  tag.title = `${VERSION.toUpperCase()} · ${VERSIONS[VERSION]}`;
  tag.dataset.act = 'versions';
  tag.setAttribute('aria-label', `Version ${VERSION.toUpperCase()}, ${VERSIONS[VERSION]}. Switch version`);
  save();
  render();
  onInstallChange(() => { if (document.body.classList.contains('is-welcome')) render({ keepScroll: true }); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
}
boot();
