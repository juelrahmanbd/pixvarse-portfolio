# PIXVARSE — অফিসিয়াল ব্র্যান্ড আইকন অডিট ও প্রতিস্থাপন রিপোর্ট

**প্রজেক্ট:** Pixvarse Official Agency Website (`https://pixvarse.com/`)  
**রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`)

---

## ১. অডিটকৃত পেজ ও সেকশনসমূহ
সম্পূর্ণ ওয়েবসাইটের সকল ব্র্যান্ড লোগো ও টেকনোলজি আইকন পরীক্ষা করা হয়েছে:
- **হোমপেজ Hero Technology Stack Grid** (`src/components/home/HeroSection.tsx`)
- **Why Pixvarse Bento Section (Tile 5 ও Tile 6)** (`src/components/home/WhyPixvarseSection.tsx`)
- **Resources & Final CTA Light Strip** (`src/components/home/ResourcesAndCtaSection.tsx`)
- **Service & Solution Detail Templates** (`src/components/shared/ServiceSolutionTemplate.tsx`)
- **Global Header Mega Menu Showcase** (`src/components/layout/Header.tsx`)
- **Global Footer Engineering Capability Stack** (`src/components/layout/Footer.tsx`)
- **Contact Page Core Stack Strip** (`src/app/contact/page.tsx`)
- **WhatsApp CTA System** (`src/components/ui/WhatsAppButton.tsx`)
- **Static Tech SVG Assets** (`public/assets/logos/tech/*.svg`)

---

## ২. চিহ্নিত সমস্যা ও সমাধান
1. **হাতে আঁকা ও অসম্পূর্ণ SVG লোগো:** `public/assets/logos/tech/*.svg` ফাইলগুলোতে অফিসিয়াল `simple-icons` পাথের পরিবর্তে সাধারণ ভেক্টর এবং `#E4E4E7` রঙের টেক্সট SVG-এর ভেতরে হার্ডকোড করা ছিল, যার ফলে লাইট ব্যাকগ্রাউন্ডে (যেমন `ResourcesAndCtaSection`) লোগো অদৃশ্য বা অস্পষ্ট হতো।
2. **জেনেরিক Lucide আইকনের ব্যবহার:** `WhyPixvarseSection.tsx`-এর Tile 5-এ `WordPress`, `Divi 5` ও `Next.js`-এর জন্য অফিসিয়াল ব্র্যান্ড মার্কের বদলে জেনেরিক `Wrench`, `Layers`, ও `Code2` আইকন ব্যবহৃত হয়েছিল।
3. **অপটিক্যাল সাইজিং ও স্পেসিং:** প্রশস্ত wordmark (যেমন `WooCommerce`) এবং স্ট্যান্ডার্ড স্কয়ার আইকনগুলোর মধ্যে অপটিক্যাল ভারসাম্যের অভাব ছিল।

---

## ৩. অফিসিয়াল লাইব্রেরি, ব্র্যান্ড রঙ ও রিইউজেবল আর্কিটেকচার
- **অফিসিয়াল সোর্স:** `simple-icons` প্যাকেজ (`package.json`) ইনস্টল করে সেখান থেকে অফিসিয়াল ভেক্টর পাথ ও ব্র্যান্ড হেক্স কালার নেওয়া হয়েছে (`siWordpress`, `siElementor`, `siWoocommerce`, `siNextdotjs`, `siReact`, `siLaravel`, `siTypescript`, `siTailwindcss`, `siWhatsapp`, `siGithub`)।
- **Divi 5 ও Technical SEO:** `simple-icons`-এ অনুপস্থিত থাকায় `Divi 5`-এর জন্য অফিসিয়াল ভায়োলেট (`#9D6BFF` / `#7B42F6`) সহ পরিচ্ছন্ন `D` মনোগ্রাম এবং `Technical SEO`-এর জন্য `#34D399` / `#059669` প্রিসিশন গেজ মার্ক ব্যবহার করা হয়েছে।
- **রিইউজেবল সিস্টেম:** `src/components/ui/BrandIcon.tsx`-এ কেন্দ্রীয় `BRAND_REGISTRY`, `resolveBrandKey()`, `<BrandMark />` এবং `<BrandLockup />` তৈরি করা হয়েছে, যা `surface="dark" | "light"` অনুযায়ী আসল ব্র্যান্ড কালার ও WCAG কনট্রাস্ট বজায় রাখে। পাশাপাশি `public/assets/logos/tech/*.svg` ফাইলগুলোও অফিসিয়াল পাথ ও কালারে আপডেট করা হয়েছে।

---

## ৪. ভিজ্যুয়াল ও রেসপন্সিভ ভেরিফিকেশন
Chrome SwiftShader-এ `1440×900` এবং `390×844` ভিউপোর্টে স্ক্রিনশট নিয়ে যাচাই করা হয়েছে:
- `docs/visual-qa/deep-audit/v8-hero-tech-grid-1440.png`
- `docs/visual-qa/deep-audit/v8-hero-tech-grid-390.png` (`scrollWidth: 390, innerWidth: 390` — কোনো হরাইজন্টাল ওভারফ্লো নেই)
- `docs/visual-qa/deep-audit/v8-footer-tech-stack-1440.png`
- `docs/visual-qa/deep-audit/v8-contact-tech-stack-1440.png`

---

## ৫. বিল্ড ও QA ফলাফল
- `npm.cmd run typecheck` (`tsc --noEmit`): **পাস (0 এরর)**
- `npm.cmd run lint` (`eslint`): **পাস**
- `npm.cmd run build` (`next build`): **পাস (50/50 রাউট কম্পাইল্ড)**
- `npx.cmd playwright test --reporter=list`: **4 passed (1.2m)** — সব রাউটে জিরো কনসোল এরর, জিরো ব্রোকেন অ্যাসেট এবং ১০টি ভিউপোর্টে জিরো ওভারফ্লো।
