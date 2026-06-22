# Ban Kota — Habit Tracker Design System

A complete design language and component library for **Ban Kota**, a personal habit-tracking
product inspired by the *Atomic Habits* philosophy: tiny, repeatable actions that compound.
The system covers a **web dashboard** and a **mobile app**, and is built to make
*building good habits* feel rewarding and *breaking bad habits* feel safe and supported.

> **Ban Kota** is the maker's home village; the product is a personal habit / checklist tracker.
> The brand voice is warm, encouraging, and grounded — never preachy or gamified to excess.

---

## Sources

- **GitHub:** `rushmun/atomic-habits` — *this repository was empty at build time* (no commits),
  so no code or assets could be imported. The product brief came from the user directly.
  If you populate that repo, re-import it to ground the system in real product code:
  https://github.com/rushmun/atomic-habits
- Product concept & requirements: provided by the user (a habit tracker with Good/Bad habit
  sections, streaks, a 7-day calendar strip, and a quick-add modal).

There was **no existing brand, Figma, or codebase** — this system was designed from scratch
against the brief, so treat every choice below as the new source of truth.

> ⚠️ **Font substitution:** Ban Kota had no licensed typefaces. The system uses three Google
> Fonts as stand-ins — **Bricolage Grotesque** (display), **Plus Jakarta Sans** (body/UI),
> **JetBrains Mono** (numerals/streaks). They load via the Google Fonts CDN in `tokens/fonts.css`.
> If you have brand faces, drop them in and swap the `@font-face` / `--font-*` tokens.

---

## CONTENT FUNDAMENTALS

How Ban Kota writes.

- **Voice:** a calm, encouraging coach. Supportive, never shaming — especially around *bad*
  habits. We celebrate small wins and treat slip-ups as neutral, not failures.
- **Person:** address the user as **"you"**; the product refers to itself rarely and never as "I".
  Greetings are personal and time-aware: *"Good morning, Rushmun"*.
- **Tone:** warm + plainspoken with a thread of *Atomic Habits* wisdom. Short, motivating
  fragments over long sentences. e.g. *"One small win at a time."*, *"Make it tiny. Make it daily."*,
  *"Small habits, repeated daily, compound into remarkable results."*
- **Casing:** **Sentence case** everywhere — buttons, headings, labels, dialog titles
  (*"New habit"*, *"Good habits to build"*). Reserve UPPERCASE only for tiny eyebrow labels
  (`.bk-eyebrow`, letter-spaced) like *"THIS WEEK"*, *"BEST STREAK"*.
- **Habit framing:** good habits are things to **build** (positive, "mark complete"); bad habits
  are things to **break** (avoidance, "safe today" / "N days clean"). Never frame bad-habit
  tracking as punishment — it's protection.
- **Numbers:** streaks, percentages and counts are first-class — set in the mono face,
  tabular figures. *"21 day streak"*, *"3 / 5 done"*, *"41 days clean"*.
- **Emoji:** used **sparingly and warmly** — a single 👋 in a greeting, 🔥 connotation carried
  by the flame icon (not the emoji). Never decorate cards or buttons with emoji.
- **Microcopy examples:** *"Here's your focus for today."* · *"Add habit"* · *"Mark safe"* ·
  *"Safe today"* · *"days clean"*.

---

## VISUAL FOUNDATIONS

The look, and the rules that produce it. (Specimen cards live in the **Design System** tab.)

### Color
- A **warm paper** base (`--paper #f7f5f0`) with white cards — soft, premium, never stark.
- One confident **brand cobalt** (`--brand-500 #3a5bff`) for primary actions and selection.
- Three semantic accents echoing the *Atomic Habits* colored-dot motif:
  **BUILD** green (`#1fa971`, good habits), **BREAK** clay (`#e0603e`, bad habits),
  **SPARK** amber (`#f4a52a`, streaks/energy). Each has 50→700 ramps.
- **Dark mode** is a deep warm charcoal (`#131217` app, `#1c1b22` cards) with brightened
  accents — toggled via `data-theme="dark"`. Both themes are first-class.
- Tints (the `*-soft` / `*-50` tokens) carry color into icon chips, badges and accent stripes;
  saturated fills are reserved for actions and completion.

### Type
- **Display / headings:** Bricolage Grotesque, weight 700–800, tight tracking (`-0.02em`).
- **Body / UI:** Plus Jakarta Sans, 400–600.
- **Numerals / technical labels:** JetBrains Mono with tabular figures — streaks, dates, counts.
- Scale runs `--text-2xs (11)` → `--text-5xl (62)`; body is 16px, never below 11px.

### Spacing & layout
- **4px base grid** (`--s-1`…`--s-24`). Generous whitespace; cards breathe.
- Dashboard: a fixed **256px sidebar** + a centered content column capped at `--page-max (1180)`.
  Habit sections use a responsive two-column grid that collapses to one.
- Mobile: a 390×844 frame, 18px gutters, sticky bottom tab bar, bottom-sheet modals.

### Shape, elevation & borders
- **Corner radii:** controls `--r-md (14)`, cards `--r-lg (20)`, sheets/dialogs `--r-xl (28)`/`2xl`,
  pills/toggles `--r-full`. Friendly, rounded, consistent.
- **Cards:** white surface, **1px subtle border** *plus* a **soft warm-tinted shadow**
  (`--shadow-sm`/`md`) — both, not one or the other. Optional 4px left **accent stripe**
  for state (e.g. an unsafe bad habit turns clay). No colored-left-border-only cards as decoration.
- **Shadows** are low-spread and warm-tinted (rgba of the ink), never harsh black; they deepen
  one step on hover (`--shadow-lg`) and reach `--shadow-pop` for modals.

### Motion
- Quick and confident: `--dur-fast 120ms` / `--dur 200ms`, eased with `--ease-out`.
- A **spring** (`--ease-spring`) adds personality to *completion* moments — the `HabitToggle`
  check pops, the toggle knob and bottom sheet spring. Entrances rise/fade (`bk-rise`, `bk-pop-in`).
- No infinite/looping decoration. Honor `prefers-reduced-motion`.

### Interaction states
- **Hover:** subtle — surfaces gain `--surface-sunken`, buttons `brightness(0.96)`, cards lift 2px.
- **Press:** a brief `scale(0.9–0.96)` — tactile, then springs back.
- **Selected/done:** filled with the semantic color (green for done, cobalt for selected day),
  with a check or fill; completed rows dim to ~0.75 and strike through.
- **Focus:** a 4px soft brand ring (`--focus-ring`) plus an accent border on inputs.

### Imagery & texture
- Largely **illustration-free and flat** — the personality comes from color, type, the dot motif,
  and the icons. The only gradient is a faint cobalt radial used as a *backdrop* behind device
  mockups, never inside product chrome. No photography in the core product; no heavy textures.

---

## ICONOGRAPHY

- **System:** a **Lucide-geometry** line set — 24×24, **2px stroke, round caps/joins**, currentColor.
  It is bundled inline as React components in **`assets/icons.jsx`** (`window.BKIcons`) for zero-dependency
  reliability in mocks. **In production, use [`lucide-react`](https://lucide.dev)** for the full set —
  the bundled icons match its geometry so swapping is 1:1.
  > ⚠️ Substitution note: Ban Kota had no icon assets, so Lucide was adopted as the house set.
- **Usage:** icons sit in **rounded tinted chips** (38–42px, `*-soft` background + semantic color)
  next to habit titles; standalone in `IconButton`s for toolbar/header actions at 18–20px.
- **Habit glyphs:** BookOpen (read), Droplet (water), Dumbbell (workout), Brain (meditate),
  Moon (sleep), Cookie (sugar), Smartphone (scrolling), Cigarette, Wine, Leaf, Target (generic).
- **The flame** (`Flame`, filled amber) is the signature streak glyph — it carries the "🔥" meaning
  so we don't need the emoji.
- **Emoji as icons:** avoid, except a single warm 👋 in the greeting. **Unicode glyphs:** not used
  as UI icons. **Logo:** the brand mark is the *compounding-dots* SVG in `assets/` — not an icon.

---

## Index / manifest

**Root**
- `styles.css` — the single entry point consumers link (only `@import`s).
- `tokens/` — `colors`, `typography`, `spacing`, `radius`, `shadow`, `motion`, `base`, `fonts`.
- `assets/` — `logo-mark.svg`, `logo-wordmark.svg`, `logo-wordmark-dark.svg`, `icons.jsx` (Lucide set).
- `readme.md` (this file) · `SKILL.md` (Agent-Skill front-matter).

**Components** (`components/`) — namespace `window.BanKotaHabitTrackerDesignSystem_*`
- `core/` — `Button`, `IconButton`, `Card`, `Badge`, `Input`, `Select`, `Switch`,
  `SegmentedControl`, `Dialog`, `Avatar`.
- `habit/` — `HabitToggle`, `StreakChip`, `ProgressRing`, `CalendarStrip`.
- Each ships `<Name>.jsx` + `.d.ts` + `.prompt.md`; each folder has a `*.card.html` specimen.

**UI kits** (`ui_kits/`)
- `web_dashboard/` — the desktop habit tracker (`index.html`, `App.jsx`).
- `mobile_app/` — the phone app, light + dark (`index.html`, `MobileApp.jsx`).
- `_shared/habits.js` — seed data for both (`window.BKData`).

**Guidelines** (`guidelines/cards/`) — foundation specimen cards (Colors, Type, Spacing, Brand)
rendered in the Design System tab.

---

## Using it

1. Link the styles: `<link rel="stylesheet" href="styles.css">` and add `class="bk"` to your root.
2. Load the compiled bundle: `<script src="_ds_bundle.js"></script>`, then
   `const { Button, HabitToggle } = window.BanKotaHabitTrackerDesignSystem_7c6538;`.
3. For icons, include `assets/icons.jsx` (or use `lucide-react` in production).
4. Toggle dark mode by setting `data-theme="dark"` on a root element.
