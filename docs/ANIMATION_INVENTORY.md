# Animation & Motion Inventory (Phase 2 Unified System)

Unified motion tokens defined in `src/lib/motion.ts`:
- `EASE_GRAFIT`: `[0.22, 1, 0.36, 1]`
- `MOTION_DURATION`: `fast (0.18s)`, `normal (0.32s)`, `slow (0.55s)`
- `VIEWPORT_ONCE`: `{ once: true, amount: 0.18 }`

| # | Component | Trigger / Interaction | Implementation | Reduced Motion Support |
|---|---|---|---|---|
| 1 | Mega Menu Hover & Focus | Hover / Focus / Click on desktop triggers + unbroken panel bridge | Framer Motion `AnimatePresence`, `150ms` close debounce, staggered column reveal (`delay: colIdx * 0.035`) | Instant state swap |
| 2 | `HeroCrystalCanvas` | Continuous Bayer-dithered 3D crystal mountain + pointer parallax | HTML5 `<canvas>` 2D pixel shader | Static crystal render |
| 3 | Hero Copy Entrance | On initial load | `MOTION_DURATION.slow` (`opacity` + `y`) | Instant render |
| 4 | Trusted Logos Grid | Hover on grid cell | SVG wordmark fade + `CASE STUDY`/`PROJECT` badge reveal | Instant swap |
| 5 | Services Bento Mockups | Range slider drag & `A`/`B` variant toggle | Interactive Before/After split & live CVR/CTR state switch | Instant swap |
| 6 | Growth Engine Sticky Chart | Scroll (`IntersectionObserver`) & Step Click | Sticky SVG trajectory chart transitioning smoothly across 3 phases | Instant node update |
| 7 | Testimonials Switcher | Click client tab (`{callstack}`, `viktor`, `IC Project`) | `AnimatePresence` crossfade with `MOTION_TRANSITION.fast` | Instant swap |
| 8 | Why Grafit Counters | Scroll into view | `requestAnimationFrame` cubic-eased counters (`150+`, `+176%`) | Final values immediately |
| 9 | Our Approach 6-Tab Switcher | Click tab `01`–`06` | Framer Motion crossfade on headline + geometric SVG | Instant swap |
| 10 | Manifesto Scroll Progress | Page scroll | Fixed top `2px` indigo progress bar | Static width update |
| 11 | Status Pulse Dot (`AVAILABLE FOR Q4`) | Continuous subtle glow | CSS `@keyframes pulse-dot` | Disabled under reduced motion |
| 12 | Local Video Reel | Play / Pause / Scrub / Mute / Fullscreen | HTML5 `<video>` custom controls on `/services/motion-video-design` | User-initiated only |
