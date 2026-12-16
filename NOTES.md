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

- **Admins and roles** (2026-12-15): Claude proposed a ladder of roles (weekly circle roles, then Facilitator, city lead, club admin); the user asked for **Facilitator tools only**, behind a demo "View as" switch. Since 2026-12-16 the Facilitator runs the club, not a circle (see above).
- **Messaging** (2026-12-15): Claude advised against friends/following and club-wide DMs (a small committed circle is the point, and moderation is costly). The user asked for mockups of a **circle thread** and **Ask the club**. Ask Facilitators what their circles use between meetings today (WhatsApp?).
- **Messages** (2026-12-15): the user chose a **stripped-down chat**: text only, no notifications, no retention promise (the mockup says deleted after 90 days), with **Switch to WhatsApp** and **Block**. Claude added Report and the rule that both people must agree before numbers are shared. Phone numbers are asked for only when someone switches, never at sign-up.
- **Club-wide posting** (2026-12-15): the circle thread stays circle-only. Claude advised against a general club feed; the user asked for **club wins** (shared by choice, high fives only, no comments) and a **monthly club goal**.
- **B is now Garden** (2026-12-15): the user asked for something uplifting, flowers, a feminine vibe, and chose Claude's "Garden" direction with the growth idea. B was "Handbook" (white, condensed type, rules) before.
- **One worldwide club** (2026-12-15): "the club" is every AXEN member, in every city and virtual circle. The user added a **Near me** filter on Ask the club. Since 2026-12-16 "club" means your **local club** (AXEN Fort Lauderdale), and everyone together is **"AXEN"**: the Club tab became the **AXEN** tab (AXEN goal, AXEN wins) and Ask has **My club · Near me · All of AXEN**, with My club first. Whether each club also gets its own monthly goal adding up to AXEN's is still for the team.
- **Idea on hold: members pick their skin** (2026-12-15). The user likes it and is reviewing it with the team; not built. Claude's suggestion if it goes ahead: a one-time "Make it yours" card on Home after sign-up (not another sign-up step) plus a Look setting in Profile; one shared set of demo data across versions; skins change the look only, so Zen would either become a true skin (shared names and screens) or not be offered. Note which skin each Facilitator picks and why.
- **Members come when they can** (2026-12-16): weekly is preferred, but life happens (the user's words). So the app **asks every week** ("Coming Tuesday?") and never assumes anyone is in or out. Each person is Coming, Away or Hasn't said.
- **Clubs, and circles that change every week** (2026-12-16): the handbook has one Facilitator who runs the whole meeting, and circles of 4–5 are split on the night. The prototype had standing circles, each with its own Facilitator, which was wrong. The user decided to **plan for circles that mix every week** (they may stay the same, but can easily shift). So you join a **club**, and **circles** are made at each meeting from who's coming.
- **Who facilitates** (2026-12-16): usually the **club's founder**, who doesn't change. The founder sometimes asks someone to **step in** for a night, and **anyone** can be asked. Some clubs have **two founders or a co-Facilitator**. When the founder is away for a long stretch, **whoever they designate** approves new members, so co-Facilitators have full powers and the founder can add or remove them.
- **Meeting timer fixed** (2026-12-16): the handbook gives each member 8–12 minutes, and the Time Keeper knocks at 2 minutes left. The old timer was a 2-minute countdown, which was wrong.
- Open questions for Facilitators: who confirms Level gates (the prototype has the Facilitator sign off), whether the Scribe records outcomes in the app, who can become a Facilitator, and who runs each city.

- **Several AXEN Items a week** (2026-12-16): the handbook says one Item a week, but the user said members **typically take multiple actions**, and real practice wins. Decided: **up to 5 Items a week**, all **equal** (no main one), **not tied to a goal**. A **foided** Item is **carried over** to next week by default, and the member can **drop it** and start fresh. Done and flearned ones aren't carried.

## For the real app (not the mock)
- **Keep the screen on while the meeting timer runs** (the user, 2026-12-16): use the Screen Wake Lock API (or the native equivalent) during circle sharing, and release it when the timer stops or the meeting ends. Not built in the prototype.

## AXEN Items (A–D)
- **Data:** `S.items = { set, list: [{ text, outcome, note, carried?, shared? }] }` (up to `MAX_ITEMS` = 5 in `data.js`). `S.history` is one entry per Item with its `week`; `weeksOf()` groups it a week per card. Other members have `items` (this week's) and `last` (last week's outcomes, a list). `STATE_VERSION` is 4. Logic in `core.js`: `reportItems`, `tickItem`, `addItem`, `removeItem`, `carryOver`, `commitItems`, `tally`, `tallyText`.
- **Home card** (A–C "This week's AXEN Items · 3 of 5", D's pledge "This week, I will"): tick an Item off as you go (marks it Done), **Tell your circle** posts a ✅ Done early, **+ Add an action** until 5. The demo starts with 3, one of them carried over from last week's foid.
- **Report back:** one sheet with Done / Flearned / Foided and an optional line for each Item. A–C show chips; D presses a small seal on each. Then **Set next week's Items** (D: Commit next week's steps): foided ones are listed first, ticked to carry over (untick to drop), then up to 5 new lines (+ Add another, × to remove).
- **Circle sharing, the Scribe sheet and Can't make it** use the same pattern per person: a result for each of last week's Items, then up to 5 "Next week, they will…" lines. Choosing Foided adds that Item to next week's lines; changing it back takes it out. Items sent ahead arrive filled in.
- **The record** (Goals → Items → See all weeks): a card per week with "2 done · 1 flearned" and each Item's result. Totals count Items, not weeks.

## How it works
- One app (`public/shared/app.js`) runs in all three versions. `<html data-version>` says which version it is, and each version loads its own `style.css` on top of `shared/base.css`.
- Routing uses the URL hash (`#/goals`, `#/goal/yearly`, `#/life`, `#/profile`, `#/level/2`...). There are four tabs: Home, Goals, Life List and Profile.
- State lives in `localStorage` under `axen-demo-<v>`, so each version starts from the same sample member on its own. "Reset this demo" is in the version sheet (tap the round letter tag).
- Dates are relative to today. Meetings are on Tuesdays at 7pm, the yearly goal ends Dec 31, and the current month's theme comes from the handbook calendar.
- The sample member is Maya Torres, a made-up person, at Level II (Tools). She has a 62-item Life List and a bakery dream.
- **People photos** are the stock photos from the 2019 mockups, cropped into `shared/img/people/`. They're low resolution because they came from screenshots. Maya uses the photo from the mockups' "Jennifer M." profile. Her circle (Profile → My circle, tap for their AXEN Item and a high five) is Peter Avis, Marian Howell, Caleb Gregory and Walter Burns. Barry Fisher founded AXEN Fort Lauderdale (Maya's club) and Cameron Watts runs AXEN Fort Lauderdale North. The rest of Maya's club (`MEMBERS` in `data.js`: Nina, Raj, Rosa, Ben, Aisha, Luis, Tasha, Omar, Bea, Greg, Kofi, and Hana, who is new) are made up and show initials. Barry and Cameron (they used to appear among the attendee faces on Home, before the RSVP replaced the fixed "14 going"). Their dreams come from the mockups' Swarm screen, except "an extra on GoT", which became "an extra on a TV show".
- **Opening screen:** the 2019 one (red, wordmark, "See you on the mountaintop", worded as in the handbook). It shows once per browser session, and you can tap to skip it. `shots.mjs` turns it off.
- **AXEN > WORDS** (from the 2019 Facebook covers) is in the start page header and above the mission on Home.
- Saved demo state has a `STATE_VERSION` in `data.js`. Bump it when the saved shape changes, so older saved demos restart from the sample.
- Each version installs as its own app ("AXEN A/B/C"): the manifest's scope is `/a/` and so on. There is one service worker at `/sw.js`.
- Brand: red `#DD0419`. Headings use Barlow Condensed 800 and body text uses Montserrat, matching the handbook. The wordmark is `shared/img/wordmark.png`, cropped from the Drive logo files and used as a CSS mask, so any color works. The "A" mark is an SVG traced from the logo.

## Clubs and tonight's circles (A–D)

- **Club** = what you join (`CLUBS` in `data.js`: AXEN Fort Lauderdale, Tuesdays at Riverside Library, founder Barry, 18 members; and others). **Circle** = tonight's group of 4–5. `CIRCLE` in `data.js` is now Maya's circle **from the last meeting** (Peter, Marian, Caleb, Walter), which powers the circle thread, Messages and "Your last circle" on Profile. `LAST_CIRCLES` has all three of last week's circles.
- **Making circles** (`proposeCircles()` in `core.js`): from everyone who said yes (plus walk-ins, plus whoever runs the meeting), it keeps last week's circles where they fit, makes enough circles for 4–5 each, then adds new and returning people to the smallest circles, one newcomer per circle where possible. **Roles** (`suggestRoles()`) go to whoever in that circle has served the role least (`ROLE_COUNTS`; Maya's own from her profile), and newcomers don't get one. With the sample answers that's 14 people in 3 circles; Maya is in Circle 3 with Peter, Caleb and Hana, as Scribe.
- Until the Facilitator taps **Confirm circles**, the proposal keeps updating as RSVPs change. Moving someone or changing a role confirms them first. Data: `S.night` (fresh each week).
- **Members see** "Tonight · Circle 3 · with Peter, Caleb and Hana · You're the Scribe" and **Open circle sharing** on Home once circles are confirmed. Before that, "Circles of 4–5 are made on the night." **To see it in the demo:** View as Facilitator → Circle → Facilitator → Make tonight's circles → Confirm, then switch back to Member.
- **Circle sharing** (`#/meeting`, was Facilitator-only meeting mode) is now on any phone in a confirmed circle: that circle's people, its Time Keeper's clock, its Scribe. Away members who sent their Item ahead appear in the circle that has most of their last circle (`aheadIn()`).

## Circle tab: thread and Ask the club (A–D)

- A **Circle** tab (`#/thread`, `#/ask`) with a sub-nav: *Circle thread* · *Messages* · *Ask* · *Facilitator* (only in View as: Facilitator; that used to be its own My circle tab). The tab shows a red count of unread posts; Home/Today shows the latest post.
- **Circle thread:** only your circle from the last meeting sees it; a new one would start with each meeting's circle. Post types: Message, ✅ Done early, 🆘 Need a push, plus 📣 Check-in (Accountability Caller) and 📌 From the Facilitator. High fives, replies, and ··· → mute / report (toasts). On wide screens a side column shows each member's AXEN Item this week.
- **Ask for help** (was Ask the club): Maya's own ask (with an offer to Accept), "You can help with" skills (editable), and asks from made-up members; asks that match her skills are highlighted. *I can help* sends an offer; a new ask gets a demo offer after 4 seconds (from Rosa in her club when she asked My club, otherwise Priya from AXEN Miami). Accepting would open a private chat (toast).
- **Filters** on Ask: *My club* (the default) / *Near me* / *All of AXEN* above the list, and *Who should see it? My club / Near me / All of AXEN* when posting (My club first). Club asks have `club: true` in `data.js` (Raj and Nina). "Near" means the same area: `AREAS` in `data.js` groups South Florida towns (Fort Lauderdale, Miami, ...); elsewhere it's the same city (`areaOf()` in `core.js`). Your own club counts as near when it meets in person. Maya sees 2 / 6 / 8 asks.
- Data: `seedSocial()` in `data.js` (`S.social`); logic in `core.js` (`threadPosts`, `postAdd`, `askAdd`, `askMatches`, ...).
- **Messages** (`#/messages`, `#/chat/<id>`): who you can message is people in your circle (New message, or Message on a member's card) and anyone whose Ask the club offer you accepted, or who accepted yours (Accept opens the chat; offering help gets a demo "accepted" chat after 5 seconds). Text only, a 1,000-character limit, a demo reply after 2.5 seconds.
- **Switch to WhatsApp:** tap it, enter your number (country code filled in, "Remember it" ticked), and the other person sees "… wants to switch to WhatsApp" with Share mine too / Not now. Once both share, both get **Chat on WhatsApp** (a `wa.me` link; a toast in the demo). Peter's chat starts with his request; Marian's is already switched; others agree after 3.5 seconds. The saved number shows at the bottom of Messages with Forget my number. Numbers are fictional 555-01xx.
- ··· in a chat: Switch to WhatsApp, Block (they aren't told) and Report (reason, "also block"). The Circle tab's red count adds up unread posts and messages. Data: `seedChats()` (`S.chats`); logic in `core.js` (`chatList`, `chatSend`, `waShare`, `waTheyAgree`, ...).

- **AXEN goal on Home** (2026-12-16, the user's call after Claude said the AXEN tab mattered least to members): the goal lives on a **Home card** where you tap **I'm in** / **Log what you did** directly. The card's *AXEN wins ›* link opens **All of AXEN** (`#/club`, a page with a back button; no longer in the Circle sub-nav, which is now Thread · Messages · Ask · Facilitator). That page has this month's **AXEN goal** (`CLUB_GOALS` in `data.js`, one per month to fit the month's theme; December is a 600-toy drive), with progress, members taking part, **I'm in**, **Log what you did** (a number and a note), and *Latest from AXEN*. **AXEN wins:** shared by choice, high fives only. *Share a win* offers Maya's Level, Life List items she crossed off and monthly goals she finished, or "Something else"; her own wins can be removed. Data: `seedClub()` (`S.club`); logic in `core.js` (`clubGoal`, `clubLog`, `winsList`, `winShare`, `winOptions`).

## Coming this week? and the Scribe sheet (A–D)

- **RSVP** on the Next meeting card (A–C Home) or its own card under the pledge (D Today): *Coming Tuesday?* **I'll be there** / **Can't make it**, with who else is coming. Data: `S.rsvp`, which starts fresh each week (`rsvp()` in `core.js`; sample answers in `seedRsvp()`: Peter and Caleb coming, Marian away on a work trip with her Item sent ahead, Walter hasn't said).
- **I'll be there:** a count with faces, **Add to calendar** (a real weekly `.ics` file: `calendarFile()`), and **Scribe sheet** if Maya is the Scribe. *Change* goes back to the question.
- **Can't make it** (a sheet): an optional reason, **send your Items ahead** (a result for each of this week's Items + up to 5 next steps, which become her new AXEN Items) and **Ask the circle to cover Scribe** (her role). It posts once to the circle thread (🗓️ Can't make it). In the demo, Peter replies "I've got Scribe 👍" after 3.5 seconds and takes the role.
- **Facilitator** (`#/lead`): "3 coming · 1 away · 1 hasn't said", a list with reasons, and **Remind Walter** (by email; in the demo he says yes after 4 seconds). Meeting mode starts from these answers.
- **Scribe sheet** (`#/scribe`, from the Home card when Maya is the Scribe): one card per person with last week's Items, each Done/Flearned/Foided, **Notes** (wins, obstacles, asks) and **Next week, they will…**. It saves as you type (`S.scribe`, fresh each week; Peter's row is a filled-in example, and away members who sent their Items ahead are filled in). **Post Items to the circle** makes one 📝 post in the thread; Maya's own next steps become her AXEN Items. This is what the handbook asks of the Scribe ("records AXEN Items and posts them").

## Facilitator tools (A–D)

- The version sheet has **View as: Member / Stand-in / Facilitator** (`S.viewAs`):
  - **Member:** Barry (founder) runs Tuesday.
  - **Facilitator:** Maya co-founded the club with Barry and is running Tuesday. If she taps Can't make it, the sheet asks who will step in (Barry first).
  - **Stand-in:** Barry has asked Maya to run Tuesday. Home shows his request (Yes, I'll run it / Not this time). Once she says yes she gets that night's tools only (who's coming, circles, run the night) until the meeting ends; then Home thanks her (counts toward Level V: Lead an AXEN).
- `#/lead` (Circle tab → Facilitator, or "Stepping in"): **Next meeting** (who's running it, the club-wide RSVP with away/hasn't-said names and Remind, **Make tonight's circles**, **Run the night**). Facilitator only: **Join requests**, **Needs you** (sign off Caleb's gate, nudge Greg, who missed 2 meetings), **Facilitators** (founder, co-founder, + Co-Facilitator / Remove, Ask to step in), **Members** with attendance dots, **Invite** (club code), **Club settings**.
- `#/circles`: tonight's circles as cards (tap a person to move them to another or a new circle; tap a role to change who has it), **Confirm circles** / Start over, **Add someone who turned up**, and who's not in a circle.
- `#/night`: **Opening** checklist (announcements with this month's theme and club goal, Pick someone to read the mission, introductions), **Circle sharing** (link to circles and your own circle), **Goal call** (leverage, wins, Pick someone to close), **End the night** (saves attendance for the whole club).
- `#/meeting`: a strip of the 90-minute meeting (Opening 0–15 · **Circle sharing 15–75** · Goal call 75–90), then one person at a time: Here/Away (filled in from the RSVP), last week's AXEN Items (filled in if they sent them ahead), each Done/Flearned/Foided, and up to 5 "Next week, they will…" lines. The **Time Keeper's clock** is one turn each: 8–12 minutes (it starts at about 60 minutes ÷ circle size, and − / + changes it), with a bar, a red mark and a **knock at 2 minutes left** (vibrate, toast, red card: "time to commit"), then "Time" at zero. The wrap-up says what comes next (the Goal call). Saving records attendance, and Maya's own results and next steps become her AXEN Items.
- Data: `seedLead()` in `data.js` (in `S.lead`, made on first use: requests, attendance for the whole club, `cofacs`, `stepIn`); `S.standin`; `S.night`. Logic in `core.js` (`roster`, `host`, `canRun`, `facilitators`, `nightCircles`, `confirmCircles`, `moveTo`, `setRole`, `nightEnd`, `mtgStart`, ...). Both apps draw their own screens. `STATE_VERSION` is 3.

## Welcome, sign up and sign in
- Routes `#/welcome`, `#/signin`, `#/signup`, `#/code`, `#/setup`, in both apps. If you're not signed in, any other route goes to `#/welcome`. If you are, the sign-in routes go to Today/Home. The guard is `authRedirect()` in `core.js`.
- "Signed in" is a flag in `localStorage` (`axen-auth-<v>`), one per version, so it's separate from the demo data and a reset keeps you signed in. The sign-in in progress (mode, email, name) is in `sessionStorage` (`axen-pending-<v>`).
- The code screen has six boxes. Typing moves along, backspace goes back, and pasting or the phone's autofill (`autocomplete="one-time-code"`) fills all six. **Any 6 digits work.** "Send a new code" unlocks after 30 seconds.
- Sign-up steps: name + email → code → **About you** (photo, name, city) → **Find your circle** → **Request sent** (or "You're in" with a code) → Maya's sample account (a toast says so). A chosen photo previews on the device only.
- **Find your club** (`#/circle`): a club-code shortcut (any code joins AXEN Fort Lauderdale), then two tabs. *Near me* searches in-person clubs by city (made-up clubs in Fort Lauderdale and Miami); any other city shows "No AXEN club in … yet" with *See virtual clubs* and *Tell me when AXEN comes to …*. *Virtual* lists every virtual club, soonest first, with times in the viewer's own time zone; circles meet in breakout rooms.
- Clubs are `CLUBS` in `data.js` (`myClub()` in `core.js`). Virtual clubs store their meeting time in the Facilitator's time zone; `nextVirtual()` / `circleWhen()` in `core.js` convert it with `Intl`.
- **Maya's club** is in person (AXEN Fort Lauderdale, Riverside Library) by default. The version sheet has *Maya's club meets: In person / On video* (`S.member.circleKind`). On video, Home/Today shows **Join video call** (it says the call opens 10 minutes before), the club becomes AXEN Virtual · Tuesday Evenings, and her last circle shows cities from around the U.S. (`vcity`). In person, the place shows with a map link (a demo toast).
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
  - **The pledge:** "This week, I will…", now a list of up to 5 promises with a 7-day strip to the next circle. Reporting seals each one Done, Flearned or Foided (a small seal per Item). Then "Commit next week's steps", with suggestions that fill the next empty line.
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
- 2026-12-16: up to 5 AXEN Items a week, all equal. Tick off during the week, report each one, foided ones carried over unless dropped. Circle sharing, the Scribe sheet, Can't make it and the record all work per Item.
- 2026-12-16: AXEN goal moved onto Home (join and log right on the card). The AXEN tab is gone from Circle; AXEN wins are one tap away from the card.
- 2026-12-16: "Club" now means your local club. The Club tab is the AXEN tab (AXEN goal, AXEN wins), and Ask has My club · Near me · All of AXEN (My club by default, also when posting).
- 2026-12-16: clubs instead of standing circles. Find your club; tonight's circles proposed from RSVPs (last week's groups kept where they fit, newcomers spread, roles to whoever served least), confirmed and edited by the Facilitator; Run the night (Opening, circle sharing, Goal call); Facilitator = founder, with co-Facilitators and one-night stand-ins (new "Stand-in" view); circle sharing on any member's phone.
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
