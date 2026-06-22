---
name: ban-kota-design
description: Use this skill to generate well-branded interfaces and assets for Ban Kota, a personal habit tracker (good habits to build, bad habits to break, streaks, 7-day calendar), either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create
static HTML files for the user to view. If working on production code, you can copy assets and read
the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design,
ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code,
depending on the need.

## Quick map
- `readme.md` — the full design guide: voice, color, type, spacing, motion, iconography, index.
- `styles.css` + `tokens/` — design tokens (CSS custom properties) + Google-Font `@font-face`.
- `assets/` — logos (`logo-*.svg`) and the Lucide-geometry icon set (`icons.jsx` → `window.BKIcons`).
- `components/core/` + `components/habit/` — React primitives (`.jsx` + `.d.ts` + `.prompt.md`).
- `ui_kits/web_dashboard/` + `ui_kits/mobile_app/` — full interactive habit-tracker recreations.
- `ui_kits/_shared/habits.js` — seed habit data (`window.BKData`).

## Key rules
- Warm paper base, cobalt brand, BUILD-green / BREAK-clay / SPARK-amber semantics. Light + dark.
- Sentence case copy; encouraging, non-shaming voice; "you", not "I". Streaks/counts in mono.
- Icons: Lucide line set in rounded tinted chips. Flame = streak. Emoji only a rare 👋.
- Cards: white + subtle border + soft warm shadow; spring motion on completion moments.
