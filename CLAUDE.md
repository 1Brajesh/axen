# axen.brajesh.com: AXEN app prototype

Read `NOTES.md` first. It has the user's decisions, how the app works and the deploy log. Update it after every change.

- **What:** a dummy PWA for AXEN club members, for Facilitator feedback. A Classic, B Handbook and C The Climb are one app in three styles (`shared/app.js`). D Zen is Claude's own design with its own app (`d/app.js`). All of them use `shared/core.js` and `shared/data.js`.
- **Rule:** the member handbook beats the 2019 mockups whenever they disagree.
- **Every screen must work on phone, tablet and desktop.** Check with `SIZES=phone,tablet,desktop npm run shots`. New screens with lots on them use `.cols > .col` and `wide: true`.
- **Repo:** github.com/1Brajesh/axen, branch `main`. Cloudflare Worker `axen` (static assets only).
- **Deploy:** `npx wrangler deploy`. There's no build step.
- **Check changes:** serve `public/` locally (`python3 -m http.server 8787 -d public`), then run `npm run shots` and look at `.shots/`. Keep A, B and C in step: change screens in `shared/`, and keep style-only changes in `a|b|c/style.css`. D has its own `d/app.js` and `d/style.css`.
