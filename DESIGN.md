# Design System — Kinetic Cut-Sheet

Synced 1:1 with Figma file [Karthikeya Suppa — SWE / FDE Portfolio](https://www.figma.com/design/NKMf2rReE2qraBEPtR2wAB).

## Aesthetic Thesis
Studio-paper *genga* cut-sheet colliding with sumi-ink director frames, vermilion registration marks, warm amber portrait harmony, and a copper-espresso chapter for Gringotts. Built for Software Engineer and Forward Deployed Engineer credibility first—with kinetic anime/game title-card pacing powered by Anime.js v4.

Refuses: dark-navy cyan SaaS cards, glowing dots, gradient text, uppercase mono eyebrows, decorative section numbers, neon cyberpunk clutter, and unverified or unowned skill claims.

## Color Polarity Tokens (`src/styles/tokens.css`)
- **Paper Chapters:** `--paper-bg-canvas: #F4F1EA`, `--paper-bg-surface: #FAF8F4`, `--paper-bg-subtle: #E7E2D7`, `--paper-text-primary: #0E0F12`, `--paper-text-secondary: #4B505E`, `--paper-border: #CBC3B2`, `--paper-border-strong: #0E0F12`.
- **Sumi-Ink Chapters:** `--ink-bg-canvas: #0E0F12`, `--ink-bg-surface: #16181E`, `--ink-bg-subtle: #242731`, `--ink-text-primary: #FAF8F4`, `--ink-text-secondary: #C9CDD6`, `--ink-border: #343846`.
- **Copper-Espresso Chapter (Gringotts):** `--copper-bg-canvas: #1D120D`, `--copper-bg-surface: #2C1B14`, `--copper-accent: #DFB895`, `--copper-border: #7D4B2D`.
- **Accents:** `--accent-director: #D42A1F` (`#AD1E15` hover, `#FBE4E1` tint), `--accent-keyframe: #E6A23C` (`#8F5B09` ink on light), `--accent-signal: #1F4BE3` (`#7E9BF5` on dark).

## Typography
- **Display:** `Barlow Condensed` (`700`, `800`, `900`) — tight negative tracking (`-0.02em` to `-0.025em`).
- **Body / UI:** `Hanken Grotesk` (`400`, `500`, `600`, `700`).
- **Code / Metrics (`tabular-nums`):** `JetBrains Mono` (`400`, `500`, `700`) — reserved strictly for code, versions, DOIs, dates, and system-map metadata.

## Motion Grammar (Anime.js v4)
- **Hero:** `createTimeline()` cut-in + `svg.createDrawable()` drawing the film-gate registration brackets around the portrait. Always visible at load (no blank opacity traps).
- **Playable System Map:** `svg.createDrawable()` re-drawing active vermilion/amber wires on node click or keyboard navigation, plus smooth panel refresh with `animate()`.
- **Scroll Cut-Bar:** Live top-rail progress bar bound to scroll depth (`requestAnimationFrame` scale transform).
- **Scene Switcher / Filters:** Crisp expo-out transitions + `stagger()` entrances on archive filter/view switches.
- **Accessibility:** `prefers-reduced-motion: reduce` settles immediately to final states with zero scrubbed or parallax motion.
