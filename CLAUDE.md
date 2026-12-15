# axen.brajesh.com: AXEN app prototype

Read `NOTES.md` first. It has the user's decisions, how the app works and the deploy log. Update it after every change.

- **What:** a dummy PWA for AXEN club members, in three styles (A Classic, B Handbook, C The Climb), for Facilitator feedback.
- **Rule:** the member handbook beats the 2019 mockups whenever they disagree.
- **Repo:** github.com/1Brajesh/axen, branch `main`. Cloudflare Worker `axen` (static assets only).
- **Deploy:** `npx wrangler deploy`. There's no build step.
- **Check changes:** serve `public/` locally (`python3 -m http.server 8787 -d public`), then run `npm run shots` and look at `.shots/`. Keep the three versions in step: change screens in `shared/`, and keep style-only changes in `a|b|c/style.css`.
