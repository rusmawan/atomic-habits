# Mobile app — Ban Kota Habit Tracker

The phone experience, shown in light and dark side by side.

## Screen & flow (`index.html`)
- **Today** — greeting + avatar, a cobalt summary card with a progress ring and completion %, a compact week strip, then **Build** and **Break** habit lists using the same toggles and switches as the web kit.
- **Bottom tab bar** — Home / Calendar / **＋** / Stats / Profile, with a raised center add button.
- **Quick-add** — the ＋ button raises a **bottom sheet** (`SegmentedControl` + `Input` + `Select` + full-width `Button`) that springs up from the bottom edge.

## Composition
Same DS primitives as the web kit, sized down for a 390×844 frame. The device bezel, status bar, and tab bar are kit-local chrome; everything inside is design-system components. Icons: `window.BKIcons`. Seed data: `ui_kits/_shared/habits.js`.

## Files
- `index.html` — entry; renders two `MobileApp` instances (light + dark).
- `MobileApp.jsx` — the phone app (`window.MobileApp`), accepts a `theme` prop.
