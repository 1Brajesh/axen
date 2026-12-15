# AXEN app prototype

A clickable, installable (PWA) prototype of an app for members of **AXEN, a get things done kind of club**. It's a dummy app: one sample member, no backend, and nothing leaves the phone. It exists to collect feedback from Facilitators before building the real thing.

**Live:** https://axen.brajesh.com

It comes in three styles. The screens and data are the same; only the look changes.

| Version | Path | Look |
|---|---|---|
| A · Classic | `/a/` | Red header bars and white cards, from the 2019 app designs |
| B · Handbook | `/b/` | White pages, bold condensed type and thin rules, like the member handbook |
| C · The Climb | `/c/` | Dark, red-to-orange, with Levels shown as a path up a mountain |

## Layout

```
public/
  index.html, start.css   start page: pick a version, install help
  sw.js                   service worker (network first, offline fallback)
  shared/app.js           the whole app: screens, routing, actions
  shared/data.js          handbook content + the sample member
  shared/base.css         layout shared by all versions
  shared/fonts, img       Barlow Condensed, Montserrat, AXEN wordmark
  a|b|c/                  index.html, style.css, manifest.json, icons/
scripts/icons.mjs         draws the home-screen icons (npm run icons)
scripts/shots.mjs         screenshots every screen (npm run shots)
```

## Run and deploy

```sh
python3 -m http.server 8787 -d public   # local, then open http://localhost:8787
npx wrangler deploy                     # Cloudflare Worker "axen", static assets only
```
