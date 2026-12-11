# a-quoi-on-joue (What we play?)

Front-end site listing online games (solo or multiplayer) to help quickly find something to play based on the number of players. Deployed on GitHub Pages: https://whatweplay.mintymoon.app/

## Keeping this file up to date

This file must stay accurate. Whenever a change makes any statement here
incorrect or incomplete, update the relevant section in the same change —
treat an outdated `CLAUDE.md` as a bug in that change, not separate cleanup.

## Stack & structure

- React 19 + TypeScript + Vite, Sass (`sass-embedded`) for styling
- `react-icons` (the `fa6` set, plus a few `tb` icons: the language switcher, the dice, the Enter arrow, the ↗ arrow) for every icon. The only drawn SVGs are illustrations, not icons: the TV (and its small copy on the « Coup de cœur » card), the pawns, the cord, the bubble's tail and the 3D glasses (whose lenses carry the 2D/3D state)
- **Package manager: pnpm** (not npm/yarn — the lockfile is `pnpm-lock.yaml`)

Structure:

- `src/games.json` — the game data (no translatable text): `id`, `name`, `added` (the day it joined the catalogue, `YYYY-MM-DD`; a missing or malformed one fails the build; the games already there when the git history starts all carry its first day, 2026-09-07, and are never « New »), `minPlayers`/`maxPlayers` (`-1` = no max), `link` (plus optional `localizedLinks` — `{ "fr": …, "es": … }` — for sites that serve a translation at its own URL; cards and JSON-LD use it for the page's language and fall back to `link`), optional `favicon` (a file of `public/favicons/`, for the few sites Google's favicon service has no icon for; otherwise the card asks Google for `link`'s host), `genre` (one of `GENRES` in `src/games.ts`; an unknown one fails the build), tag booleans (`solo`, `soloWithStrangers`, `multiplayer`, `screenShare`), filter booleans (`mobileFriendly`, `accountNeeded`), optional `featured` (makes it the « Coup de cœur » instead of the week's pick, one game at most; see below). Hand-editable without touching code. `solo` and `multiplayer` are no longer shown or filtered on. To add a game, follow [docs/adding-a-game.md](docs/adding-a-game.md).
- `src/games.ts` — typed access to that data (the `Game` type, `GENRES`, the player-count filter, `gameLink`, `gameFavicon`, and `validateGame`, which fails the build on a malformed entry). Both the app and the prerender go through it, so they can never disagree on what belongs on a page.
- `src/catalogue.ts` — what the list shows: player count, search, genre and the options (with strangers, screen share — which widens to the whole catalogue —, mobile, no account, and « New », offered only while the list has new games), with the « Coup de cœur » first unless « New » is on. `src/fresh.ts` + `src/useLastVisit.ts` — which games are « New » (see New games below). `src/featured.ts` — the week's « Coup de cœur » (see below). `src/tv.ts` — the TV's screen (one pair of eyes per player, moods, reels) in TV units, and the 3D pawns. `src/ui.ts` — small helpers the components share. `src/useDeck.ts` + `src/pickLines.ts` — the draw's deck and what the TV says with it (see The draw).
- `src/i18n/` — internationalization (see below). `src/theme/` — light/dark mode (see Theming below). `src/relief/` — the 2D/3D TV (see below). `src/install/` — when to invite the visitor to install the app (see Installable app below).
- `src/components/` — `Studio` (the banner: the bubble with the H1, the TV, the cord, the sticker and the keypad, whose keys are real links to each player-count page and whose Enter key draws a game), `Tv` + `TvScreen` (the mascot, flat and 3D), `PickDrawer` (the draw on wide screens), `PickScreen` (the draw on phones), `Floppy`, `Games` (search, genres, options, cards), `Game` (card, and the « Coup de cœur »'s small TV and note), `GlassesSwitch`, `LanguageSwitcher`, `ThemeSwitcher`, `HowItWorks` (header modal, portalled to `<body>` so its backdrop also covers the floating « Pick for us » button), `InstallPrompt` (the invitation to install the app), `SiteFooter` (under the list: a sentence on what the site is and a link, in words, to every player-count page of the language).
- `src/App.tsx` — wires everything together: the route state (`useRouteState`: player count, landing or not, kept in step with the URL, Back and the document's head), the catalogue state, the TV's moods (`useTvMood`, with the pure `screenMood` and `pawnMoodFor`) and the draw (`usePick`).
- Imports always name the file that defines a thing (`./components/studio`, `./i18n/useTranslation`): there are no barrel `index.ts` files, so following an import lands on the code. `src/i18n/locales/index.ts` is the exception that proves it: it builds the `translations` map, it doesn't re-export.
- `src/routes.ts` — the URL scheme (see URLs below). `src/pageMeta.ts` — per-page title/description. `src/structuredData.ts` — per-page JSON-LD.
- `src/entry-server.tsx` + `scripts/prerender.js` — build-time render into `dist/<path>/index.html`, `sitemap.xml`, `llms.txt`, and `sw.js` from the `scripts/service-worker.js` template (see Installable app below). `scripts/check-seo.js` — audits the built `dist/` (see Rendering below).
- `scripts/og-image.js` — draws the link previews, `public/what-we-play-preview-<lang>.jpg` (1200 × 630, one per language), from the built banner: its real bubble, sticker and 3D Mac with four pawns, rearranged by injected CSS. Nothing pressable is drawn (no keypad, no « Pick for us »). The title is « What we play? » in every language; the tape, the sticker and the alt are `preview` in the locale files. Not part of the build: rerun it by hand when the banner's look or that text changes, then bump `PREVIEW_VERSION` in `src/pageMeta.ts` so social sites drop their cached copy.
- `e2e/` — Playwright tests against the built `dist/` (`playwright.config.ts` at the repo root). `src/stylesheets/` — the rest of the Sass, roughly one file per feature.

## Working on this project

```bash
pnpm install      # install dependencies
pnpm run dev      # dev server (http://localhost:5173)
pnpm run build    # typecheck, client + SSR build, prerender, then check-seo (see Rendering)
pnpm run check    # re-run just the check-seo audit against an existing dist/
pnpm run lint     # ESLint, config in eslint.config.js
pnpm run preview  # serve the built dist/ (also what e2e tests run against)
pnpm run og-image # redraw the link previews from the built dist/ (needs Chromium + Google Fonts)
pnpm run splash-screens # redraw the iOS launch screens and their tags in index.html (needs Chromium)
pnpm run test:e2e # Playwright — run `pnpm run build` first, it does not build for you
```

## Rendering

The site is prerendered at build time and hydrated in the browser, because
GitHub Pages serves files only and crawlers that don't run JavaScript —
every generative engine among them — would otherwise get an empty
`<div id="root">`. `scripts/check-seo.js` re-reads the built `dist/` after
prerendering and fails the build on a broken canonical, non-reciprocal
`hreflang`, duplicate title, unparseable JSON-LD, an `og:image` that is not
a file of `dist/`, a page with no games, or a page that doesn't link to
every other page of its language (the keypad, the footer and the logo do) —
deliberately by inspecting the output files rather than importing the code
that wrote them. See [docs/seo-geo-audit.md](docs/seo-geo-audit.md).

Both drawings of the TV (and of the floppy) are always in the markup, so the
prerender never has to know the visitor's 2D/3D choice; CSS shows one of them.

Two constraints follow, and breaking either is silent:

- **Nothing browser-only during render.** `navigator`, `window` and
  `localStorage` don't exist at build time — do that detection in an effect,
  the way `LanguageProvider`, `ThemeProvider` and `ReliefProvider` do. The
  same goes for randomness: a game is only ever drawn in a click handler.
- **The first client render must reproduce the page's URL.** `main.tsx`
  parses the path and passes the route down; anything that starts the
  browser from a different state than the build used breaks hydration.

## Testing

Playwright e2e tests (`e2e/`, run with `pnpm run test:e2e`) exercise the
built `dist/` through `vite preview`, not the dev server: hydration, lazy
favicons and per-page SEO tags only exist in that output. The suite runs
twice, in Chromium and in WebKit (Safari's engine); CI installs both, and
`--project=chromium` skips WebKit where it isn't installed. The exhaustive
SEO audit across all 33 pages is still `scripts/check-seo.js`, which gates
the build — the e2e suite only smoke-tests a few representative pages, plus
the keypad, the footer's links, the options and genres, the « New » tags, option and TV announcement (a returning visitor is faked through `localStorage`), the « Coup de cœur » (its note tests skip while no game has one, and the no-note test skips once one does), the « Coup de cœur »'s and the empty state's 3D drawings, the manifest, icon and launch-screen sizes, the app opening offline (Chromium only), the draw (drawer and phone screen, no repeats), the
3D glasses, the install invitation (who sees it and when, through a faked
`beforeinstallprompt` and an iPhone user agent, on Playwright's clock), and four layout guards: the TV's call stays inside its screen at
every player count, the H1 holds on two lines above the keypad in every
language (`Studio` shrinks it when Honk renders a line too wide), and on
phones (360 and 412 px) the 3D pawns and « +N » sign stay clear of the
keypad's tape, its keys and the bubble, and every line the TV can say with a
draw fits its bubble. Service workers are blocked in every test but
`e2e/pwa.spec.ts` (`serviceWorkers` in `playwright.config.ts`), so a cached
file never hides what a test routes. The favicon tests (every card's icon loads; no game falls back to Google's grey globe, which comes with a 404) need `www.google.com` and the `t0`–`t3.gstatic.com` hosts it redirects to: it fails behind a proxy
that blocks it, not because of the code.
Tests import shared logic from `src/` (`gamesForPlayerCount`, locale files,
`pageMeta`) instead of hardcoding expected counts or strings, so a test only
breaks when behavior actually changes.

## URLs

One page per language × player count — 33 in all, listed by `allRoutes()` in
`src/routes.ts`: landing at `/`, `/fr/`, `/es/`; player-count pages at e.g.
`/games-for-4-players/`, `/fr/jeux-a-4-joueurs/`. English is unprefixed and
is the `x-default`. Canonical and reciprocal `hreflang` on every page are
generated from `routes.ts`, so adding a language or a player count updates
every page and the sitemap at once. `vite.config.ts` sets `base: "/"` for
this reason — a relative base would resolve `./assets/…` against `/fr/` and
404. In the browser, a prefixed URL wins outright; only unprefixed pages
fall back to the visitor's preference. A small inline script in their head
(`renderLanguageRedirect` in `src/entry-server.tsx`, the same lookup as
`detectLanguage`) does it with `location.replace` to the page's own
`hreflang` link, before anything paints: swapping the language after
hydration left Chrome reading an English page and offering to translate
« from English » what it showed in French (the installed app opens at `/`).
`useRouteState` keeps the old swap, with `replaceState`, as a fallback (dev server,
blocked storage). The 10+ stepper also uses `replaceState` so Back doesn't
fill up with one entry per change; a key of the keypad pushes a history entry. The phone's pick screen has no URL: it is an
overlay, not a page.

## Structured data

Every page carries JSON-LD from `src/structuredData.ts`, written into the
static HTML. `maxPlayers: -1` is expressed by *omitting* `maxValue`, never
by inventing a number. `dateModified` comes from the last commit touching
`src/games.json` or `src/i18n/locales`, not the build clock — this is why
the deploy workflow checks out with `fetch-depth: 0`. The same date is every
URL's `<lastmod>` in `sitemap.xml`; without git history both are omitted.

The landings carry a `WebSite` block that names the site for Google's
results: one `name` in every language, « What we play? » (`SITE_NAME`, as
`og:site_name` and the manifest), `url` the root, the localized names in
`alternateName`. Without it Google showed the bare domain as the site's name
and appended the parent domain's (« - mintymoon ») to titles.

Titles of player-count pages put the query first and the site's name last,
separated by a plain hyphen (« 21 jeux en ligne à jouer à 4 entre amis - À
quoi on joue ? »). No em-dash in titles, descriptions or alts: it reads as
machine-written in a results page. Their
description ends with the names of the three games made most for that count
(narrowest player range, `src/pageMeta.ts`), so no two read alike. Their
`BreadcrumbList` names them as the footer's links do (`footer.countLink`, « Jeux à
4 joueurs »). Each `VideoGame` carries its localized `genre` and a `playMode`
of both `SinglePlayer` and `MultiPlayer` when it starts at one player and
goes higher.

`llms.txt` groups the catalogue by genre, each game with its range and the
cards' flags (with strangers, screen share, account needed, not on mobile),
then lists the pages of each language.

Claims in the copy and markup (`isAccessibleForFree`, "nothing to install")
mirror what the README says about the catalogue. If that stops being true
of every game, `meta.countDescription` and `footer.about` (every locale), the
intro line in `buildLlmsTxt` (`src/entry-server.tsx`), and
`isAccessibleForFree` all have to change together.

## Performance

Easy to undo by accident — see `docs/seo-geo-audit.md` for the
measurements:

- The Google Fonts request is one family: Archivo, a variable font asked
  for over its `wdth` 62..125 and `wght` 400..900 axes (one file per subset,
  whatever the range). No italic, no second family: each one costs real,
  measured kilobytes.
- Honk is self-hosted (`src/assets/fonts/`, `@font-face` in `App.scss`)
  because its colours are COLRv1, which Safari can't draw: Google's file
  showed a plain black stencil there. Two builds of the same Latin subset,
  picked with `tech()`: Google's COLRv1 file (30 kB) for Chrome and Firefox,
  an OpenType-SVG build (85 kB, nanoemoji's `maximum_color`, COLR/CPAL
  stripped) for Safari. Each browser downloads only one. A glyph outside
  that subset falls back to `system-ui`; to add characters, re-subset
  Honk from Google Fonts and rebuild both files the same way.
- The banner has no photo any more (the TV and the gradient are CSS and
  inline SVG), so there is nothing to preload: `scripts/prerender.js` no
  longer touches the template beyond the head and the root.

## Analytics

Umami, loaded by a `defer` script tag in `index.html`'s `<head>` (so every
prerendered page carries it) from `umami-y1mc.vercel.app`. The service worker
leaves that host alone: the script and its events always go to the network.
`data-domains` limits counting to the live site, so `localhost` (dev,
`preview`, e2e) is never tracked.

Clicks are tracked declaratively, with Umami's `data-umami-event` (plus
`data-umami-event-<prop>`) attributes on the elements themselves, no JS
call: they render the same on the server and in the browser, so they cost
nothing at hydration. Never on a same-tab link the app routes itself (the
keypad's keys): Umami's click listener runs first, in the capture phase, and
follows such a link's `href` itself once the event is sent, so every click
reloaded the page. Those are tracked from their click handler with `track`
(`src/analytics.ts`); an e2e test stubs Umami's click rule to catch a
regression. Events: `Play game` (`game`, `from`: list or pick),
`Pick` and `Reroll` (`players`), `Player count` (`players`), `Genre` and
`Option` (`to`: on or off), `See new games` (`players`), `Read note` (`game`; every click of the « Coup de cœur »'s TV), `Reset filters`, `Language`, `Theme`, `3D glasses`
(`to`), `How it works`, `Portfolio`, `Install prompt` (`step`: shown, accept, later, accepted, declined; `platform`: native or ios) and `App installed`. The install ones that no click carries (shown, the browser dialog's answer, the install itself) go through `track` (`src/analytics.ts`, guarded since the script may not be there) from `src/install/useInstallPrompt.ts`, and `Player count` from the keypad's and the footer's click handlers in `App.tsx` (the footer's with `from: footer`). Keep event names in English and stable:
renaming one splits its history in Umami.

## Internationalization

English, French, Spanish (`src/i18n/locales/`). `en.ts` is the reference
locale: **the build fails** if another locale is missing a key. Game
descriptions and search keywords (`gameDescriptions`, `gameKeywords`) live in
the locale files, keyed by the game's `id`, and fall back to English when a
translation is missing; so does the « Coup de cœur »'s note (`featuredNotes`,
optional). Keywords are never displayed: the search
(`src/catalogue.ts`, fed by `App.tsx`) matches name, description, keywords,
genre and tag labels, ignoring case and accents — adding a game means giving it keywords in every locale. To add a language, see the
"Adding a language" section of the [README](README.md).

## New games

One label, « New » (a yellow tag first in the card's tag row), for two
reasons the visitor doesn't need told apart (`src/fresh.ts`):

- the last `LATEST_COUNT` (5) games added to the whole catalogue, for
  everyone. Counted over the catalogue, never per player count, so a page
  where few new games fit never reaches back to launch-day games. Pure data,
  so the prerender draws these tags;
- for a returning visitor, every game added since their previous visit.
  `useLastVisit` reads it once per browser session (`sessionStorage`), from
  `localStorage` (`what-we-play:visits`); coming back within `VISIT_GAP_MS`
  (3 h) continues the same visit. Effect only, so these tags join after
  hydration.

The « New » option, with its count, shows only while the list has new games
(or while it is on), and lists them newest first. The TV announces new games
in its bubble (on phones, a yellow strip under the banner, since the bubble
is hidden there) only when something *arrived since the last visit* fits the
player count — otherwise a regular would hear about the same five games every
visit. Its count is what « See » then shows: it clears the search, the genre
and the other options, turns « New » on and scrolls to the results.

## Coup de cœur

One game for the whole site, the same on every page and for every visitor,
leads the list only where it matches the current filters (player count,
search, genre, options),
unless « New » is on, with a pink « Coup de cœur du moment » tag, a pink
shadow, and a small TV with heart eyes beside its name. Pages it doesn't fit
have none. It changes every week (`src/featured.ts`): the weeks deal the
catalogue in a seeded shuffle, each pass giving every game one week, and a
pass never opens on the game that closed the last one. A game
with `"featured": true` in `games.json` (one at most, or the build fails)
overrides the deal. The draw is seeded, never random at render: it uses the
build's day (`__BUILD_DAY__`, defined in `vite.config.ts`, today in UTC unless
`BUILD_DAY` pins it), so the prerender and the browser agree, and the deploy
workflow rebuilds `main` every Monday (`schedule`) so the pick moves on with
no commit. GitHub pauses scheduled workflows after 60 days without activity
on the repository; the button « Run workflow » (`workflow_dispatch`) restarts
a deploy by hand. The e2e tests work out the week's game from `BUILD_DAY` or
today's date, so run them the week of the build (or with the same
`BUILD_DAY`). The TV can
say a note about the game (`featuredNotes` in the locale files), signed by
the TV: « Le mot de la télé » until the TV has a name. With a note, the TV is
a button: on a mouse it speaks while hovered, and a click or a tap keeps the
bubble open until the next click, Escape, or a click elsewhere. A button
can't sit inside a link, so that card is a `div` whose title link stretches
over the whole card (`.game__link::after`), and the TV and its bubble sit
above it. Without a note, the card stays one link like the others and the TV
is only a drawing in it, so a click on it opens the game. `check-seo` counts
cards by their `game` class, whichever element carries it.

## Theming

Light/dark via `src/theme/` (`ThemeProvider`, `useTheme`) and
`ThemeSwitcher`. The mode lives as `data-theme="dark"` on `<html>` (light is
the attribute's absence); every themed color is a `--color-*` custom
property in `App.scss` (page, card, line, shadow, text, muted, soft, deck,
studio gradient). The TV, the keys and the floppies keep fixed inks
(`src/stylesheets/_variables.scss`): only their solid shadows turn pink at
night. The genre colours live there too, as `$genre-colors`. The install
invitation is fixed inks as well (`$blush`, pink shadow, cream at night), so it
never reads as one more game card. Persistence and first-visit detection mirror the
language switcher: `localStorage` (`what-we-play:theme`) once chosen,
`prefers-color-scheme` before that. `index.html` carries an inline script
that re-implements that same lookup before `<head>` finishes parsing, since
it runs before React and can't import `src/theme/config.ts` — without it,
dark mode would flash light before hydration. It also sets the dark
`theme-color` (Safari tints its toolbar with it), the same colour
`ThemeProvider` writes afterwards; `color-scheme` follows `data-theme` in
`App.scss`. If the storage key or default
logic in `src/theme/config.ts` changes, update that inline script by hand.

## 2D / 3D

The TV is flat by default; the 3D glasses in the top bar (`GlassesSwitch`)
turn it into a CSS 3D Mac with one pawn per player, and the floppy gains
thickness. The rest of the page gains volume too: every hard shadow becomes
a solid slab and the keys a side wall (`src/stylesheets/_relief.scss`: write
any new hard shadow, and each of its states, with its `hard-shadow` or
`key-depth` mixin, since the 3D rule outranks a plain `box-shadow`), the
« Coup de cœur »'s small TV becomes a little Mac that turns while its card is
hovered, and the empty state's crying screen is the front of a Mac with two
slumped pawns beside it (`games.scss`). All of it is CSS under
`data-relief="3d"`, so 2D is untouched. The cards don't tilt toward the
mouse: a tilt (perspective transform plus the stacked slab, set per pointer
move) shipped and was removed, as visitors saw thin lines flicker on the
cards. The choice lives in
`src/relief/` (`ReliefProvider`, `useRelief`) like the theme: `localStorage`
(`what-we-play:relief`), `data-relief="3d"` on `<html>`, and the same inline
script in `index.html` sets it before the first paint — keep its key in step
with `src/relief/config.ts`. A switch plays a short red/cyan anaglyph flicker,
then the pawns drop in (or hop off first); `mode` flips at the click, `view`
(what is drawn) at the middle of the flicker. With reduced motion it is
immediate. The pawns are never still: at rest each one rocks on its base and
blinks on its own rhythm, their eyes follow the TV's gaze, and they act out its
mood (`pm-*` on `.m3-set`, from the `mood` prop of `Tv`): a bounce on a smile,
a start on « wow », trampling with eyes up while the reels spin, a slump when
nothing matches. The rocking lives on `.m3-pfig`, the draw's hop on its `svg`,
so the two never cut each other short; reduced motion stills all of it. A
pawn's base must never go below the floor (no `rotate` on `.m3-pfig`, it leans
with `skewX`; the figure stands a hair above the floor): animated planes are
depth-sorted again every frame, and one crossing the floor's shadows flickers. On phones the banner's pawns use their own positions (the
`max-width: 639px` and `399px` blocks in `mac.scss`): the tape is pinned
left and the Mac right, so the crowd must fit the gap between them. Never put `filter`, `opacity`, `overflow` or `clip-path` on a
`preserve-3d` node of the Mac (see `src/stylesheets/mac.scss`): it flattens it. A pawn (or the « +N » sign) that has hopped off is `visibility: hidden` once its hop ends: faded but still in the scene, it hung in front of the screen and Firefox split the screen along its edges.

## The draw

« Pick for us » draws among the games the list currently shows. Alone (1 player) the
button reads « Pick for me » (`pick.button` takes the player count). Both
draws deal from one deck (`useDeck`, shared by `App.tsx`): no game comes up
twice until every game on the list has, and any change to the list (player
count, search, genre, options) starts a fresh deck. On wide
screens (`usePick`) the TV's eyes become slot machine reels, then a floppy
pops out of its slot into a drawer under the banner, the TV says a line in a
bubble above it, and a yellow sticker closes it (the floppy goes back in
first). Below 640 px the keypad's Enter key gives way to a floating button
that opens `PickScreen`, a full-screen overlay where the TV keeps changing
expressions between draws. On its first draw only, while the slot is still
empty, a waiting screen (`PickLoader`: three floppies shuffled like a deck)
holds the slot and fades as the ticket flies out over it. The floppy's flight is measured from the TV's slot
at run time, so it holds at every width.

What the TV says with each draw comes from `src/pickLines.ts`, chosen in the
draw (it is random) and stored as a key, not a text, so a language switch
translates it: `firstLine`, then on rerolls a line of the current tier of
`rerollLines` (tiers take over at `REROLL_TIERS`, from cheerful to fed up).
Lines are dealt like the games: none of a tier (or of `againLines`) comes
back before the others of it have, never the same twice in a row — a
`LineMemory` held by `App.tsx` for the whole visit, shared by both draws. The deck's edges win over the tier, and over `firstLine` too
(closing the draw doesn't reset the deck, so a reopened one can start on an
edge): `lastLine` with the last game not drawn yet, one of `againLines` when
it starts over — or `fewLine` instead, when the list has `FEW_GAMES` or fewer.
**Lines must be short**: the drawer's bubble holds a single line of about
25 characters (`white-space: nowrap`), the phone's three. An e2e test checks
every line of every locale; shorten a line rather than widen the bubble.

## Safari and iOS

- Hover effects sit inside `@media (hover: hover)`: on a touch screen a tap
  leaves `:hover` stuck, so a card or chip stayed lifted after the tap.
- `App.scss` turns off iOS's grey tap flash, landscape text inflation, and
  double-tap zoom on links and buttons (`touch-action: manipulation`), which a
  quick reroll or two keys in a row used to trigger.
- The home-screen icon is `public/apple-touch-icon.png` (180 × 180, opaque):
  iOS paints an icon's transparent parts black, and the logo is black.

## Installable app (PWA)

`public/manifest.webmanifest` (a single one for all languages, `start_url: "/"`,
which then follows the visitor's language) plus the `apple-*` and
`mobile-web-app-capable` tags in `index.html` make the site installable,
standalone, on Android, desktop and iOS. Icons: `icon-192.png`,
`icon-512.png`, `icon-maskable-512.png` (the logo inside Android's safe
circle) and `apple-touch-icon.png`, all the logo on opaque white, drawn from
`what-we-play.png`; redraw them together if the logo changes. The iOS status
bar stays `default`: `black-translucent` would put the page under it and
call for `viewport-fit=cover` and safe-area padding.

iOS launch screens (`public/splash/`, the logo on white, one per iPhone and
iPad screen size × orientation) and their `apple-touch-startup-image` tags
between the `splash` markers of `index.html` both come from
`scripts/splash-screens.js`: rerun it when the logo changes or Apple ships a
new screen size (add it to `DEVICES`). iOS only shows an image whose size
matches the screen exactly; without one it shows plain white. They are not
precached: iOS fetches the matching one itself.

`main.tsx` registers `/sw.js` in the build only. The worker
(`scripts/service-worker.js`, filled in and written to `dist/` by
`prerender.js`) precaches every file of `dist/assets/`, the icons and each
language's landing page, under a version hashed from them; a deploy installs
a new one that takes over at once and drops the old caches. Pages are network
first and kept once visited; offline, a page never visited redirects to its
language's landing, so the markup always matches the URL (see Rendering).
Assets are cache first, Google Fonts kept as fetched, the games' favicons from
Google not cached (those of `public/favicons/` are same-origin, so cache first). Offline means the catalogue opens, not that the games do.

The site invites likely regulars to install it (`src/install/`,
`InstallPrompt`): a small card in the bottom corner, above « Pick for us » on
phones, that never takes focus. It shows to a returning visitor (second browser
session, counted once per `sessionStorage` session) after `RETURN_DWELL_MS` of
browsing, or on a first visit when they come back to the tab after opening a
second game; never in the installed app (`display-mode: standalone`,
`navigator.standalone`), never over a dialog (`aria-modal`), once per visit.
« Plus tard » holds `COOLDOWN_MS` (30 days), and after `MAX_DISMISSALS` it is
never shown again. State lives in `localStorage` (`what-we-play:install`).
Chromium's `beforeinstallprompt` is caught in `main.tsx` before hydration and
held (`preventDefault`, which also keeps Android's mini-bar away) until the
card's « Installer » calls its `prompt()`. iOS Safari has no such event, so
there the card spells out Share → Add to Home Screen; other iOS browsers and
in-app views are left out (`isIosSafari`). Firefox and desktop Safari get
nothing: no event, and their menus vary too much to explain.

## Load animation

`src/stylesheets/intro.scss` staggers the TV's bubble, the keypad, the search
bar, genres, options and cards in on page load — CSS only, so it plays from the prerendered HTML's first
paint. It must not replay when cards mount later (filters, player count), so
`App.tsx` sets `data-intro="done"` on `<html>` after `INTRO_DURATION_MS` and
every intro rule is scoped to `:root:not([data-intro="done"])`. If the
sequence gets longer, raise that constant with it. The banner itself stays
static on purpose (largest paint, holds the layout); only its TV switches its
screen on.

## Git workflow & deployment

`main` deploys automatically to GitHub Pages on every push
([.github/workflows/deploy.yml](.github/workflows/deploy.yml)), and again
every Monday for the week's « Coup de cœur » — no preview environment. A
merged PR is not live until that run is green: check it. It can also be
started by hand from the Actions tab. After a successful deploy it pings IndexNow
(Bing, Yandex…; ChatGPT's web answers draw on Bing's index) with every URL
of the live sitemap; the key is public by design and is the file
`public/<key>.txt`, so keep the two in step. That step never fails the run.
Bump `configure-pages`,
`upload-pages-artifact` and `deploy-pages` together: mismatched majors upload
fine and then fail to deploy. The workflow builds and uploads in one job and
deploys in a second (`needs: build`), which retries once after 30 s: in the
same job, deploy-pages sometimes couldn't find the artifact uploaded a second
before, and the run failed until re-run by hand. Work is always done on a feature branch with a Pull
Request before merging. [.github/workflows/ci.yml](.github/workflows/ci.yml)
runs lint, the full build (prerender + `check-seo`) and the Playwright suite
on every PR, so a broken build or user-facing flow is caught before `main`.

## Reference docs

- [docs/seo-geo-audit.md](docs/seo-geo-audit.md) — the SEO/GEO audit behind
  the Rendering, URLs, Structured data and Performance choices above.
- [docs/adding-a-game.md](docs/adding-a-game.md) — adding a game: how to
  fill each field of `games.json`, and the description and keywords.
- [docs/portfolio-preview.md](docs/portfolio-preview.md) — running the site
  for the portfolio's video preview: start state, storyboard, selectors and
  what escapes a frozen clock. Update it when a selector, storage key or the
  draw's timings change.
- [README.md](README.md) — adding a language, planned features.
