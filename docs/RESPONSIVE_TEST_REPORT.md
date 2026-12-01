# Responsive Test Report

Tested via Playwright (`tests/grafit-qa.spec.ts`) across all **10 required viewport widths** on representative page templates (`/`, `/services/web-design`, `/case-studies`, `/contact`, `/saas-showcase`).

| Viewport Width | Category | Horizontal Overflow | Header / Navigation | Layout Status |
|---|---|---|---|---|
| `360px` | Small Mobile | None (`0px` overflow) | Mobile drawer toggle | Passed |
| `375px` | Standard Mobile | None (`0px` overflow) | Mobile drawer toggle | Passed |
| `390px` | Modern Mobile | None (`0px` overflow) | Mobile drawer verified (`ref` & `local` PNGs) | Passed |
| `430px` | Large Mobile | None (`0px` overflow) | Mobile drawer toggle | Passed |
| `768px` | Tablet Portrait | None (`0px` overflow) | Mobile/tablet drawer | Passed |
| `1024px` | Tablet Landscape / Small Desktop | None (`0px` overflow) | Desktop mega menus | Passed |
| `1280px` | Laptop | None (`0px` overflow) | Desktop mega menus | Passed |
| `1440px` | Desktop Reference | None (`0px` overflow) | Desktop mega menus | Passed |
| `1920px` | Full HD Desktop | None (`0px` overflow) | Centered `1440px` shell | Passed |
| `2560px` | Ultrawide Desktop | None (`0px` overflow) | Centered `1440px` shell | Passed |

## Issues Found & Fixed During Responsive QA
- On `/contact`, the bottom-right `CookieConsent` banner originally overlapped the `Book a call` submit button in the right light panel; resolved by anchoring the consent card to `bottom-4 left-4` when on `/contact`.
