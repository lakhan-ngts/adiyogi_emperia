# Handoff: Adiyogi Emperia — Sports Streaming Web App (Frontend Build)

## 0. Read this first — what this package is and what to do

This bundle contains a **complete, working HTML prototype** of the Adiyogi Emperia
sports-streaming website plus **every asset it uses** (logos, dummy images, badges).

- The prototype is a **design reference**, not production code to ship as-is. It is a
  single self-contained HTML file written in an internal component format. Do **not**
  copy the HTML verbatim into production.
- **Your task:** recreate this prototype faithfully as a **frontend application** in a
  **NestJS-based project** (see §9 for the recommended project shape), pixel-for-pixel,
  screen-for-screen, interaction-for-interaction.
- This is a **frontend-only milestone.** There is **no backend, no database, and no
  admin panel yet.** All data is hardcoded/dummy. We will show this frontend to the
  client; once they finalize copy, imagery and features, we will add the admin panel and
  the real backend in a later phase. So: **keep all data in a single easily-swappable
  layer** (constants / mock services) so we can replace it with real API calls later
  without touching the UI.
- **Confirmed stack:** **NestJS is our frontend** for this app. The **backend (later
  phase)** will be **Node.js + MongoDB**. Build the frontend now so it talks to a mock
  data layer today and can later swap to REST/HTTP calls against the Node.js + MongoDB
  backend with **no UI changes** (co-locate all data access behind service functions —
  see §8 and §9).
- **All placeholder assets (logo, images, store badges) are intentionally included.**
  Ship them as-is. They will be replaced when the client finalizes branding.

> **Stack decision (final):** the **frontend is a NestJS app**, and the **backend (a
> later phase) is Node.js + MongoDB**. NestJS is a Node framework, so "frontend in
> NestJS" concretely means one of the two shapes in §9 — either a NestJS server that
> serves a component-based frontend (React + Vite), or a NestJS app with a server-side
> view engine (Handlebars/EJS). Pick per team preference; the UI spec (§3–§8) is
> identical either way. Whatever is chosen, keep the frontend and the future
> Node.js + MongoDB backend **cleanly separated** so the backend can be added without
> touching the UI.

## 1. Fidelity

**High fidelity (hi-fi).** Every color, font, size, spacing, radius, shadow, hover state
and interaction in the prototype is intentional and final for this milestone. Recreate it
**pixel-perfectly**. Exact values are in §7 (Design Tokens); each screen's specifics are
in §3.

## 2. Product overview

Adiyogi Emperia is an **India-first live-sports streaming platform** (think JioHotstar /
Hotstar-style) covering cricket, kabaddi, kho kho, football, Formula 1, MotoGP and more.
It is a **responsive web app** — one codebase that adapts from a 360px phone up to a wide
desktop. The prototype includes:

- A rich **Home** page (hero slider + many horizontally-scrolling content rails).
- **Match Centre** (live video player + scorecard + commentary tabs).
- **Video / Highlight** watch page (player + comments + up-next rail).
- **Reels** — a full-screen **vertical scroll/swipe feed** exactly like Instagram Reels.
- **News Story** article page (with a live comment thread).
- **League** page, **Schedule** page, **Collections** (Watch history / Live & upcoming /
  Highlights).
- **Plans & Passes** + a **Subscription flow** (manage → choose → checkout → success)
  with a Razorpay-style checkout.
- **Profile** with **Watchlist / Notifications / Settings / Help** sub-sections.
- **Auth screens**: Sign up, Log in, OTP verification (currently reachable from premium
  CTAs; a real paywall gate will trigger them later).
- **Legal / info pages**: About us, Terms of Use, Privacy Policy, Cookie Policy, Refund &
  Cancellation, Disclaimer, Contact us.
- **Overlays**: global search, sport picker, notifications dropdown, support-ticket modal,
  toasts, clear-history confirm.

The whole thing runs as a **single-page app**: navigation is handled by an in-memory
`view` state + a `nav` history stack (a "back" stack), **not** by URLs. See §5.
When you rebuild it you SHOULD introduce **real routes/URLs** (see §9.3) so pages are
linkable/shareable — the prototype's view names map cleanly to routes.

## 3. Screens / Views (recreate every one)

Below, each screen lists its purpose, layout and components. Exact colors/typography are
token references from §7. **Copy (text) shown is the exact text to use.** Open the
prototype in a browser alongside this doc and match it visually.

Global responsive breakpoints used throughout (from state `w` = window width):
- `isMobile` = width **< 820px** (bottom tab bar shows, header collapses).
- `isDesktop` = width **≥ 820px**.
- `navWide` = width **≥ 1100px** (full inline top nav).
- Many grids also switch at **≥ 900px** and **≥ 720px** (see per-screen notes).

### 3.1 Home (`view: 'home'`) — the default landing screen
The app **opens directly on Home** (there is no separate marketing landing page in the
live flow; a legacy landing block exists in the prototype but is unreachable — do **not**
port it).

- **Sticky top header** (z-index 40, translucent `rgba(247,248,250,0.82)` + backdrop
  blur, bottom border `--border-subtle`), max-width **1200px** centered:
  - Left: logo `assets/logo/logo-full-dark.png`, height 24–26px, clicking → Home.
  - Inline nav (desktop ≥1100): **Home** (active pill, accent bg `--accent-soft`, accent
    text), **Reels**, **League**, **Schedule**, **Plans** — each a pill with a lucide icon
    (`house`, `clapperboard`, `trophy`, `calendar-days`, `crown`) + label, 13px/700,
    hover → `--hover` bg.
  - Right cluster: search (desktop = 220px pill "Search matches, teams…"; mobile = round
    icon button), and **auth-state-dependent controls**:
    - **Signed out** (default): "Log in" outline button (desktop only) + "Get started"
      gradient button (`--grad-brand`, white text, `arrow-right` icon, shadow
      `0 4px 12px rgba(255,107,26,.28)`).
    - **Signed in**: watchlist (`bookmark`) round button, notifications (`bell`) round
      button with a red unread badge (count), and a circular avatar "AM" with
      `--grad-brand` bg. (Notification bell only shows when signed in.)
- **Greeting block**: kicker "What's on tonight?" (12px, tertiary, uppercase), title
  "Hey, Aarav 👋" (24px/800). Right: "Full schedule" link (accent, `calendar-days`).
- **Sport filter chips row**: horizontal scroll. First chip "All" (dark bg
  `--text-primary`, `layout-grid` icon). Then one chip per sport (`homeSports`) with icon,
  name and a small count. A trailing **"Filter"** button (`sliders-horizontal`) opens the
  Sport Picker overlay (§4).
- **Hero slider** (`#ae-home-hero`): rounded 20px, `aspect-ratio 21/9`, min-height
  `clamp(360px,52vw,440px)`, dark media bg image with a left-to-right dark gradient
  overlay. Content bottom-left, max-width 640px: a badge chip (live/featured/trending),
  a kicker, an H1 title (Barlow Condensed, uppercase, `clamp(1.7rem,3.6vw,3rem)`), a sub
  line, CTA buttons. Auto-advances every ~6s; has prev/next controls and dot indicators.
  Three slides: **LIVE** (Mumbai Mavericks vs Delhi Dynamos), **FEATURED** (tournament),
  **TRENDING** (top highlight). Slide bg images come from `homeHeroSlides[].bg`.
- **Content rails** (each: a section header with title + "See all", then an
  `.ae-hscroll` horizontally scrolling row of cards; scrollbars hidden). In order:
  1. **Continue watching** (`continueWatching`) — 16:9 cards with progress bar.
  2. **New on Adiyogi Emperia** (`railNew`).
  3. **Top 10 this week** (`top10`) — big outlined rank numeral + poster (9:16).
  4. **Live now** (`liveMatches`) — cards with a pulsing red LIVE badge.
  5. **Trending reels** (`reelsFeed`) — 9:16 poster cards; tap → Reels feed at that index.
  6. **Highlights** (`highlights`).
  7. **Cricket right now** (`railCricket`).
  8. **Racing & Motorsport** (`railRacing`).
  9. **Most viewed this week** (`railMostViewed`).
  10. **Latest news** (`railNews`) — tap → Story page.
  11. **Watch in your language** (`languages`) — gradient tiles.
  12. **Tournaments** (`tournaments`).
- **"Go Pro" upsell banner** (gradient) → Plans.
- **"Sports we cover" grid** + **"What fans are saying" reviews** (auto-advancing
  horizontal carousel `#ae-reviews`, `testimonials`).
- **"Match-day newsletter" band** (email input + Subscribe → toast "Subscribed — check
  your inbox").
- **"Take the game anywhere" app-download band**: `smartphone` icon + heading + two store
  badge **images**: `assets/img/badge-app-store.png` and
  `assets/img/badge-google-play.png`, each `height:clamp(44px,5vw,52px);width:auto`
  (responsive, tap-friendly), wrapping on narrow screens.
- **Footer** (see §6 — every link must route somewhere).
- **Mobile bottom nav** (only when `isMobile`): fixed bottom bar, 62px tall, 5 tabs —
  Home / Reels / League / Plans / Profile (lucide `house`, `clapperboard`, `trophy`,
  `crown`, `user-round`), active tab in accent.

### 3.2 Match Centre (`view: 'match'`)
Opened from any live match card. Sticky header with **Back** button, league name, and a
logo (→ Home). Body max-width 1200px, two-column flex (wraps on mobile):
- **Left (flex 1 1 600px):** 16:9 video area (dark bg image, LIVE badge top-left with
  pulsing dot, viewer count top-right, big circular play button center, a scrub bar at
  72% with a draggable knob and time labels at the bottom). Below: title, teams/score,
  action buttons (Like / Save / Follow / Share — toggle state, show toasts).
- **Tabs** (`matchTab`): **Commentary** (default), **Scorecard**, **Stats**, **Line-ups**
  (or similar) — switching swaps the panel content below.
- **Right column:** "Coming up next" list (`matchUpNext`), "Trending highlights"
  (`sidebarHighlights`). Sticky.

### 3.3 Video / Highlight watch page (`view: 'video'`)
Player at top (same treatment as match, non-live). Below: title, meta, action row
(Like / Save / Share — `saveColor`/`saveLabel` reflect saved state). A **comment thread**
(`vidComments`, live add via input → `postVidComment`, per-comment like toggle). **Right
column is sticky** and contains **Up next**, **Trending highlights**, and a **Go Pro**
upsell card.

### 3.4 Reels (`view: 'reels'`) — Instagram-style vertical feed ⭐
This was recently rebuilt — match it exactly:
- Full-viewport dark screen (`height:100vh`, `background:#000`, flex column, `overflow:hidden`).
- **Header** (flex:none): Back button, "Reels" title, and a live "**{current} / {total}**"
  counter on the right.
- **Scroll container** (`.ae-reelscroll`): `flex:1; overflow-y:scroll;
  scroll-snap-type:y mandatory; -webkit-overflow-scrolling:touch;
  overscroll-behavior:contain;` scrollbar hidden. Works with **mouse wheel, trackpad and
  touch swipe** natively.
- **Each reel = one snap slide**: `height:100%; scroll-snap-align:start;
  scroll-snap-stop:always;`, centered. Inner card is a phone-shaped column
  (`max-width:min(100%, calc((100vh - 58px) * 9 / 16))`) so it is **full-bleed on mobile**
  and a **centered phone-width column on desktop**. Contents: bg image (cover), top→bottom
  dark gradient, center play button, bottom-left caption (channel avatar "AE", verified
  tick, "OFFICIAL CLIP", title), bottom-right action rail (views `eye`, **Save** `bookmark`
  — color reflects saved state, **Share** `share-2`), and a subtle "SWIPE FOR NEXT" hint.
- **Behavior:** opening a specific reel scrolls straight to it (initial index from `ctx`);
  scrolling updates the header counter (`onReelScroll` rounds `scrollTop/clientHeight`);
  Save/Share are **per-reel**. Data: `reelSlides` (derived from `reelsFeed`).

### 3.5 News Story (`view: 'story'`)
Article page: hero image, tag, headline, byline/meta, lede + body, and a **live comment
thread** (`storyComments`, add via `postStoryComment`, per-comment like). Right column:
trending highlights.

### 3.6 League (`view: 'leagues'`)
League landing: header, a sport-chip filter row (`leagueSportChips`), fixtures/results,
"Coming up next" list, featured highlights rail, and a highlights grid
(`highlightsFiltered` with `hlChips`).

### 3.7 Schedule (`view: 'schedule'`)
`data-screen-label="Schedule"`. Upcoming leagues/matches grouped by day/sport
(`scheduleGroups`), with sport chips.

### 3.8 Collections (`view: 'collection'`, `ctx.kind`)
One screen, three modes via `collKind`:
- **history** — Watch history, grouped Today/Yesterday/Earlier (`histSections`), a chip
  filter (`histChips`), empty state, and a "Clear history" action → confirm dialog.
- **live** — Live & upcoming (`collLiveFiltered` / `collUpcomingFiltered`) with `liveChips`.
- **highlights** — All highlights (`highlightsFiltered`) with `hlChips`.

### 3.9 Plans & Passes (`view: 'plans'`)
`data-screen-label="Plans"`. Hero ("Watch it all, your way"), then plan cards
(`plansUi` from `plans`): **Free** (₹0 / forever), **Pro Monthly** (₹149 /mo, badge "MOST
POPULAR", featured), **Pro Annual** (₹999 /yr, "SAVE 44%"). Each card: icon tile, label,
tagline, price + period + sub, feature list, CTA. Also passes (`passes`) and an FAQ
(`faqs`, accordion `faqOpen`).

### 3.10 Subscription flow (`view: 'sub'`, `subStep`)
`data-screen-label="Subscription"`. Sticky header with a step-aware title (`subTitleMap`)
and back. Four steps:
- **manage** (default) — current plan card, billing history (`ae-tnum` dates), manage
  actions.
- **choose** — plan grid (`plansUi`), select → `selPlanId`.
- **checkout** — order summary (base + 18% GST + total via `fmt`), payment method picker
  (`payId`: UPI / card / netbanking / wallet), **Razorpay**-style "Pay" button.
- **success** — green check, confirmation, receipt-style summary.

### 3.11 Profile (`view: 'profile'` / `profileSec`)
Header with avatar/name/plan. Sub-sections (`profileSec`): **watchlist** (default),
**notifications**, **settings**, **help**.
- **Watchlist** — grid of saved items (`watchlistItems` from `savedMap`); empty state.
- **Notifications** — preference toggles (`notifPrefs`: Match start / Scores / New
  highlights / Offers) + a notifications list.
- **Settings** — grouped rows; opening a row pushes a settings sub-page (`settingsPage`):
  - **Video quality** (`vidQualityOpts`: Auto / 1080p / 720p / 480p).
  - **App language** (`appLangOpts`) — **only English + हिन्दी (Hindi)**. (Intentionally
    limited for this milestone.)
  - **Commentary language** (`commLangOpts`: English, Hindi, Tamil, Telugu, Kannada).
  - **Region & time zone** (`tzOpts`) — **only India Standard Time (GMT+5:30)**.
    (Intentionally limited for this milestone.)
  - **Manage devices** (`deviceRows`) — list with per-device "Sign out".
  - Also: autoplay/data-saver toggles (`setts`), Clear watch history (confirm dialog),
    Sign out.
- **Help** — FAQ accordion (`faqs`) + "Raise a support ticket" → support modal (§4).

### 3.12 Auth — Sign up / Log in / OTP (`view: 'signup' | 'login' | 'otp'`)
Full-screen dark layouts with a blurred sports photo bg (`player-stage.jpg` /
`match-hero.jpg`) and a light logo. Reachable today from premium CTAs; **later a paywall
gate on locked content will force these.**
- **Sign up / Log in** — form (name/email/phone), social options, CTA → OTP.
- **OTP** — 6-box code input (`otp` state, prefilled `4 2 8 _ _ _`), resend timer.
  **Completing OTP sets `signedIn: true`, clears the nav stack, and returns Home.**

### 3.13 Legal / Info pages (`view: 'page'`, `ctx` = page key) ⭐ recently added
One reusable screen renders any of these docs (`legalPages`, keyed by `ctx`):
`about`, `terms`, `privacy`, `cookies`, `refund`, `disclaimer`, `contact`.
- Sticky header: Back + logo (→Home).
- Body grid `pageGridCols` = **`224px minmax(0,1fr)` at ≥900px**, else `1fr`:
  - **Left sidebar** (`legalNav`): sticky list of all 7 pages with lucide icons; the
    active one is an accent pill, others are hover rows → navigate between docs.
  - **Article** (max-width 760px): a "Legal & info" badge, H1 title (Barlow Condensed,
    uppercase), "Last updated: 12 July 2026", intro paragraph, then sections. Each section
    = H2 + paragraph(s) + optional bullet `<ul>`. The **Contact** page additionally shows
    a 3-card grid (`contactCardCols` = `repeat(3,minmax(0,1fr))` ≥720px else `1fr`) —
    Email / Call / Registered office — plus a "Raise a support ticket" button and grievance
    officer details.
- Slim footer: © line + Terms / Privacy / Cookies + "Back to home".
- **All the drafted legal copy is placeholder content** written for a sports-streaming
  service in India (subscription + Razorpay). The client will review and customize it. The
  full text lives in the `legalPagesRaw` object in the prototype JS — lift it verbatim into
  your content layer.

## 4. Overlays & modals
- **Global search** (`searchOpen`) — top-anchored panel, query `searchQ`, results list;
  close on backdrop.
- **Sport picker** (`sportPickerOpen`) — "Browse all sports" panel, search `sportQ`,
  `sportPickerList`, empty state.
- **Notifications dropdown** (`notifOpen`) — Today / Earlier groups, unread badges, "Mark
  all read", "Notification settings".
- **Support ticket modal** (`supportOpen`) — category chips (`ticketCats`: Playback /
  Billing / Account / Content / Other), name/email/subject/message fields, validation
  (`ticketValid`: name + email contains "@" + subject + message > 4 chars), submit →
  generates ticket id `AE-XXXXXX` and shows a success state.
- **Confirm clear history** (`confirmClear`) — destructive confirm dialog.
- **Favourite-sport combo** (`favSportOpen`) — a custom combobox on profile/onboarding
  with search + "Other" free-text; closes on outside click (document mousedown listener).
- **Toast** (`toast`) — fixed bottom-center pill, dark bg, green check icon, auto-hides
  after ~2.2s.

## 5. Navigation & state model
- The app is a **single component** holding all state. The current screen is
  `state.view`; secondary state selects sub-content (`ctx`, `subStep`, `profileSec`,
  `settingsPage`, `collKind`, `matchTab`, `leagueTab`, `histFilter`, `reelIndex`, …).
- **`openView(view, ctx)`** pushes the current screen (and its sub-state) onto a **`nav`
  history stack**, then switches. **`goBack()`** pops the stack and restores. Both reset
  scroll to top. This is a manual back-stack — when you rebuild, replace it with the
  framework **router** (browser history gives you back/forward for free). See §9.3 for the
  route map.
- **Auth:** `signedIn` (default `false`). OTP success → `signedIn:true`, `nav:[]`, Home.
  `signOut` returns to signed-out Home. Header + notification bell are auth-gated.
- **Persistence:** the prototype keeps state in memory only (resets on reload). For the
  rebuild, persist trivial UI prefs (settings, savedMap/watchlist, signedIn) to
  localStorage or leave to the future backend — your call, but **do not** invent a backend
  now.

## 6. Footer — every link routes somewhere (do not leave dead `#` links)
The footer has four columns + a bottom bar. Wire each link to the matching screen:
- **Watch:** Live & upcoming → Collection(live); Leagues → League; Schedule → Schedule;
  Highlights & reels → Collection(highlights).
- **Account:** Plans & passes → Plans; My profile → Profile; Watchlist →
  Profile/watchlist; Watch history → Collection(history).
- **Support:** Help & support → support modal; Contact us → Contact page; About us →
  About page; Terms of use → Terms page; Privacy policy → Privacy page.
- **Bottom bar:** © line; Terms → Terms; Privacy → Privacy; Cookies → Cookies; Disclaimer
  → Disclaimer; Refund & Cancellation → Refund page; region "🇮🇳 India · English";
  "Secure payments by Razorpay" (`shield-check`).
- Brand column: about blurb + social icon buttons (`send` etc.) — these are **external
  social placeholders**, leave as `#`/outbound.
- App-download band store badges (see §3.1) link to the future app store listings
  (placeholder `#` for now).

## 7. Design tokens (exact values — from the prototype `:root`)

**Brand / accent**
- Orange (primary accent) `--accent` / `--ae-orange` = `#FF6B1A`
- Orange 600 `#E85A0C`, Orange 300 `#FF9456`
- Live/red `--live` / `--ae-red` = `#E63946`
- Stat/cyan `--stat` / `--ae-cyan` = `#00A8CC`
- Success/green `--success` / `--ae-green` = `#16A34A`
- Premium/gold `--premium` / `--ae-gold` = `#D88A0F`

**Surfaces / neutrals (light theme)**
- App bg `--bg-app` `#F7F8FA` · Card `--card` `#FFFFFF` · Hover `--hover` `#F1F2F4` ·
  Sunken `--sunken` `#ECEEF1`
- Borders: `--border-subtle` `#ECEEF1`, `--border` `#E2E3E7`, `--border-strong` `#CBCDD3`
- Text: `--text-primary` `#16161D`, `--text-secondary` `#52525B`, `--text-tertiary`
  `#8A8A94`
- Media bg (players/reels) `--media-bg` `#0A0A0F` (reels screen uses pure `#000`)
- `--accent-soft` = `rgba(255,107,26,0.10)`
- Focus ring `--focus-ring` = `0 0 0 3px rgba(255,107,26,0.30)`

**Gradients**
- `--grad-brand` = `linear-gradient(135deg,#FF9456 0%,#FF6B1A 48%,#E85A0C 100%)`
- `--grad-live` = `linear-gradient(135deg,#FF5A66 0%,#E63946 100%)`
- `--grad-premium` = `linear-gradient(135deg,#FFCD6B 0%,#F5A524 100%)`

**Typography**
- Body/UI `--font-system` = `-apple-system, system-ui, "Segoe UI", Roboto,
  "Helvetica Neue", Arial, sans-serif`
- Display `--font-display` = `"Barlow Condensed", "Oswald", "Arial Narrow", sans-serif`
  (Google Font **Barlow Condensed** weights 600/700/800; used for titles/H1/H2, usually
  **uppercase** with slight letter-spacing).
- `.ae-tnum` utility = `font-variant-numeric: tabular-nums lining-nums` (use on all
  scores, prices, dates, counters).
- Icons: **lucide** (`https://unpkg.com/lucide@latest`). Use the lucide library / an icon
  component in the rebuild — icon names are referenced throughout (`house`, `bell`,
  `clapperboard`, `trophy`, `crown`, `bookmark`, `share-2`, `eye`, `play`, `chevron-*`,
  `shield-check`, `cookie`, `triangle-alert`, `rotate-ccw`, `mail`, `phone`, `map-pin`,
  `life-buoy`, `info`, `file-text`, `languages`, `mic`, `globe`, …).

**Radii** (observed): pills/chips `999px`; small tiles `9–12px`; cards `14–18px`; hero/big
media `20–22px`; round buttons `50%`.

**Shadows** (observed): buttons `0 4px 12px rgba(255,107,26,.28)`; media/reels
`0 30px 70px rgba(0,0,0,.5)`; toast `0 12px 28px rgba(0,0,0,.28)`; overlays deeper.

**Keyframe animations** (recreate): `ae-pulse` (live dot), `ae-blink`, `ae-fade-up`
(screen entrance, `.3s ease`), `ae-ring`, `ae-glow`, `ae-rise`.

**Layout:** content max-width **1200px** (legal pages 1120px), centered; page gutters
`clamp(16px,4vw,40px)`.

## 8. Data / mock content layer (put all of this in one swappable place)
All content is hardcoded in the prototype's logic class. Extract each array/object into a
**mock data module / service** (e.g. `mock-data.ts`) so the future backend can replace it.
Key datasets and their shapes are in the prototype `renderVals()`:
- `homeHeroSlides`, `continueWatching`, `railNew`, `top10`, `liveMatches`, `reelsFeed`
  (→ `reelSlides`), `highlights`, `railCricket`, `railRacing`, `railMostViewed`,
  `railNews`, `languages`, `tournaments`, `homeSports`, `allSports`, `popularEvents`,
  `testimonials`.
- `plans` (free/pro/annual) → `plansUi`; `passes`; `faqs`.
- `scheduleGroups`, `leagueFixtures`, `leagueResults`, `leagueSportChips`.
- Collections: `historyToday/Yesterday/Earlier`, `collUpcoming`, `collLiveFiltered`,
  `histChips`, `liveChips`, `hlChips`.
- Settings option lists: `vidQualityOpts`, `appLangOpts` (English+Hindi only), `commLangOpts`,
  `tzOpts` (IST only), `deviceRows`.
- Comments: `storyComments`, `vidComments`. Notifications: `notifPrefs`, notifications list.
- `savedMap` (seeded watchlist). `legalPagesRaw` (all legal/info copy — verbatim).
- Money formatting helper `fmt`; GST is **18%** in checkout.
- User identity is dummy: name "Aarav Mehta" / "Aarav", avatar initials "AM"/"AE",
  email `aarav@gmail.com`.

## 9. Recommended NestJS project shape

This milestone is frontend-only. Use a **monorepo** with a **NestJS app for the
frontend** now, and leave room for the **separate Node.js + MongoDB backend** (and admin
panel) to be added in the next phase. The frontend must never talk to MongoDB directly —
it calls the mock data layer today and the backend's REST API later.

### 9.1 Recommended (React frontend served by NestJS)
```
adiyogi-emperia/
├─ apps/
│  ├─ web/                     # FRONTEND (build this milestone)
│  │  ├─ src/
│  │  │  ├─ main.tsx
│  │  │  ├─ App.tsx            # router + layout
│  │  │  ├─ theme/tokens.css   # the :root tokens from §7 (verbatim)
│  │  │  ├─ theme/animations.css
│  │  │  ├─ data/mock-data.ts  # §8 datasets (swappable later)
│  │  │  ├─ data/legal.ts      # legalPagesRaw copy (verbatim)
│  │  │  ├─ components/        # Header, Footer, MobileNav, Rail, Card,
│  │  │  │                     #   ChipRow, Modal, Toast, PlayerShell, …
│  │  │  └─ pages/             # one per screen in §3
│  │  │      ├─ Home.tsx  Match.tsx  Video.tsx  Reels.tsx  Story.tsx
│  │  │      ├─ League.tsx  Schedule.tsx  Collection.tsx  Plans.tsx
│  │  │      ├─ Subscription.tsx  Profile.tsx  (Watchlist/Notifications/
│  │  │      │                     Settings/Help sub-views)
│  │  │      ├─ auth/ Signup.tsx  Login.tsx  Otp.tsx
│  │  │      └─ legal/ LegalPage.tsx   # one component, keyed by :slug
│  │  └─ vite.config.ts
│  └─ web-server/              # NestJS app (frontend host)
│     ├─ src/
│     │  ├─ main.ts
│     │  ├─ app.module.ts      # ServeStaticModule → serves apps/web build
│     │  └─ (SPA fallback route)
│     └─ nest-cli.json
│
│  (NEXT PHASE — separate service, NOT this milestone)
│  └─ backend/                 # Node.js + MongoDB API (Mongoose models,
│                              #   REST controllers, admin panel) — added later
├─ package.json                # workspaces
└─ README.md
```
- Use **`@nestjs/serve-static`** in `app.module.ts` to serve the built `apps/web/dist`
  and to fall back to `index.html` for client-side routes (SPA fallback).
- Frontend styling: **plain CSS with the token variables** (or CSS Modules / Tailwind
  configured to those exact hex values). Do **not** invent new colors.
- State: React context or a light store for `signedIn`, watchlist (`savedMap`),
  settings, toasts. Everything else is derived from the mock data module.

### 9.2 Alternative (pure NestJS SSR)
NestJS + a view engine (Handlebars/EJS) with partials per screen and a shared layout;
static assets under `/public`. Same tokens, same screens, same mock data (as a provider).
Heavier to make the SPA-like interactions (reels swipe, tabs, modals) feel right — you'll
still need client JS for those, so §9.1 is preferred.

### 9.3 Route map (introduce real URLs)
| Prototype view | URL |
|---|---|
| home | `/` |
| match (id) | `/match/:id` |
| video (id) | `/watch/:id` |
| reels (index) | `/reels` (and `/reels/:id`) |
| story (id) | `/news/:id` |
| leagues | `/leagues` (and `/leagues/:id`) |
| schedule | `/schedule` |
| collection history/live/highlights | `/history`, `/live`, `/highlights` |
| plans | `/plans` |
| sub (manage/choose/checkout/success) | `/subscribe`, `/subscribe/checkout`, … |
| profile (+sec) | `/profile`, `/profile/watchlist`, `/profile/settings`, … |
| signup / login / otp | `/signup`, `/login`, `/verify` |
| page (legal) | `/about`, `/terms`, `/privacy`, `/cookies`, `/refund`, `/disclaimer`, `/contact` |

Keep the header/footer/bottom-nav links pointing at these routes so nothing is a dead
link.

### 9.4 Do / Don't
- ✅ Recreate visuals **pixel-perfectly** from the tokens and the prototype.
- ✅ Keep all data in the mock layer; make components take props/data, not hardcode.
- ✅ Componentize repeated UI (rails, cards, chips, modals, player shell, legal page).
- ✅ Ship all included assets as-is (placeholders).
- ❌ No backend, DB, auth server, or admin panel this milestone.
- ❌ Don't port the unreachable legacy "landing" marketing block.
- ❌ Don't add features/screens not in the prototype.

## 10. Assets (all included — nothing excluded)
Everything under `assets/` in this bundle. Copy the whole folder into the frontend's
public/static assets. Replace later when branding is finalized.

**Logos** (`assets/logo/`): `logo-full-dark.png` (on light bg — header/footer),
`logo-full-light.png` (on dark bg — auth screens), `logo-mark.png`, `logo-on-orange.png`.

**Store badges** (`assets/img/`): `badge-app-store.png`, `badge-google-play.png`.

**Hero images** (`assets/hero/`): `hero-f1-uk.webp`, `hero-maharaja.webp`,
`hero-shpageeza-blue.webp`, `hero-shpageeza-orange.webp`.

**Content / poster / thumbnail images** (`assets/img/`): `all-sports.webp`,
`cricket-field.webp`, `cricket-poster.webp`, `dtm-poster.webp`,
`f1-academy-austin.webp`, `f1-academy-zandvoort.webp`, `f1-azerbaijan.webp`,
`f1-lewis.webp`, `f1-track.webp`, `future-star.webp`, `golf.webp`,
`highlight-1.jpg`…`highlight-4.jpg`, `lions-match.webp`, `maharaja-wide.webp`,
`match-hero.jpg`, `motogp-valencia.webp`, `mpl-poster.webp`, `pass-promo.webp`,
`player-stage.jpg`, `trophy.webp`, `wi-banner.webp`, `wi-celebration.webp`,
`wisl-poster.webp`.

All are **dummy/placeholder** content sourced for the prototype. **Fonts:** Barlow
Condensed via Google Fonts; **icons:** lucide (CDN in prototype — install as a package in
the rebuild). No proprietary/brand assets beyond the placeholder Adiyogi Emperia logo.

## 11. Files in this bundle
- `prototype/Adiyogi Emperia - Web.dc.html` — the full working prototype (open in a
  browser to see every screen and interaction; it is the source of truth for visuals).
- `prototype/support.js` — runtime helper the prototype's component format needs to run
  locally. **Reference only** — not part of your rebuild.
- `assets/**` — every image/logo/badge used (see §10).
- `README.md` — this document.

> The prototype uses an internal HTML component format (`<x-dc>` + a `Component` class in a
> `data-dc-script` tag). You don't need to learn it — **read it as a spec**: the template
> markup shows structure/styles, and the `Component` class's `renderVals()` + `state` show
> data and behavior. Translate both into idiomatic NestJS-served frontend code.
