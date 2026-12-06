# Pixvarse Contact Page — CEO Identity Replacement Only Report

**Date:** 2026-12-06  
**Page:** `https://pixvarse.com/contact`  
**Repository:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`)

---

## 1. Exact File Modified
- `src/data/grafit/pages-core.json` (only the `/contact` route `mainHtml`)
- `docs/PIXVARSE-CONTACT-CEO-ONLY-UPDATE.md` (this report)

No other pages, components, layouts, headers, footers, navigation, or styles were modified.

---

## 2. Exact Authorized Changes Applied (`/contact`)
Restored the exact original Grafit Contact Page structure from `f6bd0f7:src/data/grafit/pages-core.json` and applied **only** the 3 authorized CEO identity changes on the left-side profile (`data-cv2-author="0"`):

1. **Old Founder Name Replaced:** `Fryderyk Wiatrowski` → `Juel Rahman`
2. **New Founder Image Path:** `/images/founder/juel-rahman.webp` (preserving original `width="49"`, `height="49"`, `class="size-[calc(1.5rem+0.25rem+1.3125rem)] shrink-0 object-cover"`, alignment, and layout)
3. **New Designation:** `Founder at Viktor.com` → `Founder & CEO, Pixvarse`

---

## 3. Preserved Original Sections & Layout Confirmation
- Original dark left-side panel (`.cv2-rail`) and background constellation preserved intact.
- Original headline (`"Future-proof your website with a dedicated growth team"`) and testimonial quote preserved intact.
- Original statistic card (`3× Higher organic traffic` / `150%` / `2×`) preserved intact.
- Original client navigation tabs (`Viktor.com`, `Callstack`, `EigenPal (YC)`) preserved intact.
- Original `"TRUSTED BY 150+ TECH MARKET LEADERS"` label and 4 client logos (`Viktor`, `Callstack`, `Clay`, `Twilio`) preserved intact.
- Original right-side contact form (`#contact-v2-form`), dropdowns, validation, submit button, and privacy policy link preserved intact.

---

## 4. Verification & Visual QA Results
- **`npx tsc --noEmit`:** 0 errors.
- **`npm run lint`:** 0 errors (1 `@next/next/no-css-tags` warning in `src/app/layout.tsx`).
- **`npm run build`:** Passed (`284/284` static pages).
- **Playwright Visual QA (`/contact` at Desktop `1440×900`, Tablet `768×1024`, Mobile `390×844`):**
  - HTTP `200` on all 3 viewports.
  - `hasJuel: true`, `hasDesignation: true`, `founderImgSrc: "/images/founder/juel-rahman.webp"`, `founderImgLoaded: true`.
  - `hasOriginalHeadline: true`, `hasOriginalTabs: true`, `hasOriginalLogos: true`, `hasForm: true`.
  - `brokenImgs: []`, `overflow: false` across Desktop, Tablet, and Mobile.
