# Web dashboard — Ban Kota Habit Tracker

A desktop dashboard for tracking daily habits. Sidebar nav + a focus-for-today main column.

## Screens & flow (`index.html`)
- **Today** — greeting header, three stat tiles (daily ring, best streak, avoidance), a 7-day calendar strip, then two columns: **Good habits to build** (tap the circular `HabitToggle` to complete — streak increments, row dims, check pops) and **Bad habits to break** (flip the "Safe today" `Switch` — days-clean counter ticks).
- **Quick-add** — the *New habit* button opens a `Dialog`: a `SegmentedControl` for Good/Bad, a name `Input`, and a category `Select`. Submitting prepends the habit to the right column.
- **Dark mode** — toggled from the sidebar; sets `data-theme="dark"` on the root.

## Composition
Built entirely from the design-system primitives — `Card`, `Button`, `IconButton`, `Badge`, `Input`, `Select`, `Switch`, `SegmentedControl`, `Dialog`, `Avatar` — plus the habit primitives `HabitToggle`, `StreakChip`, `ProgressRing`, `CalendarStrip`. Icons come from `assets/icons.jsx` (`window.BKIcons`). Seed data is `ui_kits/_shared/habits.js`.

## Files
- `index.html` — entry; loads React, the DS bundle, icons, seed data, and `App.jsx`.
- `App.jsx` — the full interactive dashboard (`window.WebApp`).
