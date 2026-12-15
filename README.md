# AXEN app prototype

A clickable, installable (PWA) prototype of an app for members of **AXEN, a get things done kind of club**. It's a dummy app: one sample member, no backend, and nothing leaves the phone. It exists to collect feedback from Facilitators before building the real thing.

**Live:** https://axen.brajesh.com

It comes in four designs. A, B and C share their screens and data and change only the look. D is a fresh design by Claude, using the same data.

| Version | Path | Look |
|---|---|---|
| A · Classic | `/a/` | Red header bars and white cards, from the 2019 app designs |
| B · Garden | `/b/` | Soft and uplifting: cream, blush and sage, a serif, line-drawn flowers; goals grow like a garden |
| C · The Climb | `/c/` | Dark, red-to-orange, with Levels shown as a path up a mountain |
| D · Zen | `/d/` | Claude's own design: warm paper, a mountain whose sky follows the time of day, a weekly pledge sealed with a red stamp, five quiet minutes with a breathing guide, and the Life List as a night sky |

## Layout

```
public/
  index.html, start.css   start page: pick a version, install help
  sw.js                   service worker (network first, offline fallback)
  shared/core.js          state, helpers and derived numbers used by every version
  shared/app.js           the A/B/C app: screens, routing, actions
  shared/data.js          handbook content + the sample member
  d/app.js, d/style.css   version D: its own screens and styles
  shared/base.css         layout shared by all versions
  shared/fonts, img       Barlow Condensed, Montserrat, AXEN wordmark
  a|b|c|d/                index.html, style.css, manifest.json, icons/, screens/
scripts/icons.mjs         draws the home-screen icons (npm run icons)
scripts/shots.mjs         screenshots every screen (npm run shots; SIZES=phone,tablet,desktop)
scripts/store-shots.mjs   the install-sheet pictures in <v>/screens/ (npm run store-shots)
```

## Run and deploy

```sh
python3 -m http.server 8787 -d public   # local, then open http://localhost:8787
npx wrangler deploy                     # Cloudflare Worker "axen", static assets only
```
