# Final Reference Asset Audit — Grafit Reference vs. Pixvarse Local & Production

**Project Directory:** `D:\Grafit-Local-Recreation`
**Reference Inspected:** `https://www.grafit.agency/`
**Target Local URL:** `http://127.0.0.1:3000`
**Target Repository:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`)
**Live Domain:** `https://pixvarse.com/`

---

## 1. Browser & DOM Asset Inspection Methodology

Both `https://www.grafit.agency/` and `http://127.0.0.1:3000/` were opened directly in Chromium via Playwright (`1440×900` desktop + `390×844` mobile) to extract live rendered DOM images, `<canvas>` contexts, inline `<svg>` graphics, CSS textures, and typography metrics. The raw inspection telemetry was recorded during the live browser audit (`deep-audit-report.json`).

### High-Level Asset Count Comparison (Home `/` DOM)
- **Reference (`https://www.grafit.agency/`):** `156` rendered `<img>` nodes (including repeated marquee/card images across multiple sections), `6` `<canvas>` surfaces (480×236 hero render canvas, dotted globe, radial orbit, ambient noise canvases), `56` inline `<svg>` elements.
- **Pixvarse (`http://127.0.0.1:3000/`):** `43` local assets under `public/assets/`, zero external CDN `<img>` or `<script>` dependencies (`0` requests to `grafit.agency`, `website-files.com`, or `cdn.sanity.io`), WebGL2 procedural hero `<canvas>` (`480×236` CSS-scaled cleanly via `HeroCrystalCanvas.tsx`), HTML5 Canvas stippled halftone orbital sphere (`WhyPixvarseSection.tsx`), Juel Rahman's official founder portrait photograph (`public/assets/images/juel-rahman-founder.jpg`), and bespoke inline `<svg>` vector diagrams & UI icons.

---

## 2. Reference Asset Inventory & Reuse / Replacement Mapping

All reference assets inspected in Chrome were evaluated strictly for **licensing, intellectual property boundaries, and brand truthfulness**: third-party client marks, real team photographs (`_astro/grafit-team.png`), Grafit client screenshots (`sanity.io`), and Grafit's proprietary hero stone render (`/images/new-home/hero/render-stone.jpg`) cannot be claimed or hotlinked as Pixvarse assets. Every visual slot was therefore **recreated locally with authentic original assets** aligned to Pixvarse's visual design system.

| Reference Category | Reference Asset Observed in Chrome | Observed Dimensions | Permission / Ownership Status | Pixvarse Local Replacement Asset(s) |
| :--- | :--- | :--- | :--- | :--- |
| **Hero 3D Crystal Sculpture** | `/images/new-home/hero/render-stone.jpg` drawn onto `<canvas class="nh-hero__render">` with diagonal light sweep & cyan/indigo rim reflections | `3200×1575` natural, `480×236` internal canvas scaled to viewport | Proprietary Grafit render — **not reused/hotlinked** | Procedural WebGL2 SDF 3-Crystal Obsidian Cluster (`src/components/home/HeroCrystalCanvas.tsx`) + [`hero-crystal-poster.svg`](file:///D:/Grafit-Local-Recreation/public/assets/images/hero-crystal-poster.svg) |
| **Hero Light Wash & Noise** | CSS radial glows + atmospheric grain overlays | Full-bleed viewport | CSS / SVG procedural recreation | [`hero-indigo-dither.svg`](file:///D:/Grafit-Local-Recreation/public/assets/images/hero-indigo-dither.svg), [`hero-magenta-dither.svg`](file:///D:/Grafit-Local-Recreation/public/assets/images/hero-magenta-dither.svg), subtle SVG noise overlay |
| **Brand Logo & Favicon** | Grafit SVG wordmark & icon | Vector SVG | Replaced completely with Pixvarse identity | [`pixvarse-mark.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/pixvarse-mark.svg), [`pixvarse-wordmark.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/pixvarse-wordmark.svg), [`src/app/icon.svg`](file:///D:/Grafit-Local-Recreation/src/app/icon.svg), [`pixvarse-og.svg`](file:///D:/Grafit-Local-Recreation/public/assets/images/pixvarse-og.svg) |
| **Logo Strip / Tech Stack Icons** | Third-party client SVGs (`{callstack}`, `viktor`, `clay`, `nexdata`, `voody`, `lumanu`, `metoro`, etc.) | Vector SVG monochrome marks (`w≈300`) | **Removed** (non-Pixvarse clients) — replaced by truthful monochrome capability stack SVGs | `public/assets/logos/tech/*.svg` (`wordpress`, `elementor`, `divi5`, `woocommerce`, `nextjs`, `react`, `laravel`, `typescript`, `tailwind`, `technical-seo`) — **10 monochrome vector SVGs** |
| **Core Ecosystem Badges** | Grafit CMS / Webflow / Framer ecosystem partner cards | `300×80` monochrome vector badges | Replaced with Pixvarse core delivery ecosystems | [`stack-wordpress.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/stack-wordpress.svg), [`stack-elementor-divi.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/stack-elementor-divi.svg), [`stack-woocommerce.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/stack-woocommerce.svg), [`stack-nextjs-laravel.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/stack-nextjs-laravel.svg) |
| **Service Bento Cards & Before/After** | `/images/new-home/services/revamp-after.png` + Webflow component cards | `755×780` raster UI previews | Custom vector UI / code-architecture mockups created locally | Custom SVG + DOM interactive previews in `WhoWeAreAndServices.tsx` (`WP Engine Core`, `Elementor`, `Divi 5`, `WooCommerce` component wireframe + audit diff UI) |
| **Architecture Showcases (Angled Mockups)** | Sanity CDN SaaS client screenshots (`cdn.sanity.io/images/...`) over purple gradient/halftone frames | `1200×750` responsive frames | **Removed** third-party client screenshots — replaced with Pixvarse Demo Showcases clearly labeled `DEMO SHOWCASE` | `public/assets/mockups/*.svg`: [`pixvarse-wordpress-corporate.svg`](file:///D:/Grafit-Local-Recreation/public/assets/mockups/pixvarse-wordpress-corporate.svg), [`pixvarse-elementor-divi.svg`](file:///D:/Grafit-Local-Recreation/public/assets/mockups/pixvarse-elementor-divi.svg), [`pixvarse-woocommerce-store.svg`](file:///D:/Grafit-Local-Recreation/public/assets/mockups/pixvarse-woocommerce-store.svg), [`pixvarse-saas-nextjs.svg`](file:///D:/Grafit-Local-Recreation/public/assets/mockups/pixvarse-saas-nextjs.svg), [`pixvarse-laravel-automation.svg`](file:///D:/Grafit-Local-Recreation/public/assets/mockups/pixvarse-laravel-automation.svg) |
| **Growth Engine Diagram** | Borderless 4-column halftone hairline grid (`DESIGN \| BUILD \| OPTIMIZE \| LEARN`) + smooth Bezier curve + center hub node | Full-width responsive architectural canvas | Recreated faithfully as crisp SVG + Tailwind responsive layout | Custom inline SVG diagram & floating engineering stage pills in `GrowthEngineSticky.tsx` (`DISCOVERY`, `WORDPRESS`, `APPLICATIONS`, `SEO & GROWTH`) wired to `PIXVARSE ENGINEERING SYSTEM` |
| **Why Us Orbital Halftone Sphere** | Dotted radial globe `<canvas>` (`175–569px`) + ambient orbital curve | Interactive `<canvas>` | Recreated cleanly with HTML5 2D stippled radial particle sphere | `StippledGlobeCanvas` in `WhyPixvarseSection.tsx` + monochrome blueprint cards |
| **Team / Founder Portrait** | `_astro/grafit-team.png` (`352×405`, plus small circular avatars) | Raster group photo | Removed Grafit staff photo — installed **Founder & CEO Juel Rahman** official portrait photograph | [`juel-rahman-founder.jpg`](file:///D:/Grafit-Local-Recreation/public/assets/images/juel-rahman-founder.jpg) (`287,791 B` active in `FounderSection.tsx`, `/about`, and `/contact`) |
| **Approach & Global Map Vectors** | 6 technical blueprint diagrams + studio location globe | Vector SVG (`~428–1382 bytes`) | Recreated in house | `public/assets/illustrations/approach-1.svg` through `approach-6.svg` + [`team-studio-map.svg`](file:///D:/Grafit-Local-Recreation/public/assets/illustrations/team-studio-map.svg) |
| **Blog & Service Cover Artwork** | Sanity editorial graphics & abstract technical grids | Vector SVG covers | Recreated locally with Pixvarse branding | `public/assets/blog/*.svg` (6 files) + `public/assets/services/ai-native-architecture.svg`, `design-system-grid.svg` |
| **Motion Reel Video** | Reference background motion clip | `.webm` loop | Local WebM motion clip generated in repo | [`motion-reel.webm`](file:///D:/Grafit-Local-Recreation/public/assets/videos/motion-reel.webm) (`244,841 bytes`) |

---

## 3. Complete Local Asset Inventory (`43` Files Verified on Disk)

All files stored inside `D:\Grafit-Local-Recreation\public\assets\` and actively wired into the Next.js build:

1. **Logos (`public/assets/logos/` — 16 files):**
   - Brand: `pixvarse-mark.svg` (`417 B`), `pixvarse-wordmark.svg` (`570 B`)
   - Ecosystem badges: `stack-wordpress.svg` (`640 B`), `stack-elementor-divi.svg` (`762 B`), `stack-woocommerce.svg` (`638 B`), `stack-nextjs-laravel.svg` (`606 B`)
   - Core stack marquee (`tech/`): `wordpress.svg` (`578 B`), `elementor.svg` (`603 B`), `divi5.svg` (`468 B`), `woocommerce.svg` (`631 B`), `nextjs.svg` (`557 B`), `react.svg` (`618 B`), `laravel.svg` (`469 B`), `typescript.svg` (`623 B`), `tailwind.svg` (`857 B`), `technical-seo.svg` (`566 B`)
2. **Showcase Mockups (`public/assets/mockups/` — 5 files):**
   - `pixvarse-wordpress-corporate.svg` (`2,863 B`)
   - `pixvarse-elementor-divi.svg` (`2,845 B`)
   - `pixvarse-woocommerce-store.svg` (`2,859 B`)
   - `pixvarse-saas-nextjs.svg` (`2,827 B`)
   - `pixvarse-laravel-automation.svg` (`2,862 B`)
3. **Images & Posters (`public/assets/images/` — 6 files):**
   - `juel-rahman-founder.jpg` (`287,791 B`) — official Founder & CEO portrait photograph
   - `founder-portrait.svg` (`2,517 B`) — vector fallback template
   - `pixvarse-og.svg` (`1,989 B`)
   - `hero-crystal-poster.svg` (`378 B`)
   - `hero-indigo-dither.svg` (`713 B`)
   - `hero-magenta-dither.svg` (`619 B`)
4. **Illustrations (`public/assets/illustrations/` — 7 files):**
   - `approach-1.svg` (`1,064 B`), `approach-2.svg` (`672 B`), `approach-3.svg` (`655 B`), `approach-4.svg` (`495 B`), `approach-5.svg` (`455 B`), `approach-6.svg` (`428 B`), `team-studio-map.svg` (`1,382 B`)
5. **Blog Covers (`public/assets/blog/` — 6 files):**
   - `b2b-webflow.svg` (`1,350 B`), `cro-growth.svg` (`1,341 B`), `migration-guide.svg` (`1,364 B`), `saas-agencies.svg` (`1,358 B`), `saas-pages.svg` (`1,348 B`), `webflow-design.svg` (`1,361 B`)
6. **Service Diagrams (`public/assets/services/` — 2 files):**
   - `ai-native-architecture.svg` (`2,068 B`), `design-system-grid.svg` (`1,327 B`)
7. **Video (`public/assets/videos/` — 1 file):**
   - `motion-reel.webm` (`244,841 B`)

---

## 4. External CDN & Residual Reference Check

- **Zero Grafit external requests:** Verified via Playwright network interception that `0` network requests hit `grafit.agency`, `website-files.com`, or `cdn.sanity.io`.
- **Zero emoji placeholders:** Verified custom SVG icons used throughout all UI chrome, service cards, navigation items, and diagrams.
- **Verified brand integrity:** Zero third-party fake client claims; all architectural showcase cards explicitly carry `DEMO SHOWCASE` framing while real identity centers exclusively on **Pixvarse**, **Founder & CEO Juel Rahman**, and **Dhaka, Bangladesh**.
