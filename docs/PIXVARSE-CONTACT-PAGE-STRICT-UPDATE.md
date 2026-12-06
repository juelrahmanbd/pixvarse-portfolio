# Pixvarse Contact Page — Strict Design Preservation & CEO Identity Verification

## 1. Scope & Objective

Per the owner's strict instructions for `https://pixvarse.com/contact` (`src/app/contact/page.tsx` and `src/data/grafit/pages-core.json['/contact']`):

1. Preserve the original Grafit Contact Page design and layout (`https://www.grafit.agency/contact`) exactly.
2. Replace only the founder/CEO identity in the left-side testimonial rail (`data-cv2-author="0"`):
   - **Name:** `Juel Rahman`
   - **Portrait:** `/images/founder/juel-rahman.webp`
   - **Designation:** `Founder & CEO, Pixvarse`
3. Correct any newly introduced basic/inconsistent lower CTA on `/contact` **only if present**, reusing the existing Pixvarse CTA design system.
4. Make **no** unauthorized changes to any other elements, sections, pages, header, footer, or navigation.

---

## 2. Verification Findings

### 2.1 CEO Identity on `/contact`
Verified in `src/data/grafit/pages-core.json` (key `"/contact"`, `data-cv2-author="0"`, originally committed in `713f839`):
- **Image source:** `/images/founder/juel-rahman.webp` (`646x646`, `alt="Juel Rahman — Founder &amp; CEO, Pixvarse"`)
- **Name:** `Juel Rahman`
- **Designation:** `Founder & CEO, Pixvarse`

### 2.2 Lower CTA Audit on `/contact` vs. Grafit Reference
- Live inspection of `https://www.grafit.agency/contact` confirms the reference Contact Page ends immediately after `</aside> </div>` with **no** lower CTA section below the split-screen container.
- Inspection of `src/app/contact/page.tsx` and `src/data/grafit/pages-core.json['/contact']` confirms `/contact` likewise ends immediately after `</aside> </div>` and contains **no** lower CTA, **no** phone-number CTA (`01304555973`), and **no** WordPress promotional copy.
- **Note on CTA location:** The `"Pixvarse · Dhaka, Bangladesh / Ready to build or modernize your WordPress platform? / Reach out directly via support@pixvarse.com or 01304555973"` block exists in `src/app/services/wordpress-development/page.tsx` (lines 346–375), **not** on `/contact`. Per strict scope rules prohibiting modifications to other pages, `src/app/services/wordpress-development/page.tsx` was left untouched.
- **Existing Pixvarse CTA Design System Reference:** On pages that do include a lower CTA (such as `src/data/grafit/pages-core.json['/']`), the existing reusable CTA pattern uses the dark section with status dot (`Available for Q1`), `text-h1 font-normal` headline (`"Ready to power up your growth?"`), muted description (`text-light-500`), and `btn-wrap` button linking to `/contact`. Because `/contact` itself has no lower CTA in the original Grafit design, no lower CTA was added to `/contact`.

### 2.3 Preserved Elements on `/contact`
All original Grafit Contact Page elements remain intact:
- Split-screen dark left panel + light right panel (`contact-v2`)
- Headline: `"Future-proof your website with a dedicated growth team"`
- Testimonial quote, `3x Higher organic traffic` metric card, and client tabs (`Viktor.com`, `Callstack`, `EigenPal (YC)`)
- Client logo strip (`viktor`, `{callstack}`, `clay`, `twilio`)
- `"Let's talk growth"` form fields, dropdowns, and `"Book a call"` submit button

---

## 3. Build & Visual QA Verification

### 3.1 Static Checks & Production Build
- `npx.cmd tsc --noEmit` — **Passed** (exit code `0`)
- `npm.cmd run lint` — **Passed** (`0` errors, `1` pre-existing warning in `src/app/layout.tsx`)
- `npm.cmd run build` — **Passed** (`284/284` static pages generated, including `/contact`)

### 3.2 Playwright Chromium Visual QA (`http://127.0.0.1:3099/contact`)
Tested across three viewports on the built production server:

| Viewport | Dimensions | `brokenCount` | `founderImgLoaded` | `author0Text` | `hasForm` | `hasOverflow` | `hasPhone` / `hasWpPromo` | `consoleErrors` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Desktop | `1440x900` | `0` / `9` | `true` (`646x646`) | `Juel Rahman Founder & CEO, Pixvarse` | `true` | `false` (`1440`) | `false` / `false` | `0` |
| Tablet | `768x1024` | `0` / `9` | `true` (`646x646`) | `Juel Rahman Founder & CEO, Pixvarse` | `true` | `false` (`768`) | `false` / `false` | `0` |
| Mobile | `390x844` | `0` / `9` | `true` (`646x646`) | `Juel Rahman Founder & CEO, Pixvarse` | `true` | `false` (`390`) | `false` / `false` | `0` |

Visual screenshot inspection confirmed clean rendering on Desktop, Tablet, and Mobile with no layout shifts or broken assets.
