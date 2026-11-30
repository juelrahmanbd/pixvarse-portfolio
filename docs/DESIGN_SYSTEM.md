# Design System Specification

Reconstructed from computed styles and live DOM inspection of `https://www.grafit.agency/`.

## 1. Color Tokens
| Token | Value | Usage |
|---|---|---|
| `--bg-dark` | `#171719` (`rgb(23, 23, 25)`) | Primary dark canvas (Hero, Growth Engine, Approach, Footer) |
| `--bg-dark-elevated` | `#1d1d21` | Bento cards, sticky diagnostic containers, inputs on dark |
| `--bg-footer` | `#17171a` (`rgb(23, 23, 26)`) | Global footer surface |
| `--bg-light` | `#fafafa` (`rgb(250, 250, 250)`) | Alternating editorial sections (Who We Are, Services, Resources, Blog) |
| `--bg-light-elevated` | `#ffffff` | Cards, sticky header bar, form inputs on light |
| `--text-light` | `#fafafa` | Primary dark-surface ink |
| `--text-dark` | `#171719` | Primary light-surface ink |
| `--brand-indigo` | `#5b5bf6` / `#818cf8` | Announcement bar, active highlights, telemetry curves, accents |
| `--brand-magenta` | `#f43f9e` | Design service hero dithered gradient |
| `--border-dark` | `rgba(255, 255, 255, 0.11)` | Hairline architectural grid dividers on dark |
| `--border-light` | `rgba(23, 23, 25, 0.11)` | Hairline architectural grid dividers on light |

## 2. Typography Scale
- **Reference Fonts:** `Aeonik Pro` (400, 500) + `Coanda` (400)
- **Local Licensed Alternatives (`next/font/google`):** `Plus Jakarta Sans` (400, 500, 600, 700) + `Space Mono` (400, 700)
- **Scale:**
  - Hero Display `h1`: `48px–68px`, line-height `1.03`, tracking `-0.03em`
  - Section Heading `h2`: `40px–56px`, line-height `1.08–1.12`, tracking `-0.03em`
  - Card Title `h3`: `24px–28px`, line-height `1.2`
  - Body Copy: `16px`, line-height `1.5` (`24px`)
  - Eyebrow / Grid Labels: `10px–12px`, `Space Mono`, uppercase, tracking `0.14em–0.18em`

## 3. Layout, Spacing & Geometry
- **Max Shell Width:** `1440px`
- **Fluid Horizontal Margin:** `--site-margin: clamp(1rem, 0.2857rem + 3.5714vw, 3rem)`
- **Announcement Bar Height:** `2.25rem` (`36px`)
- **Border Radius:** `0px` (`rounded-none`) across buttons, cards, and grid cells, paired with 4-point crosshair markers (`+`) at mega-menu dividers.
- **Motion Easing & Tokens (`src/lib/motion.ts`):** `EASE_GRAFIT = [0.22, 1, 0.36, 1]`, `MOTION_DURATION = { fast: 0.18, normal: 0.32, slow: 0.55 }`, respecting `@media (prefers-reduced-motion: reduce)`.
- **Icon System:** Unified `lucide-react` stroke weights (`1.65`–`1.75`) paired with custom SVG brand marks (`/assets/logos/`).
