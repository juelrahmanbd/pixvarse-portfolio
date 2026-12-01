# Pixvarse Brand Asset Inventory

All runtime assets are locally served under `public/assets/` with zero external hotlinking or unauthorized third-party client logos.

## 1. Brand Identity, Favicon & Founder Portrait Slots

| File | Purpose | Replacement Notes |
|---|---|---|
| [`src/app/icon.svg`](file:///D:/Grafit-Local-Recreation/src/app/icon.svg) | Browser favicon (dual-hex emblem on `#171719`) | Matches Pixvarse brand geometry |
| [`public/assets/logos/pixvarse-mark.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/pixvarse-mark.svg) | Compact Pixvarse hexagonal icon mark | Editable inline SVG |
| [`public/assets/logos/pixvarse-wordmark.svg`](file:///D:/Grafit-Local-Recreation/public/assets/logos/pixvarse-wordmark.svg) | Full Pixvarse hexagon + wordmark for Schema & brand usage | Swap directly when final logo artwork is provided |
| [`public/assets/images/founder-portrait.svg`](file:///D:/Grafit-Local-Recreation/public/assets/images/founder-portrait.svg) | **Founder Portrait Placeholder** for Juel Rahman (`480×600`) | Replace by dropping personal photo in `public/assets/images/` and updating `portraitSrc` in [`src/data/brand.ts`](file:///D:/Grafit-Local-Recreation/src/data/brand.ts) |
| [`public/assets/images/pixvarse-og.svg`](file:///D:/Grafit-Local-Recreation/public/assets/images/pixvarse-og.svg) | Open Graph & Twitter preview card (`1200×630`) | Cleanly branded for `pixvarse.com` |

## 2. Core Technology Stack Wordmarks (`public/assets/logos/tech/` & `logos/`)

- `tech/wordpress.svg`, `tech/elementor.svg`, `tech/divi5.svg`, `tech/woocommerce.svg`, `tech/nextjs.svg`, `tech/react.svg`, `tech/laravel.svg`, `tech/typescript.svg`, `tech/tailwind.svg`, `tech/technical-seo.svg`
- `stack-wordpress.svg`, `stack-elementor-divi.svg`, `stack-woocommerce.svg`, `stack-nextjs-laravel.svg`

## 3. Architecture Showcases, Diagrams & Media

- **Mockup Previews (`public/assets/mockups/`):** `pixvarse-wordpress-corporate.svg`, `pixvarse-elementor-divi.svg`, `pixvarse-woocommerce-store.svg`, `pixvarse-saas-nextjs.svg`, `pixvarse-laravel-automation.svg`
- **Service & Approach Diagrams:** `public/assets/services/*.svg`, `public/assets/illustrations/approach-{1..6}.svg`, `public/assets/illustrations/team-studio-map.svg`
- **Guides & Local Motion:** `public/assets/blog/*.svg`, `public/assets/videos/motion-reel.webm`

## 4. Removed Grafit-Specific Assets

All previous third-party client wordmarks (`public/assets/logos/clients/*`), Grafit marks (`grafit-wordmark.svg`, `grafit-mark.svg`, `partner-*.svg`), and Grafit client mockups (`case-callstack.svg`, `case-viktor.svg`, `case-gentrace.svg`, `case-jace-ai.svg`, `case-icproject.svg`) were permanently removed from `public/assets/`.
