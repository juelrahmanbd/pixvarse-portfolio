# Grafit Agency — High-Fidelity Local Frontend Recreation

Local frontend engineering and design research recreation of `https://www.grafit.agency/`, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, and **Playwright**.

> **Scope & Compliance Notice:** This codebase runs strictly on `http://localhost:3000` for local research and UI/UX engineering. It includes zero external tracking, zero live form transmission, and original/authorized replacement assets stored locally under `public/assets/`.

## Quick Start

- **Local Development Mode:** Double-click `START_LOCAL_SITE.bat` or run:
  ```powershell
  cd D:\Grafit-Local-Recreation
  npm.cmd run dev:local
  ```
- **Local Production Mode:** Double-click `START_PRODUCTION_SITE.bat` or run:
  ```powershell
  cd D:\Grafit-Local-Recreation
  npm.cmd run build
  npm.cmd run start:local
  ```
- **Cloud / Hostinger Production Mode:**
  ```bash
  npm install && npm run build
  npm run start -- -p $PORT
  ```
- **Quality Checks & E2E Tests:**
  ```powershell
  npm.cmd run typecheck
  npm.cmd run lint
  npx.cmd playwright test
  ```

## Architecture

- `src/app/` — Next.js App Router pages covering all discovered public templates (`/`, `/services/*`, `/solutions/*`, `/case-studies/*`, `/projects/*`, `/clients`, `/careers/*`, `/manifesto`, `/contact`, `/blog/*`, `/partners`, `/fundraising`, `/saas-showcase/*`, `/privacy-policy`, `/gdpr`)
- `src/components/layout/` — Adaptive `Header` with 4 multi-column mega menus + mobile drawer, `Footer`, and `CookieConsent` modal
- `src/components/home/` — Interactive `HeroCrystalCanvas`, `WhoWeAreAndServices` (interactive Before/After slider & CRO toggles), `SuccessStoriesSection`, `GrowthEngineSticky`, `TestimonialsSection`, `WhyGrafitSection`, `OurApproachSection`, and `ResourcesAndCtaSection`
- `src/components/shared/` — `ServiceSolutionTemplate` and `LocalVideoPlayer`
- `src/data/` — Editable typed TypeScript content layer (`navigation.ts`, `homepage.ts`, `services.ts`, `work.ts`, `company.ts`, `resources.ts`)
- `public/assets/` — Locally hosted SVG logos, geometric illustrations, hero posters, and local `.webm` motion reel
- `docs/` — Route inventory, design system, asset inventory, animation inventory, QA test reports, visual comparison report, and final delivery report
