# Reference Browser Audit — Grafit Agency (`https://www.grafit.agency/`)

## 1. Live Reconnaissance Summary

- **Reference URL:** `https://www.grafit.agency/`
- **Local Recreation:** `http://localhost:3000` (`D:\Grafit-Local-Recreation`)
- **Sitemap Inventory Inspected:** `sitemap.xml` (`324` URLs across `15` route groups)
- **Live Browser Pages & States Captured:** `19` representative pages, `4` header mega menus, and `9` desktop scroll sections captured in [`docs/visual-qa/`](file:///D:/Grafit-Local-Recreation/docs/visual-qa/).

---

## 2. Homepage Section-by-Section Architecture

| # | Section | Visual Theme | Reference Screenshot | Local Component |
|---|---|---|---|---|
| 1 | Sticky Header + 4 Mega Menus | Crisp light floating pill/bar (desktop 72px, mobile square `+` drawer toggle) | `ref-mega-menu-services.png`, `ref-mega-work.png`, `ref-mega-company.png`, `ref-mega-resources.png` | [`Header.tsx`](file:///D:/Grafit-Local-Recreation/src/components/layout/Header.tsx) |
| 2 | Hero 3D Crystal Mountain + Floating Service Pills | Dark `#171719` canvas, `480×236` Bayer-dithered crystal/mountain canvas (`1084×533` max stage), `Websites` / `Growth & CRO` / `Ads & landings` cycling pills, `72px` headline | `ref-home-hero-clean-1440.png`, `ref-home-hero-clean-390.png` | [`HeroSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/HeroSection.tsx), [`HeroCrystalCanvas.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/HeroCrystalCanvas.tsx) |
| 3 | Trusted By Market Leaders Grid | 6-column desktop / 2-column mobile-tablet grid (`TRUSTED BY MARKET LEADERS` spanning 2 columns on desktop) | `ref-home-hero-clean-1440.png` | [`HeroSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/HeroSection.tsx) |
| 4 | Who We Are + 3-Card Services Bento | Light `#fafafa` canvas, inline boxed solution links (`AI-native website`, `CRO tests`, `ads + landings`), 3 interactive preview cards (`Website revamp`, `Growth & CRO`, `Ads & landing pages`) | `ref-sec-services.png` | [`WhoWeAreAndServices.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/WhoWeAreAndServices.tsx) |
| 5 | Work That Moved The Numbers | 3 showcase cards (`+75% sales-form conversion.`, `50 ads. Two weeks.`, `+176% more conversions.`) | `ref-sec-stories.png` | [`SuccessStoriesSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/SuccessStoriesSection.tsx) |
| 6 | Growth Engine Sticky Section | Sticky narrative progression with icon-prefixed feature points | `ref-sec-engine-1.png` | [`GrowthEngineSticky.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/GrowthEngineSticky.tsx) |
| 7 | Testimonials Interactive Switcher | Dark `#171719` architectural grid with 4 corner crosshairs, indigo active bar, and bottom spline chart | `ref-sec-testimonials.png` | [`TestimonialsSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/TestimonialsSection.tsx) |
| 8 | Why Grafit Bento Matrix | Dark metrics grid (`+176%`, `150+`, `$500M+`, `3 Official Platform Partners`, client logo strip) | `ref-sec-why.png` | [`WhyGrafitSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/WhyGrafitSection.tsx) |
| 9 | Our Approach Interactive Tabs | Top-border active tabs with icons and strategy illustrations | `ref-sec-approach.png` | [`OurApproachSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/OurApproachSection.tsx) |
| 10 | Resources Grid + Dark CTA + Footer | Blog/Case Studies/Fundings cards, `Available for Q4` CTA band, 5-column footer with 10-ray starburst mark | `ref-sec-resources.png`, `ref-sec-cta-footer.png` | [`ResourcesAndCtaSection.tsx`](file:///D:/Grafit-Local-Recreation/src/components/home/ResourcesAndCtaSection.tsx), [`Footer.tsx`](file:///D:/Grafit-Local-Recreation/src/components/layout/Footer.tsx) |

---

## 3. Page & Template Route Coverage

- **Home:** `/`
- **Services Directory & Templates (11 SSG routes):** `/services`, `/services/[slug]`
- **Solutions Directory & Templates (3 SSG routes):** `/solutions`, `/solutions/[slug]` (`ai-native-website`, `growth-cro`, `ads`)
- **Work & Case Studies:** `/case-studies`, `/case-studies/[slug]` (5 SSG routes), `/projects`, `/projects/[slug]` (13 SSG routes), `/clients`
- **Company:** `/manifesto`, `/careers`, `/careers/[slug]`, `/contact`
- **Resources & Growth:** `/blog`, `/blog/[slug]`, `/partners`, `/fundraising`, `/saas-showcase`, `/saas-showcase/[slug]`
- **Legal & Metadata:** `/privacy-policy`, `/gdpr`, `/robots.txt`, `/sitemap.xml`, `/icon.svg`
