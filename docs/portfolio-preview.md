# Portfolio video preview

How to film the 15-second preview of What we play? for the portfolio cards:
how to run the site locally, the start state, the storyboard chapter by
chapter, and what can break. The portfolio tool films and edits; this repo
only prepares the ground.

Everything below was rehearsed with Playwright the way the tool films: page
clock installed and paused, CSS animations at playback rate 0, both advanced by
1/60 s between captures (desktop 1440 × 1121, phone 376 × 822). The two
devices drew the same games on every run, and the last frame differs from the
first only by the pawns' idle rocking (0.1 % of the pixels), so the closing
cross-fade has almost nothing to hide.

## Storyboard at a glance

| Chapter | Time | What you see |
| --- | --- | --- |
| 0. Opening | 0.5 s | Dark mode, 3D: the Mac with four pawns, « What do we play with 4? », 21 games below. This is the cover. |
| 1. Main action | ~3.8 s | Keys 2, 6, 3 of the keypad: the title changes, pawns hop off or drop in, the TV smiles, the count changes. |
| 2. Satisfying moment | ~2.7 s | « Pick for us »: the Mac's eyes become slot-machine reels, a floppy flies out into a drawer, « Gartic Phone ». |
| 3. Phone | 0.8 + 2.7 + 0.8 s | The phone's own draw: a full-screen pick screen shuffles floppies, then lands « BombParty ». |
| 4. Another facet | ~1.9 s | Wide shot: typing « music » in the search turns the list into five purple music cards (Lyrix among them). |
| 5. Back to start | ~1 s | A click on the logo: back to 4 players, a pawn drops in, the search clears. |
| 6. Cross-fade | 0.6 s | To the first frame: the page is the same as the opening. |

## The script

```yaml
start:
  command: pnpm install && BUILD_DAY=2026-11-30 pnpm run build && pnpm run preview
  url: http://localhost:4173/
  ready: "about 10 s (install ~2 s with a warm pnpm store, build ~7 s, preview < 1 s); Node 22 or 24, pnpm 9+"
  external:
    - fonts.googleapis.com, fonts.gstatic.com   # Archivo, the UI font (Honk, the title font, is self-hosted)
    - www.google.com, t0-t3.gstatic.com         # the cards' favicons (/s2/favicons); without them, broken-image icons
    - umami-y1mc.vercel.app                     # analytics script: block it (see setup)
  setup:
    context:
      locale: en-US             # "/" redirects to /fr/ or /es/ if the browser prefers those languages
      colorScheme: dark
      serviceWorkers: block     # the build registers /sw.js, which caches pages and assets
    block: ["https://umami-y1mc.vercel.app/**"]   # analytics off (it only counts on the live domain anyway)
    localStorage:
      "what-we-play:theme": "dark"
      "what-we-play:relief": "3d"                 # the 3D Mac with one pawn per player
      "what-we-play:install": '{"installed":true}'  # never invite to install the app
    initScript: "seed Math.random (snippet below): desktop seed 1, phone seed 2"
    steps:
      - "start from an empty profile: no other key, so no « new games since your last visit » announcement"
      - "wait for document.fonts.ready, then advance the clock 2 s before the first frame (load animation, see pitfalls)"
desktop:
  - chapter: 0
    url: http://localhost:4173/
    shows: "dark 3D banner: speech bubble « What do we play with 4? », keypad with 4 lit, the Mac with 4 pawns, then search, genres and « 21 games »"
    frame: "the whole page (wide shot)"
  - chapter: 1
    action: "camera moves in first (0.4 s). Then click page.locator('.deck .pad-key', { hasText: /^2$/ }), wait 0.75 s; same with 6, then 3"
    shows: "each key: the title becomes « with 2? », « with 6? », « with 3? », pawns hop off or drop in one by one, the TV smiles, the count goes 21 → 22 → 20 → 20"
    frame: ".studio (about x 100-1340, y 97-597 in CSS px): the keypad on the left, the Mac and its pawns on the right"
    note: "the cursor moving over the banner makes the TV and the pawns look at it: let it travel across the banner"
  - chapter: 2
    action: "click page.locator('.ret-enter') (the big pink « Pick for us » key), then hold 2.3 s"
    shows: "0-0.9 s: the Mac's eyes spin like slot-machine reels and stop on the drawn game's genre colour. ~0.9 s: a floppy flies out of the Mac's slot into a drawer that opens under the banner: « Gartic Phone », its description, « Start playing », « Reroll ». The TV says « For the 3 of you, it'll be… » and the pawns hop. Everything is still by ~1.6 s"
    frame: ".studio + .drawer-wrap (about x 100-1350, y 97-880): pull back slightly, the drawer is under the banner"
  - between: "while the phone is on screen (desktop off camera)"
    action: "press Escape on the desktop page, then advance its clock 0.5 s"
    why: "the drawer has no closing animation: it vanishes and the page jumps up ~280 px. Off camera, the desktop comes back from the morph clean"
  - chapter: 4
    action: "wide shot. Click page.locator('.search input'), type 'music' (one letter every 80 ms), hold 1 s"
    shows: "the TV looks down at the search box and reads; the list becomes « 5 games for “music”, across the whole catalogue »: five cards with purple Music bands (Blindtest.gg, What the Tune, Lyrix…), the other genre chips grey out"
    frame: "the whole page"
  - chapter: 5
    action: "click page.locator('.brand') (the logo, top left)"
    shows: "back to « What do we play with 4? »: a fourth pawn drops in, the search clears, « 21 games » again, URL back to /"
    frame: "the whole page"
phone: "chapter 3, on its own page http://localhost:4173/games-for-3-players/ (same setup, isMobile + hasTouch, seed 2), already settled at the top before the morph. After the morph, tap page.locator('.fab') (the floating « Pick for us » button at the bottom). A full-screen pick screen opens: the TV with three pawns says « For the 3 of you, it'll be… », three floppies shuffle in a dashed slot (« Shuffling the floppies… »), at 0.9 s a floppy card flies out and lands by 1.4 s: « BombParty », Words, 2 to 16 players, « Start playing », « Reroll ». Hold until 2.7 s, then morph back. The phone has no hover, and the pick screen has no URL of its own (it is an overlay)."
pitfalls:
  - "Load animation: on load, the bubble, keypad, search, genres and cards rise in (CSS, ~1.1 s), then a 1.5 s timer sets data-intro=\"done\" on <html>. With the clock and animations frozen right after load, the cards stay invisible: advance 2 s before the first frame, or skip it (snippet below)."
  - "Math.random: the draw is random (src/useDeck.ts, src/pickLines.ts). Seed it so every take draws the same game. React calls it twice at startup, so the draw uses the third value. With the 42-game catalogue of December 2026, seed 1 draws Gartic Phone at 3 players and seed 2 BombParty. Adding a game changes the list and may change the result: any game looks fine, or try another seed."
  - "The week's « Coup de cœur » (the pink-tagged first card, sQuiz with BUILD_DAY=2026-11-30) is chosen from the build day: keep BUILD_DAY pinned so the cover's first card doesn't change from week to week."
  - "Language: an unprefixed URL follows the browser's language before paint (« / » goes to /fr/ in a French browser). For the French version, open /fr/ and /fr/jeux-a-3-joueurs/ and type 'musique' (Spanish: /es/, 'musica'). Every selector above is a class, so it works in all three languages."
  - "Favicons come from Google's favicon service (lazy-loaded, network, not the clock). Wait for the network to be idle before filming; if Google is unreachable, the cards show broken-image icons."
  - "Fonts: the title (Honk) shrinks to fit two lines once document.fonts.ready resolves. Wait for it before the first frame."
  - "Nothing else escapes the frozen clock: every timer is setTimeout, every animation CSS. No video, canvas, worker, WebSocket or server timer. The service worker is the only background piece: block it."
  - "No cookie banner and no guided tour. « How it works » is a modal that only opens on click. The install invitation needs a returning visitor or two games opened, and the install key above rules it out anyway (iPhone user agent included)."
  - "Don't click a game's « Play » or « Start playing »: they open the game's site in a new tab."
```

## Snippets

Seeded `Math.random` and no load animation, as one init script (run with
`context.addInitScript(fn, seed)` before the first navigation):

```js
(seed) => {
  // Same draw on every take (mulberry32).
  let a = seed >>> 0;
  Math.random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // Optional: skip the load animation. <html> doesn't exist yet when init
  // scripts run, so wait for it.
  new MutationObserver((_, observer) => {
    if (!document.documentElement) return;
    document.documentElement.dataset.intro = "done";
    observer.disconnect();
  }).observe(document, { childList: true });
};
```

The local storage, from the same script or before the first navigation:

```js
localStorage.setItem("what-we-play:theme", "dark");
localStorage.setItem("what-we-play:relief", "3d");
localStorage.setItem("what-we-play:install", JSON.stringify({ installed: true }));
```

## Keeping this up to date

The selectors, keys and timings come from `src/App.tsx`, `src/usePick.ts`,
`src/components/pickScreen.tsx`, `src/install/config.ts` and
`src/stylesheets/intro.scss`. If one of those changes (a class renamed, the
draw's timings, a storage key), update this file in the same change.
