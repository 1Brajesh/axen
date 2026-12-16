# AXEN prototype notes

## Decisions (from the user)
- **The handbook is the authority.** When `AXEN_Member_Handbook.pdf` (the user's Downloads folder) and the 2019 app mockups disagree, follow the handbook. For example, it's "Life List", not "Bucket List".
- **Purpose:** a dummy PWA for getting feedback before a functional build.
- **Testers:** Facilitators. Feedback is gathered by talking, so there's no feedback form in the app.
- **Three versions, style only** (A, B, C). Same screens, same data. D was added later as a fresh design.
- **Focus:** goal tracking and the user profile. Not built yet: meeting mode, the people search ("Swarm"), worksheets beyond WOOP + SMART, the glossary.
- **Hosting:** Cloudflare, at axen.brajesh.com.
- **Responsive** (2026-12-15): every version works on phones, tablets and computers, and installs as an app on Android (and iPhone, and desktop Chrome/Edge).
- **Circles: in person or virtual** (2026-12-15): AXEN exists in some cities, and virtual circles may be offered. **Anyone can join any virtual circle**, wherever they live (the user's decision). How joining works (open vs invite) is still undecided, so sign-up uses "Ask to join" (a Facilitator confirms) plus an optional circle code to skip the wait.
- **Sign in by email code** (2026-12-15): the screens are shown, but nothing is sent yet. Testers see the welcome screen the first time they open each version. Sign-up asks for name and email, then the code, then photo, city and an optional **circle code from their Facilitator** ("no code? we'll help you find a circle"). Claude picked these defaults; the user didn't specify how members join, so check with Facilitators.
- **Version D · Zen** (2026-12-15) is Claude's own design. The user asked for an app that captures the creators' vision and is elegant, beautiful and inspirational, so D is free to change the screens and not only the style.

- **Admins and roles** (2026-12-15): Claude's proposal, not yet confirmed: everyone is a member, and some also hold a role with a scope (weekly circle roles → Facilitator of a circle → city lead → club admin). The user asked to build **Facilitator tools only**, behind a demo "View as" switch. City lead and club admin tools aren't built.
- **Messaging** (2026-12-15): Claude advised against friends/following and club-wide DMs (a small committed circle is the point, and moderation is costly). The user asked for mockups of a **circle thread** and **Ask the club**. Ask Facilitators what their circles use between meetings today (WhatsApp?).
- **Messages** (2026-12-15): the user chose a **stripped-down chat**: text only, no notifications, no retention promise (the mockup says deleted after 90 days), with **Switch to WhatsApp** and **Block**. Claude added Report and the rule that both people must agree before numbers are shared. Phone numbers are asked for only when someone switches, never at sign-up.
- **Club-wide posting** (2026-12-15): the circle thread stays circle-only. Claude advised against a general club feed; the user asked for **club wins** (shared by choice, high fives only, no comments) and a **monthly club goal**.
- **B is now Garden** (2026-12-15): the user asked for something uplifting, flowers, a feminine vibe, and chose Claude's "Garden" direction with the growth idea. B was "Handbook" (white, condensed type, rules) before.
- **One worldwide club** (2026-12-15): "the club" is every AXEN member, in every city and virtual circle. The user added a **Near me** filter on Ask the club; whether AXEN is one club or local chapters is still for the team.
- **Idea on hold: members pick their skin** (2026-12-15). The user likes it and is reviewing it with the team; not built. Claude's suggestion if it goes ahead: a one-time "Make it yours" card on Home after sign-up (not another sign-up step) plus a Look setting in Profile; one shared set of demo data across versions; skins change the look only, so Zen would either become a true skin (shared names and screens) or not be offered. Note which skin each Facilitator picks and why.
- **Members come when they can** (2026-12-16): weekly is preferred, but life happens (the user's words). So the app **asks every week** ("Coming Tuesday?") and never assumes anyone is in or out. Each person is Coming, Away or Hasn't said.
- **Meeting timer fixed** (2026-12-16): the handbook gives each member 8–12 minutes, and the Time Keeper knocks at 2 minutes left. The old timer was a 2-minute countdown, which was wrong.
- Open questions for Facilitators: who confirms Level gates (the prototype has the Facilitator sign off), whether the Scribe records outcomes in the app, who can become a Facilitator, and who runs each city.

## How it works
- One app (`public/shared/app.js`) runs in all three versions. `<html data-version>` says which version it is, and each version loads its own `style.css` on top of `shared/base.css`.
- Routing uses the URL hash (`#/goals`, `#/goal/yearly`, `#/life`, `#/profile`, `#/level/2`...). There are four tabs: Home, Goals, Life List and Profile.
- State lives in `localStorage` under `axen-demo-<v>`, so each version starts from the same sample member on its own. "Reset this demo" is in the version sheet (tap the round letter tag).
- Dates are relative to today. Meetings are on Tuesdays at 7pm, the yearly goal ends Dec 31, and the current month's theme comes from the handbook calendar.
- The sample member is Maya Torres, a made-up person, at Level II (Tools). She has a 62-item Life List and a bakery dream.
- **People photos** are the stock photos from the 2019 mockups, cropped into `shared/img/people/`. They're low resolution because they came from screenshots. Maya uses the photo from the mockups' "Jennifer M." profile. Her circle (Profile → My circle, tap for their AXEN Item and a high five) is Peter Avis, Marian Howell, Caleb Gregory and Walter Burns. Barry Fisher and Cameron Watts are other Facilitators (they used to appear among the attendee faces on Home, before the RSVP replaced the fixed "14 going"). Their dreams come from the mockups' Swarm screen, except "an extra on GoT", which became "an extra on a TV show".
- **Opening screen:** the 2019 one (red, wordmark, "See you on the mountaintop", worded as in the handbook). It shows once per browser session, and you can tap to skip it. `shots.mjs` turns it off.
- **AXEN > WORDS** (from the 2019 Facebook covers) is in the start page header and above the mission on Home.
- Saved demo state has a `STATE_VERSION` in `data.js`. Bump it when the saved shape changes, so older saved demos restart from the sample.
- Each version installs as its own app ("AXEN A/B/C"): the manifest's scope is `/a/` and so on. There is one service worker at `/sw.js`.
- Brand: red `#DD0419`. Headings use Barlow Condensed 800 and body text uses Montserrat, matching the handbook. The wordmark is `shared/img/wordmark.png`, cropped from the Drive logo files and used as a CSS mask, so any color works. The "A" mark is an SVG traced from the logo.

## Circle tab: thread and Ask the club (A–D)

- A **Circle** tab (`#/thread`, `#/ask`) with a sub-nav: *Circle thread* · *Ask the club* · *Facilitator* (only in View as: Facilitator; that used to be its own My circle tab). The tab shows a red count of unread posts; Home/Today shows the latest post.
- **Circle thread:** only the circle sees it. Post types: Message, ✅ Done early, 🆘 Need a push, plus 📣 Check-in (Accountability Caller) and 📌 From the Facilitator. High fives, replies, and ··· → mute / report (toasts). On wide screens a side column shows each member's AXEN Item this week.
- **Ask the club:** Maya's own ask (with an offer to Accept), "You can help with" skills (editable), and asks from made-up members; asks that match her skills are highlighted. *I can help* sends an offer; a new ask gets a demo offer from Priya after 4 seconds. Accepting would open a private chat (toast).
- **Near me** on Ask: *Everyone* / *Near me* above the list, and *Who should see it? Everyone / Near me only* when posting. "Near" means the same area: `AREAS` in `data.js` groups South Florida towns (Fort Lauderdale, Miami, ...); elsewhere it's the same city (`areaOf()` in `core.js`). Maya sees 4 local asks of 6.
- Data: `seedSocial()` in `data.js` (`S.social`); logic in `core.js` (`threadPosts`, `postAdd`, `askAdd`, `askMatches`, ...).
- **Messages** (`#/messages`, `#/chat/<id>`): who you can message is people in your circle (New message, or Message on a member's card) and anyone whose Ask the club offer you accepted, or who accepted yours (Accept opens the chat; offering help gets a demo "accepted" chat after 5 seconds). Text only, a 1,000-character limit, a demo reply after 2.5 seconds.
- **Switch to WhatsApp:** tap it, enter your number (country code filled in, "Remember it" ticked), and the other person sees "… wants to switch to WhatsApp" with Share mine too / Not now. Once both share, both get **Chat on WhatsApp** (a `wa.me` link; a toast in the demo). Peter's chat starts with his request; Marian's is already switched; others agree after 3.5 seconds. The saved number shows at the bottom of Messages with Forget my number. Numbers are fictional 555-01xx.
- ··· in a chat: Switch to WhatsApp, Block (they aren't told) and Report (reason, "also block"). The Circle tab's red count adds up unread posts and messages. Data: `seedChats()` (`S.chats`); logic in `core.js` (`chatList`, `chatSend`, `waShare`, `waTheyAgree`, ...).

- **Club** (`#/club`, in the Circle tab's sub-nav: Thread · Messages · Club · Ask · Facilitator): this month's **club goal** (`CLUB_GOALS` in `data.js`, one per month to fit the month's theme; December is a 600-toy drive), with progress, members taking part, **I'm in**, **Log what you did** (a number and a note), and *Latest from the club*. Home/Today shows a club goal card. **Club wins:** shared by choice, high fives only. *Share a win* offers Maya's Level, Life List items she crossed off and monthly goals she finished, or "Something else"; her own wins can be removed. Data: `seedClub()` (`S.club`); logic in `core.js` (`clubGoal`, `clubLog`, `winsList`, `winShare`, `winOptions`).

## Coming this week? and the Scribe sheet (A–D)

- **RSVP** on the Next meeting card (A–C Home) or its own card under the pledge (D Today): *Coming Tuesday?* **I'll be there** / **Can't make it**, with who else is coming. Data: `S.rsvp`, which starts fresh each week (`rsvp()` in `core.js`; sample answers in `seedRsvp()`: Peter and Caleb coming, Marian away on a work trip with her Item sent ahead, Walter hasn't said).
- **I'll be there:** a count with faces, **Add to calendar** (a real weekly `.ics` file: `calendarFile()`), and **Scribe sheet** if Maya is the Scribe. *Change* goes back to the question.
- **Can't make it** (a sheet): an optional reason, **send your Item ahead** (last week's result + next week's step; the step becomes her new AXEN Item) and **Ask the circle to cover Scribe** (her role). It posts once to the circle thread (🗓️ Can't make it). In the demo, Peter replies "I've got Scribe 👍" after 3.5 seconds and takes the role.
- **Facilitator** (`#/lead`): "3 coming · 1 away · 1 hasn't said", a list with reasons, and **Remind Walter** (by email; in the demo he says yes after 4 seconds). Meeting mode starts from these answers.
- **Scribe sheet** (`#/scribe`, from the Home card when Maya is the Scribe): one card per person with last week's Item, Done/Flearned/Foided, **Notes** (wins, obstacles, asks) and **Next week, they will…**. It saves as you type (`S.scribe`, fresh each week; Peter's row is a filled-in example, and away members who sent their Item ahead are filled in). **Post Items to the circle** makes one 📝 post in the thread; Maya's own next step becomes her AXEN Item. This is what the handbook asks of the Scribe ("records AXEN Items and posts them").

## Facilitator tools (A–D)

- The version sheet has **View as: Member / Facilitator** (`S.viewAs`). As Facilitator, Maya runs her own circle (Circle 3, or Virtual Circle 12 when the circle is on video). The Circle tab gains a **Facilitator** section (`#/lead`), and Home/Today shows a "things need you" card.
- `#/lead`: next meeting + **Start meeting**; **Join requests** (Approve → joins the roster with initials and "New"; Decline asks first); **Needs you** (sign off Caleb's Level II gate, nudge Walter, who missed 2 meetings); **This week's roles** (tap to reassign); **Roster** with dots for the last 6 meetings; **Invite** (circle code, Copy, New code); **Circle settings** (edit place or video link, Message all).
- `#/meeting`: a strip of the 90-minute meeting (Opening 0–15 · **Circle sharing 15–75** · Goal call 75–90), then one person at a time: Here/Away (filled in from the RSVP), last week's AXEN Item (filled in if they sent it ahead), Done/Flearned/Foided and "Next week, they will…". The **Time Keeper's clock** is one turn each: 8–12 minutes (it starts at about 60 minutes ÷ circle size, and − / + changes it), with a bar, a red mark and a **knock at 2 minutes left** (vibrate, toast, red card: "time to commit"), then "Time" at zero. The wrap-up says what comes next (the Goal call). Saving records attendance, and Maya's own result and next step become her AXEN Item.
- Data: `seedLead()` in `data.js` (in `S.lead`, made on first use); logic in `core.js` (`roster`, `leadApprove`, `mtgStart`, `mtgSave`, ...). Both apps draw their own screens.

## Welcome, sign up and sign in
- Routes `#/welcome`, `#/signin`, `#/signup`, `#/code`, `#/setup`, in both apps. If you're not signed in, any other route goes to `#/welcome`. If you are, the sign-in routes go to Today/Home. The guard is `authRedirect()` in `core.js`.
- "Signed in" is a flag in `localStorage` (`axen-auth-<v>`), one per version, so it's separate from the demo data and a reset keeps you signed in. The sign-in in progress (mode, email, name) is in `sessionStorage` (`axen-pending-<v>`).
- The code screen has six boxes. Typing moves along, backspace goes back, and pasting or the phone's autofill (`autocomplete="one-time-code"`) fills all six. **Any 6 digits work.** "Send a new code" unlocks after 30 seconds.
- Sign-up steps: name + email → code → **About you** (photo, name, city) → **Find your circle** → **Request sent** (or "You're in" with a code) → Maya's sample account (a toast says so). A chosen photo previews on the device only.
- **Find your circle** (`#/circle`): a circle-code shortcut (any code joins Circle 3), then two tabs. *Near me* searches in-person circles by city (made-up circles in Fort Lauderdale and Miami); any other city shows "No AXEN circle in … yet" with *See virtual circles* and *Tell me when AXEN comes to …*. *Virtual* lists every virtual circle, soonest first, with times in the viewer's own time zone.
- Circles are `CIRCLES` in `data.js`. Virtual circles store their meeting time in the Facilitator's time zone; `nextVirtual()` / `circleWhen()` in `core.js` convert it with `Intl`.
- **Maya's circle** is in person (Circle 3, Riverside Library) by default. The version sheet has *Maya's circle meets: In person / On video* (`S.member.circleKind`). On video, Home/Today shows **Join video call** (it says the call opens 10 minutes before), the circle becomes Virtual Circle 12, and members show cities from around the U.S. (`vcity`). In person, the place shows with a map link (a demo toast).
- **Sign out** is at the bottom of the profile page and in the version sheet.

## Tablets and computers
- At 768px and wider, the bottom tabs become a rail down the left side (with labels and the wordmark at 1200px+ in A/B/C; a floating vertical pill in D). Busy screens (Home/Today, Goals/Path, Yearly, Life List, Profile/Me, Level) split into two columns, and pop-up sheets become centered dialogs.
- The two columns are marked up as `.cols > .col` on every screen; on a phone they use `display: contents`, so the order is exactly the phone order.
- D's Today mountain is redrawn as a wider panorama (`mountain({ wide: true })`) when the screen is wide, and re-rendered when the window crosses 768px.

## Installing (PWA)
- Each version has its own manifest (scope `/a/` and so on), icons including a maskable one, `orientation: any` (it was portrait-only, which blocked tablets in landscape), and **screenshots** (`<v>/screens/`, made by `npm run store-shots`) so Android shows a richer install sheet.
- On Android and desktop Chrome, the app catches `beforeinstallprompt` and shows an **Install the app** button on the welcome screen and in the version sheet. iPhone has no such prompt, so the sheet explains Share → Add to Home Screen.
- Checked with Chrome's own installability check (`Page.getInstallabilityErrors`): no errors for any version. It still needs a real Android phone for a final check.

## Version B · Garden

- Style only, in `b/style.css` (plus a petals element the shared high five adds, hidden in A and C). Fonts: Cormorant Garamond (headings) and Jost (text) in `shared/fonts/`.
- **Growth:** Levels are buds on one stem that open into blooms (done and current); Done chips have a bloom, Flearned a sprout, Foided a seed; progress bars are a vine ending in a flower; Life List items you've done become blooms; a high five opens a flower and bursts petals.
- Flowers: garlands on Home, the opening screen and welcome; a sprig on the meeting and Yearly cards; a climbing vine on the side menu on wide screens. They're SVGs in `b/img/`, drawn by a script (flower = rounded petals around a centre; leaves placed along curves). The script lived in Claude's scratchpad; ask Claude to regenerate them rather than editing by hand.

## Version D · Zen
- The idea: AXEN = Action + the Zen of that action. Calm warm paper (`#f6f2ea`), ink, and the brand red used only like a seal, for moments that matter. Instrument Serif (italic) for intentions and quotes, with the brand's Barlow Condensed and Montserrat.
- **Today:** a hero whose sky follows the time of day (dawn, day, dusk, night with stars), a mountain whose trail shows Maya's Level as "you are here", and a greeting. Below it:
  - **The pledge:** "This week, I will…" with a 7-day strip to the next circle. Reporting is Done, Flearned or Foided, and the result is pressed onto the card as a red **seal** (Foided gets a gentle message instead). Then "Commit next week's step", with suggestions.
  - **Five quiet minutes:** the daily habit, with a full-screen breathing guide (8-second in and out) and a 5-minute timer. Finishing it marks the habit done.
  - The climb (yearly goal as a filling ridge line), this month's theme, the **rope team** (the circle joined by a rope, with each member's item and last week's stamp; tap to send a high five), and the principle of the day.
- **Path:** dream to daily as a trail map, your record as a row of small stamps, and the year as a **wheel** of the 12 monthly themes (tap a month).
- **Life List:** the 150 goals as a **night sky**. Written goals are stars, lived ones glow red and empty slots are faint (tap one to add). The list is below.
- **Me:** photo with a level ring, and the five Levels as camps on the mountain (tap one), plus the Woodsman quote, numbers, Dream, Why, rope team and facts.
- D has its own opening screen (a red seal stamping in, then "See you on the mountaintop.") and its own icon (a white A as a peak against a dawn sky).
- `shared/core.js` holds the state and helpers that both apps use. A/B/C were moved onto it with no change in behavior.

## Source material
- Logo files and the 2019 mockups (25 unique screenshots) are in the public Google Drive folder "Logo Graphic Files": https://drive.google.com/drive/folders/1XOFdVI4qKxIAASUAqRw2p3mGcpd923hc

## Deploy log
- 2026-12-16: weekly RSVP (Coming? / Can't make it, send your Item ahead, cover your role, Add to calendar, Facilitator tally + remind); meeting timer fixed to 8–12 minute turns with the 2-minute knock and the 90-minute agenda; Scribe sheet that posts Items to the circle.
- 2026-12-15: first version. A, B and C, with Home, Goals (ladder, yearly goal with SMART/WOOP, AXEN Item reporting as done/flearned/foided, item history, habit streak, dream, monthly goals), Life List, Profile and Levels. Deployed to axen.brajesh.com.
- 2026-12-15: added the 2019 opening screen, AXEN > WORDS, people photos from the mockups, and Maya's circle with member details and high fives.
- 2026-12-15: added version D · Zen (Claude's own design). The start page and version switchers now list four versions.
- 2026-12-15: Near me filter on Ask the club (and a Near me only choice when asking).
- 2026-12-15: B restyled as Garden (cream, blush, sage, Cormorant Garamond + Jost, line-drawn flowers; growth details); new B icons.
- 2026-12-15: Club section: monthly club goal (with a Home card) and club wins.
- 2026-12-15: Messages mockup: simple text chat, Switch to WhatsApp when both agree, block and report.
- 2026-12-15: Circle tab with a circle thread and Ask the club (mockups); Facilitator tools moved under it.
- 2026-12-15: Facilitator tools behind View as: Facilitator (My circle tab, join requests, gate sign-off, check-ins, roles, circle code, settings, meeting mode).
- 2026-12-15: sign-up now ends with Find your circle (in person by city, or any virtual circle), Ask to join / circle code, and a Request sent screen. Maya's circle can be switched to virtual (Join video call).
- 2026-12-15: all versions are responsive (tablet/desktop rail and two columns), installable on Android with install screenshots and an Install button, and have welcome, sign-up and sign-in (email code) screens.
