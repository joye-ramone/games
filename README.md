# Games — Offline PWA Puzzle & Arcade Hub

A collection of **27 lightweight, offline-ready puzzle and arcade web games** built with zero external dependencies, hosted on GitHub Pages, and installable directly as standalone fullscreen apps on Android and Desktop via Chrome.

- **Live Games Hub:** https://joye-ramone.github.io/games/
- **Repository:** https://github.com/joye-ramone/games

### Highlights
- **100% Offline-Ready PWAs** — Every game has its own `manifest.json`, custom icons, and offline-first service worker (`sw.js`), so you can install any single game or the entire hub onto your phone's home screen.
- **Zero External Dependencies** — Pure vanilla HTML, CSS, Canvas, and Web Audio API (no CDNs, no tracking, no ads, instant loads).
- **Consistent Look & 6 Color Themes** — Midnight (default), Daylight, Nordic, Warm Paper, Emerald, and Rose Dusk across all 27 games, plus a persistent **Colorize** mode on monochrome-board games and forgiving **best-case nearby tap assist** on dense touch boards.
- **Browser Storage Saves, 3-Slot Checkpoints & Backup** — All level progress, stars, high scores, streaks, settings, and active mid-game boards auto-save locally in `localStorage`, plus **3 manual Save/Load slots** anytime inside Settings (included in Hub Export/Import JSON backup).
- **Endless Continues** — All 17 games with loss/game-over states include an unlimited **♾️ Continue** button on Game Over to keep playing without losing your run or score.
- **Quick Rules for Every Game** — Each game includes a short, theme-synced `rules.html` page linked from both the Hub cards and in-game Settings.

---

## Games Catalog (27 Games)

### Spatial & Path Puzzles (8)
| Game | Play | Rules | Details |
| :--- | :---: | :---: | :--- |
| **Arrow Maze** | [Play](https://joye-ramone.github.io/games/arrow-maze/) | [Rules](https://joye-ramone.github.io/games/arrow-maze/rules.html) | Tap unblocked bending arrows to slither off the board (`8×8` up to `25×27` ~90 arrows), ruler sight lines, zoom/pan, 3 hearts, hints, **Colorize Arrows** |
| **Water Sort** | [Play](https://joye-ramone.github.io/games/water-sort/) | [Rules](https://joye-ramone.github.io/games/water-sort/rules.html) | Sort layered liquids across glass tubes (`4` → `12` colors), verified solvable progression, Undo, `+1 Tube` helper, colorblind symbols |
| **Flow Connect** | [Play](https://joye-ramone.github.io/games/flow-connect/) | [Rules](https://joye-ramone.github.io/games/flow-connect/rules.html) | Connect matching colored dots without crossing pipes while filling 100% of the grid (`5×5` → `9×9`), hints, colorblind labels |
| **Unblock** | [Play](https://joye-ramone.github.io/games/unblock/) | [Rules](https://joye-ramone.github.io/games/unblock/rules.html) | `6×6` Rush Hour sliding-block escape with exact BFS shortest-path par moves (`4` → `33` moves) and optimal hints |
| **Zip** | [Play](https://joye-ramone.github.io/games/zip/) | [Rules](https://joye-ramone.github.io/games/zip/rules.html) | Draw one continuous Hamiltonian trail visiting 100% of cells and numbered checkpoints `1 → 2 → 3 → …` in order (`5×5` → `8×8`) |
| **Pipes** | [Play](https://joye-ramone.github.io/games/pipes/) | [Rules](https://joye-ramone.github.io/games/pipes/rules.html) | Rotate curved tiles (`4×4` → `8×8`) until every line locks into glowing closed loops, **Colorize Pipes** |
| **Paint Maze** | [Play](https://joye-ramone.github.io/games/paint-maze/) | [Rules](https://joye-ramone.github.io/games/paint-maze/rules.html) | Swipe to slide the paint ball wall-to-wall until 100% of the maze is painted — 40 exact-BFS par levels (`6×6` → `10×10`) + endless Lv 41+, hints & Undo |
| **Color Escape** | [Play](https://joye-ramone.github.io/games/color-escape/) | [Rules](https://joye-ramone.github.io/games/color-escape/rules.html) | 2D color-gate block jam (`5×5` → `7×7`): slide polyominoes freely out through matching border gates, axis-lock twists, 40+ verified levels, hints & Endless Continue |

### Logic & Deduction (7)
| Game | Play | Rules | Details |
| :--- | :---: | :---: | :--- |
| **Sudoku** | [Play](https://joye-ramone.github.io/games/sudoku/) | [Rules](https://joye-ramone.github.io/games/sudoku/rules.html) | Classic `9×9` unique-solution Sudoku across 5 progressive chapters (`46` → `24` clues), pencil notes with peer auto-clear, stars, **Colorize Digits** |
| **Queens** | [Play](https://joye-ramone.github.io/games/queens/) | [Rules](https://joye-ramone.github.io/games/queens/rules.html) | Star Battle logic (`5×5` → `9×9`): 1 crown per row, column, and colored region with no touching neighbors, drag-to-mark `×`, optional **Auto-×** |
| **Nonogram** | [Play](https://joye-ramone.github.io/games/nonogram/) | [Rules](https://joye-ramone.github.io/games/nonogram/rules.html) | Pure line-logic solvable Picross (`5×5` → `10×10`), Fill/`×` toggle with axis-locked drag paint, auto-dimming clues, **Colorize Cells** |
| **Minesweeper** | [Play](https://joye-ramone.github.io/games/minesweeper/) | [Rules](https://joye-ramone.github.io/games/minesweeper/rules.html) | Guaranteed no-guess logically solvable boards (`7×7` → `11×11`) with safe opening indicator, Flag/Reveal toggle, and chord-tap |
| **Tango** | [Play](https://joye-ramone.github.io/games/tango/) | [Rules](https://joye-ramone.github.io/games/tango/rules.html) | Sun & Moon (`☀`/`☾`) unique-solution grid (`6×6` & `8×8`) with equal row/col balance, no triplets, and `=`/`×` edge clues |
| **Mastermind** | [Play](https://joye-ramone.github.io/games/mastermind/) | [Rules](https://joye-ramone.github.io/games/mastermind/rules.html) | Code Breaker scaling from 4 pegs / 5 unique colors to 5 pegs / 7 colors with duplicates, exact/misplaced peg feedback, colorblind labels |
| **Shikaku** | [Play](https://joye-ramone.github.io/games/shikaku/) | [Rules](https://joye-ramone.github.io/games/shikaku/rules.html) | Drag-to-stretch exact-area rectangles on classic & sculpted shaped grids (`5×5` → `9×10`), 40+ unique-solution verified levels, 3-Hearts / Relaxed modes & Hints |

### Word & Memory (6)
| Game | Play | Rules | Details |
| :--- | :---: | :---: | :--- |
| **Wordle** | [Play](https://joye-ramone.github.io/games/wordle/) | [Rules](https://joye-ramone.github.io/games/wordle/rules.html) | Offline unlimited 5-letter word game with 8,300+ built-in words, 3D tile flips, streaks, guess histogram, Hard Mode, and 1/word hint |
| **Memory Flip** | [Play](https://joye-ramone.github.io/games/memory-flip/) | [Rules](https://joye-ramone.github.io/games/memory-flip/rules.html) | Match 18 custom geometric SVG symbols across `4×3` → `6×6` boards with combo streaks, par stars, and Peek helper |
| **Pattern Echo** | [Play](https://joye-ramone.github.io/games/pattern-echo/) | [Rules](https://joye-ramone.github.io/games/pattern-echo/rules.html) | Simon-style light & pentatonic musical chord memory game with 4-pad & 6-pad Expert modes, Strict/Relaxed hearts, and ranks |
| **Word Groups** | [Play](https://joye-ramone.github.io/games/word-groups/) | [Rules](https://joye-ramone.github.io/games/word-groups/rules.html) | Sort 16 words into 4 hidden categories across 4 difficulty tiers (`Yellow` → `Purple`), "One away!" feedback, hints, 36 curated puzzles |
| **Spelling Hive** | [Play](https://joye-ramone.github.io/games/spelling-hive/) | [Rules](https://joye-ramone.github.io/games/spelling-hive/rules.html) | 7-letter honeycomb word builder with required center gold letter, Pangram hunting, 10-step rank ladder (`Beginner` → `Queen Bee`), 36 verified hives |
| **Number Flash** | [Play](https://joye-ramone.github.io/games/number-flash/) | [Rules](https://joye-ramone.github.io/games/number-flash/rules.html) | Visual working-memory span trainer (`4` → `20` tiles) in **Chimp** (hide on tapping `1`) and **Timed Flash** modes, 3 hearts, nearby-tap assist |

### Arcade & Tile Puzzles (6)
| Game | Play | Rules | Details |
| :--- | :---: | :---: | :--- |
| **2048** | [Play](https://joye-ramone.github.io/games/2048/) | [Rules](https://joye-ramone.github.io/games/2048/rules.html) | Smooth GPU-accelerated tile merging (`4×4` & `5×5`), milestone progression (`128` → `8192`), Undo, independent mode saves |
| **Block Fit** | [Play](https://joye-ramone.github.io/games/block-fit/) | [Rules](https://joye-ramone.github.io/games/block-fit/rules.html) | **8×8 Classic** (rows & cols) and **9×9 Blockudoku** (rows, cols & `3×3` Sudoku boxes) with glowing clear previews, combos, independent mode saves & XP ranks |
| **Falling Blocks** | [Play](https://joye-ramone.github.io/games/falling-blocks/) | [Rules](https://joye-ramone.github.io/games/falling-blocks/rules.html) | `10×20` Tetris-style stacker with 7-bag, SRS wall kicks, ghost landing piece, Hold slot, Next-3 queue, touch buttons + swipe gestures |
| **Snake** | [Play](https://joye-ramone.github.io/games/snake/) | [Rules](https://joye-ramone.github.io/games/snake/rules.html) | Smooth interpolated `18×18` Snake with Classic (walls) & Wrap modes, golden bonus fruit, 2-step turn buffer, swipe + D-pad |
| **Peg Solitaire** | [Play](https://joye-ramone.github.io/games/peg-solitaire/) | [Rules](https://joye-ramone.github.io/games/peg-solitaire/rules.html) | 8 classic boards (Mini Cross through Classic English, German Plus & European) proved 1-peg solvable, DFS hints, **Colorize Marbles** |
| **Brick Swipe** | [Play](https://joye-ramone.github.io/games/brick-swipe/) | [Rules](https://joye-ramone.github.io/games/brick-swipe/rules.html) | One-thumb aim-and-launch ball stream brick breaker with bounce trajectory preview, `+1` & row-zapper orbs, 2×/3× fast-forward & recall |

---

## How to Install & Use on Android (Chrome)

Every game — and the main Games Hub — is a standalone **Progressive Web App (PWA)** that installs onto your Android home screen with its own icon and launches fullscreen without Chrome's address bar.

### Option 1: Install the Whole Games Hub (All 27 Games in One Icon)
1. Open **https://joye-ramone.github.io/games/** in **Google Chrome** on your Android phone.
2. Tap the **Install Hub** button in the top-right header (or tap Chrome's **⋮** menu → **Install app** / **Add to Home screen**).
3. Tap **Install** and confirm — a **Games** icon will appear on your home screen.

### Option 2: Install an Individual Game Shortcut (Dedicated App Icon)
1. Open any game directly in **Chrome** (for example, `https://joye-ramone.github.io/games/arrow-maze/`).
2. Tap the in-game **Install** chip (or open **Settings → Install App to Home Screen**, or Chrome's **⋮ → Install app / Add to Home screen**).
3. Confirm **Install** — that game gets its own home-screen icon, launches straight into fullscreen, and stays isolated under its own PWA scope.

### Using Offline, Themes & Backups on Android
- **Offline Play:** Open a game once while online so its service worker caches its HTML, rules page, and icons. After that, it works completely offline (airplane mode, subway, flights).
- **Color Themes & Colorize Mode:** Tap the **Palette icon** (top-right inside any game) to pick from 6 dark/light themes. On single-color games (**Arrow Maze**, **Pipes**, **Sudoku**, **Nonogram**, **Peg Solitaire**), toggle **Colorize** right inside the Palette or Settings modal.
- **Rules & Navigation:** Tap **Rules** on any Hub card or open **Settings (top-left hexagon) → ? Rules** inside any game. Tap **← All Games** in Settings to return to the Hub.
- **Move Progress to a New Phone:** Open the Games Hub, scroll to the bottom, and tap **Export Backup** to download `games-progress-backup.json`. On your other phone/browser, open the Hub and tap **Import Backup** to restore all 27 games at once.

### Desktop Chrome / Edge & iOS Safari
- **Desktop Chrome / Edge:** Open the Hub or any game → click the **Install** icon in the address bar (or **⋮ → Cast, save, and share → Install page as app…**).
- **iOS Safari:** Open the Hub or any game in Safari → tap the **Share** button → **Add to Home Screen** → **Add**.

---

## Implementation Details

### Repository Layout
```text
games/
├── index.html          # Hub launcher (category tabs, live saved badges, Export/Import backup)
├── games.json          # Game registry driving the Hub grid
├── manifest.json       # Hub-level PWA manifest
├── sw.js               # Hub network-first service worker (leaves subpaths to each game's SW)
├── icons/              # Hub icons (192px, 512px)
├── .nojekyll           # Direct static serving on GitHub Pages
└── <game-slug>/        # 27 self-contained game directories
    ├── index.html      # Complete standalone game (HTML + CSS + JS, 0 external URLs)
    ├── rules.html      # Short mobile-friendly rules page synced to saved theme
    ├── manifest.json   # Scoped standalone PWA manifest (start_url: "./", scope: "./")
    ├── sw.js           # Offline-first service worker caching game + rules + icons
    └── icons/          # 4× supersampled PNG icons (192, 512, 512-maskable)
```

### Architecture & Engineering
- **Zero-Dependency Vanilla Web Stack:** Each game is a single self-contained `index.html` with inline CSS and JavaScript, high-DPI `devicePixelRatio` `<canvas>` or CSS Grid rendering, and synthesized Web Audio API sound effects (no audio files or CDN assets to fail offline).
- **Mobile-First Ergonomics:** Every game uses `viewport-fit=cover`, `env(safe-area-inset-top/bottom)` padding for punch-hole/notched screens, `overscroll-behavior: none` and `touch-action: none` to prevent accidental Chrome pull-to-refresh while swiping, responsive layouts tested down to `360×640`, and forgiving **best-case nearby tap assist** on dense touch targets (`Arrow Maze`, `Minesweeper`, `Nonogram`, `Peg Solitaire`, `Pipes`, `Flow Connect`, `Number Flash`, `Color Escape`).
- **PWA Scoped Caching & Instant Updates:**
  - The root `sw.js` only intercepts hub-level paths so each `<game>/sw.js` independently manages its own offline cache (`<game>-pwa-vN`).
  - All pages register service workers with `{ updateViaCache: 'none' }` and pre-cache using `new Request(url, { cache: 'no-cache' })` so GitHub Pages updates bypass the 10-minute `max-age=600` HTTP cache.
- **Deterministic Seeded Generators & Solvers:**
  - Puzzles are generated deterministically via `mulberry32` seeded by level number so every level is reproducible and replayable.
  - **Arrow Maze:** Forward-removal carving algorithm (mathematically guaranteed 100% solvable, ~99% grid density) + greedy graph coloring for **Colorize Arrows**.
  - **Paint Maze:** 40 exact-BFS verified ice-sliding mazes (`6×6` → `10×10`) with optimal par moves, plus endless locked-wall procedural generation (Lv 41+) and real-time BFS hints.
  - **Color Escape:** 40 solver-verified 2D free-sliding color-gate puzzles (`5×5` → `7×7`, L-shapes, axis-locked blocks & stone pillars), bounded in-browser A* hints, plus deterministic reverse-inserted endless levels (Lv 41+).
  - **Sudoku / Queens / Tango / Shikaku:** Bitmask MRV backtracking solvers verifying exact unique solutions (`countSolutions === 1`), including sculpted shaped silhouettes and DSATUR stained-glass coloring in **Shikaku**.
  - **Nonogram:** Pure line-logic deduction solver ensuring 100% no-guess solvability.
  - **Minesweeper:** Single-cell + coupled-pair logical deduction verifier from a guaranteed mine-free `3×3` opening.
  - **Unblock:** Exact BFS shortest-path solver computing optimal par move counts and next-move hints.
  - **Zip & Flow Connect:** Randomized backbite Hamiltonian path generation guaranteeing 100%-fill solutions.
  - **Peg Solitaire:** 8 classic layouts verified 1-peg solvable via exact bitmask DFS, with bounded DFS smart hints.
  - **Spelling Hive:** 36 dictionary-verified 7-letter honeycombs (each with 1+ Pangram and 30–61 valid words) embedded offline.
  - **Brick Swipe:** Fixed-timestep sub-stepped circle-vs-AABB physics preventing ball tunneling and horizontal infinite-bounce stalls.
- **Browser Storage (`localStorage`) & Lifecycle Flush:**
  - Each game writes progression, stars/scores/streaks, theme/settings, and active mid-game board state to its own versioned `localStorage` key.
  - Every game listens to both `pagehide` and `visibilitychange` (`hidden`) to flush the latest state and timer immediately when Android backgrounds or closes the PWA.
  - Because all 27 games share the `joye-ramone.github.io` origin, the Hub reads each game's `localStorage` entry directly to show live progress/score badges and power one-click JSON backup/restore.

---

## Local Development & Adding a New Game

Run any static HTTP server from the repo root (service workers and manifests require `http://localhost` or HTTPS):

```bash
python3 -m http.server 8080
# Open http://localhost:8080/
```

To add a new game:
1. Create `<new-game>/` with `index.html`, `rules.html`, `manifest.json`, `sw.js`, and `icons/icon-{192,512,512-maskable}.png`.
2. Add an entry in `games.json` (and its storage key to `SAVE_KEYS` / `getSavedBadge()` in `index.html`).
3. Bump `CACHE_NAME` in root `sw.js` and push to `main` — GitHub Pages deploys automatically.
