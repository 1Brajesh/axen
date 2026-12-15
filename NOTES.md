# AXEN prototype notes

## Decisions (from the user)
- **The handbook is the authority.** When `AXEN_Member_Handbook.pdf` (the user's Downloads folder) and the 2019 app mockups disagree, follow the handbook. For example, it's "Life List", not "Bucket List".
- **Purpose:** a dummy PWA for getting feedback before a functional build.
- **Testers:** Facilitators. Feedback is gathered by talking, so there's no feedback form in the app.
- **Three versions, style only.** Same screens, same data. More versions, possibly with different layouts, may come later.
- **Focus:** goal tracking and the user profile. Not built yet: meeting mode, the people search ("Swarm"), worksheets beyond WOOP + SMART, the glossary.
- **Hosting:** Cloudflare, at axen.brajesh.com.

## How it works
- One app (`public/shared/app.js`) runs in all three versions. `<html data-version>` says which version it is, and each version loads its own `style.css` on top of `shared/base.css`.
- Routing uses the URL hash (`#/goals`, `#/goal/yearly`, `#/life`, `#/profile`, `#/level/2`...). There are four tabs: Home, Goals, Life List and Profile.
- State lives in `localStorage` under `axen-demo-<v>`, so each version starts from the same sample member on its own. "Reset this demo" is in the version sheet (tap the round letter tag).
- Dates are relative to today. Meetings are on Tuesdays at 7pm, the yearly goal ends Dec 31, and the current month's theme comes from the handbook calendar.
- The sample member is Maya Torres, a made-up person, at Level II (Tools). She has a 62-item Life List and a bakery dream.
- **People photos** are the stock photos from the 2019 mockups, cropped into `shared/img/people/`. They're low resolution because they came from screenshots. Maya uses the photo from the mockups' "Jennifer M." profile. Her circle (Profile → My circle, tap for their AXEN Item and a high five) is Peter Avis, Marian Howell, Caleb Gregory and Walter Burns. Barry Fisher and Cameron Watts appear only among the meeting attendees on Home. Their dreams come from the mockups' Swarm screen, except "an extra on GoT", which became "an extra on a TV show".
- **Opening screen:** the 2019 one (red, wordmark, "See you on the mountaintop", worded as in the handbook). It shows once per browser session, and you can tap to skip it. `shots.mjs` turns it off.
- **AXEN > WORDS** (from the 2019 Facebook covers) is in the start page header and above the mission on Home.
- Saved demo state has a `STATE_VERSION` in `data.js`. Bump it when the saved shape changes, so older saved demos restart from the sample.
- Each version installs as its own app ("AXEN A/B/C"): the manifest's scope is `/a/` and so on. There is one service worker at `/sw.js`.
- Brand: red `#DD0419`. Headings use Barlow Condensed 800 and body text uses Montserrat, matching the handbook. The wordmark is `shared/img/wordmark.png`, cropped from the Drive logo files and used as a CSS mask, so any color works. The "A" mark is an SVG traced from the logo.

## Source material
- Logo files and the 2019 mockups (25 unique screenshots) are in the public Google Drive folder "Logo Graphic Files": https://drive.google.com/drive/folders/1XOFdVI4qKxIAASUAqRw2p3mGcpd923hc

## Deploy log
- 2026-12-15: first version. A, B and C, with Home, Goals (ladder, yearly goal with SMART/WOOP, AXEN Item reporting as done/flearned/foided, item history, habit streak, dream, monthly goals), Life List, Profile and Levels. Deployed to axen.brajesh.com.
- 2026-12-15: added the 2019 opening screen, AXEN > WORDS, people photos from the mockups, and Maya's circle with member details and high fives.
