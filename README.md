# MyRoomie

Roommate matching + property rentals + verified landlord portal, split into clean, separated folders and wired together with a tiny Node server.

## Folder structure

```
myroomie-project/
├── html/
│   └── index.html        ← single entry point, links css/ and js/
├── css/
│   └── styles.css        ← design tokens, fonts, every component style
├── js/
│   ├── data.js            ← mock data (properties, roommates, landlords…)
│   ├── components.js      ← reusable HTML builders (seal, badges, thumbnails)
│   ├── state.js            ← central app state + render loop
│   ├── renter.js            ← renter mobile app (9 screens)
│   ├── landlord.js          ← landlord dashboard (8 tabs)
│   ├── admin.js              ← admin console (8 tabs)
│   └── app.js                 ← entry point, wires clicks → state → render
└── node/
    ├── server.js          ← Express static server
    └── package.json
```

Each layer only knows about its own job: `css/` never contains markup, `js/`
never contains styling, and `html/` is just the shell that links the other
two. `data.js`, `state.js` and `components.js` are shared by all three app
areas (renter / landlord / admin) so there's a single source of truth.

## Why a Node server is needed

`js/app.js` uses native ES module `import`/`export` syntax across files.
Browsers block ES modules from loading over `file://`, so you can't just
double-click `html/index.html`. The Express server in `node/` serves
`/html`, `/css` and `/js` as siblings on `http://localhost:3000` so the
absolute links in `index.html` (`/css/styles.css`, `/js/app.js`) resolve
correctly and modules can `import` each other normally.

## Run it

```bash
cd node
npm install
npm start
```

Then open **http://localhost:3000**.

## What's inside

- **Renter App** — splash → welcome → account type → home (search, categories,
  featured properties, roommates, verified landlords) → property detail →
  roommate detail → live chat → inspection booking → saved, all in a phone frame.
- **Landlord Portal** — dashboard stats, property grid (delete works), tenant
  request approve/reject, a working "Add Property" form that publishes real
  listings, analytics, payments, verification status.
- **Admin Console** — platform overview, an interactive verification queue
  (approve/reject moves listings between tabs with a full document checklist),
  users, landlords, properties, reports, analytics, settings.

Everything is driven by one in-memory state object (`js/state.js`) and a
single delegated click handler in `js/app.js` — no framework, no build step.
