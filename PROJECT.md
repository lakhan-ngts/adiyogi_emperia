# Adiyogi Emperia — Frontend (this milestone)

Frontend-only build of the Adiyogi Emperia sports-streaming web app. The full
product spec is in [`README.md`](./README.md) (the handoff package). This file
just covers the repo shape and how to run it.

## Stack

- **Monorepo** (npm workspaces) per README §9.1.
- **`apps/web`** — the frontend: **React + Vite + TypeScript**, React Router,
  plain CSS with the design tokens, `lucide-react` icons.
- **`apps/web-server`** — a **NestJS** host that serves the built SPA via
  **`@nestjs/serve-static`** with an `index.html` SPA fallback.
- **`apps/api`** — **NEXT PHASE** Node.js + MongoDB backend, scaffolded and
  intentionally empty. The web app never talks to it yet.

There is **no backend, database, auth server or admin panel** this milestone.
All content lives in one swappable mock-data layer so real APIs can be wired in
later without touching the UI.

## Run

```bash
npm install

# Dev (Vite dev server with HMR) → http://localhost:5173
npm run dev

# Production: build the SPA, then serve it with the NestJS host → http://localhost:3000
npm run build      # builds apps/web then apps/web-server
npm start          # or: npm run start:prod
```

## Where things live (`apps/web/src`)

| Path | What |
|---|---|
| `theme/tokens.css` | The `:root` design tokens **verbatim** from the prototype (§7). |
| `theme/animations.css` | Keyframes (`ae-pulse`, `ae-fade-up`, …). |
| `theme/base.css` | Reset, `.ae-tnum`, hidden-scrollbar rails, reusable hover helpers. |
| `data/mock-data.ts` | Every §8 dataset (matches, leagues, highlights, plans, …). **Swap this for the API later.** |
| `data/legal.ts` | `legalPagesRaw` legal/info copy, verbatim. |
| `state/AppContext.tsx` | Global store: `signedIn`, watchlist, settings, toasts, overlays (persists trivial prefs to localStorage). |
| `lib/nav.ts` | Route builders + `useNav()`; carries item objects in router state. |
| `components/` | `Header`, `Footer`, `MobileNav`, `Rail`/cards, `ChipRow`, `Modal`, `Toast`, `PlayerShell`, `Overlays`, `PlanCard`, `FavSportCombo`, `Icon`. |
| `pages/` | One component per screen in §3 (+ `pages/auth`, `pages/legal`). |

## Routes (§9.3)

`/` · `/match/:id` · `/watch/:id` · `/reels` `/reels/:id` · `/news/:id` ·
`/leagues` `/leagues/:id` · `/schedule` · `/history` `/live` `/highlights` ·
`/plans` · `/subscribe[/choose|/checkout|/success]` ·
`/profile[/edit|/watchlist|/notifications|/settings|/help]` · `/signup`
`/login` `/verify` · `/about` `/terms` `/privacy` `/cookies` `/refund`
`/disclaimer` `/contact`.

Every header / footer / bottom-nav link routes to one of these — no dead links.

## Notes / intentional constraints

- **App language = English + हिन्दी only**; **Region/timezone = IST only** (§3.11).
- All logos, images and store badges are the included **placeholders** — shipped as-is.
- Reels is a real Instagram-style vertical scroll/snap feed (§3.4).
- Assets are copied to `apps/web/public/assets` and served at `/assets/...`.
