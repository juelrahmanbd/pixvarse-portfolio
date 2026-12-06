# Pixvarse ব্র্যান্ড ট্রান্সফরমেশন, CEO প্রোফাইল ও প্রিমিয়াম ব্লগ লঞ্চ রিপোর্ট

**তারিখ:** ৬ ডিসেম্বর ২০২৬  
**প্রোজেক্ট:** `https://pixvarse.com/` (`git@github.com:juelrahmanbd/pixvarse-portfolio`, ব্রাঞ্চ: `main`)

---

## ১. অপসারিত ও পরিশোধিত Grafit ব্র্যান্ড রেফারেন্স (Phase 1 ও Phase 9)
- গ্লোবাল হেডার, ফুটার, লোগো, ফ্যাভিকন, পেজ টাইটেল, মেটাডেটা, Open Graph / Twitter কার্ড, JSON-LD স্কিমা, কুকি কনসেন্ট ব্যানার, এবং সক্রিয় সব পেজ (`pages-core.json`, `services.json`, `solutions.json`, `case-studies.json`, `projects.json`, `careers.json`) থেকে **Grafit / Grafit Agency / hello@grafit.agency / grafit.agency** ব্র্যান্ড রেফারেন্স পরিষ্কার করে **Pixvarse** (`contact@pixvarse.com`, `pixvarse.com`) স্থাপন করা হয়েছে।
- অডিটে পাওয়া ভাঙা ইন্টারনাল ব্লগ লিঙ্ক এবং `/case-studies/viktor-com`, `/cro`, `/webflow-development` লিঙ্কগুলো ঠিক করা হয়েছে।
- **কোডবেস ক্লাসিফিকেশন:**
  - *সক্রিয় ব্র্যান্ড প্রেজেন্টেশন:* **০টি** Grafit ব্র্যান্ড লিক (Playwright-এ ২৪টি রুটে `grafitLeaks: 0` যাচাইকৃত)।
  - *ঐতিহাসিক ব্যাকআপ:* `docs/archive/grafit-blog-backup/` (মালিকের অনুমোদনের আগ পর্যন্ত সংরক্ষিত)।
  - *অভ্যন্তরীণ অ্যাসেট পাথ:* `public/grafit/` ও `src/data/grafit/` (অ-ব্লগ পেজগুলোর মিডিয়া ও স্টাইল সাপোর্ট করার জন্য অভ্যন্তরীণ ফোল্ডার হিসেবে রাখা হয়েছে, ভিজিটরের কাছে প্রদর্শিত হয় না)।

---

## ২. হেডার, ফুটার, লোগো ও ফ্যাভিকন পরিবর্তন (Phase 1, 2, 3)
- **Pixvarse লোগো:** `src/components/brand/PixvarseLogo.tsx` এবং `shell.json`-এ হেক্সাগোনাল ক্রিস্টাল মার্ক + `PIXVARSE` ওয়ার্ডমার্ক যুক্ত করা হয়েছে; `src/app/globals.css`-এ `data-nav-solid="true"` লাইট পেজগুলোর (`/blog`, `/clients`, `/manifesto`, `/projects`) জন্য ডার্ক টেক্সট কন্ট্রাস্ট নিশ্চিত করা হয়েছে।
- **ফ্যাভিকন ও ম্যানিফেস্ট:** `public/favicon.svg`, `public/favicon.ico` (ও `src/app/favicon.ico`), `public/apple-touch-icon.png` (180×180), `public/icon-192.png`, `public/icon-512.png`, `public/manifest.webmanifest`, এবং `public/images/brand/pixvarse-og.png` (1200×630) তৈরি ও সংযুক্ত করা হয়েছে।
- **গ্লোবাল ফুটার (`src/components/brand/PixvarseFooter.tsx`):**
  - Grafit ফুটার সম্পূর্ণ অপসারণ করে নতুন Pixvarse ফুটার তৈরি করা হয়েছে।
  - অন্তর্ভুক্ত তথ্য: `PIXVARSE` লোগো, সংক্ষিপ্ত এজেন্সি পরিচিতি, বিদ্যমান সার্ভিস নেভিগেশন (`Design & Development`, `Growth & AI`), `Portfolio & Solutions`, `Company & Editorial`, এবং যাচাইকৃত কন্টাক্ট তথ্য (`contact@pixvarse.com`, `support@pixvarse.com`, WhatsApp `+8801304555973` -> `https://wa.me/8801304555973`, `Dhaka, Bangladesh`) ও কপিরাইট (`© 2026 Pixvarse. All rights reserved.`)। কোনো অনুমাননির্ভর সোশ্যাল মিডিয়া লিঙ্ক রাখা হয়নি।

---

## ৩. টাইটেল, মেটাডেটা ও টেকনিক্যাল SEO স্কিমা (Phase 1 ও Phase 9)
- `src/app/layout.tsx` ও `src/lib/grafit-data.ts`:
  - হোমপেজ টাইটেল: `Pixvarse — Digital Engineering, Software & AI Solutions`
  - হোমপেজ মেটা ডেসক্রিপশন: `Pixvarse is a technology and digital solutions agency building websites, software, SaaS products, AI-powered systems and digital experiences for ambitious businesses.`
  - `metadataBase: new URL("https://pixvarse.com")`, পেজ-নির্দিষ্ট `alternates.canonical`, `openGraph`, `twitter` মেটাডেটা, এবং JSON-LD `@graph` (`Organization`, `WebSite`, এবং `Person` — Juel Rahman)।
  - `src/app/sitemap.ts`-এ ২৮১টি বৈধ কন্টেন্ট রুট (পুরোনো Grafit ব্লগ রুট বাদ দিয়ে নতুন ৪টি ক্যাটাগরি ও ১০টি আর্টিকেল সহ) এবং `src/app/robots.ts` আপডেট করা হয়েছে।

---

## ৪. CEO / Founder প্রোফাইল বাস্তবায়ন (Phase 4)
- **কম্পোনেন্ট:** `src/components/brand/FounderProfileSection.tsx` (হোমপেজ `/`, `/clients`, `/manifesto`, ও ব্লগে যুক্ত)।
- **পরিচয়:** `Juel Rahman` — `Founder & CEO, Pixvarse` (`Dhaka, Bangladesh`)। কোনো কাল্পনিক ডিগ্রি, পুরস্কার বা ইতিহাস যোগ করা হয়নি।
- **আসল ফটোগ্রাফ:** মালিকের আপলোড করা আসল ছবিটি `public/images/founder/juel-rahman.jpg` পাথে সংরক্ষণ করে ব্যবহার করা হয়েছে। ভবিষ্যতে ছবি বদলাতে চাইলে কেবল `public/images/founder/juel-rahman.jpg` ফাইলটি প্রতিস্থাপন অথবা `src/data/brand.ts`-এ `PIXVARSE_BRAND.founder.image` পাথ আপডেট করলেই পুরো সাইটে (প্রোফাইল সেকশন, ব্লগ, লেখক কার্ড ও JSON-LD) আপডেট হয়ে যাবে।

---

## ৫. পুরোনো Grafit ব্লগ আর্কাইভ ও অপসারণ (Phase 5)
- ৬২টি পুরোনো Grafit ব্লগ আর্টিকেল ও ৭টি ক্যাটাগরি `docs/archive/grafit-blog-backup/`-এ (`blog-posts.json`, `blog-categories.json`) সংরক্ষণ করে সক্রিয় সাইট, নেভিগেশন ও সাইটম্যাপ থেকে অপসারণ করা হয়েছে।
- ইউআরএল মাইগ্রেশন পরিকল্পনা `docs/archive/grafit-blog-backup/BLOG-URL-MIGRATION-PLAN.md`-এ নথিভুক্ত করা হয়েছে (পুরোনো অপ্রাসঙ্গিক আর্টিকেলগুলো হোমপেজে রিডাইরেক্ট না করে `404` রাখা হয়েছে)।

---

## ৬. নতুন Pixvarse এডিটোরিয়াল ব্লগ, ৪টি ক্যাটাগরি ও ১০টি মৌলিক আর্টিকেল (Phase 6, 7, 8)
- **ডিজাইন ও ফিচার:** `src/components/blog/BlogIndexClient.tsx` ও `src/components/blog/BlogArticleView.tsx` — এডিটোরিয়াল হিরো, ফিচার্ড স্টোরি, লাইভ সার্চ, ক্যাটাগরি ফিল্টার, টপিক ট্যাগ, প্রতিটি আর্টিকেলের জন্য নিজস্ব ডিজাইন করা SVG কভার (`public/images/blog/*.svg`), স্টিকি Table of Contents, ব্র্যান্ডেড টেবিল/কলআউট, Copy/Share লিঙ্ক, Juel Rahman লেখক কার্ড, রিলেটেড আর্টিকেল, ব্রেডক্রাম্ব এবং `Article` + `BreadcrumbList` JSON-LD। (ফেক নিউজলেটার ব্যাকএন্ড রাখা হয়নি।)
- **৪টি ব্লগ ক্যাটাগরি (`src/data/blog/categories.ts`):**
  1. `Digital Architecture` (`/blog/category/digital-architecture`)
  2. `Software & SaaS` (`/blog/category/software-and-saas`)
  3. `AI & Automation` (`/blog/category/ai-and-automation`)
  4. `Design & Growth` (`/blog/category/design-and-growth`)

### ১০টি মৌলিক আর্টিকেল তালিকা (লেখক: Juel Rahman)
| ক্রম | টাইটেল | URL | ক্যাটাগরি | রিডিং টাইম / প্রাইমারি কীওয়ার্ড |
| :---: | :--- | :--- | :--- | :--- |
| ১ | Beyond Traditional Websites: How Modern Businesses Build Digital Experiences That Convert | `/blog/beyond-traditional-websites` | Design & Growth | ৭ মিনিট · `digital experiences that convert` |
| ২ | Custom WordPress vs Next.js: Choosing the Right Architecture for Your Business | `/blog/custom-wordpress-vs-nextjs` | Digital Architecture | ৮ মিনিট · `Custom WordPress vs Next.js` |
| ৩ | SaaS Product Development: From MVP Validation to a Scalable Digital Product | `/blog/saas-product-development-mvp-to-scale` | Software & SaaS | ৮ মিনিট · `SaaS product development` |
| ৪ | How AI Automation Is Transforming Modern Business Operations | `/blog/ai-automation-modern-business-operations` | AI & Automation | ৭ মিনিট · `AI automation in business operations` |
| ৫ | AI Agents vs Traditional Automation: What Businesses Actually Need | `/blog/ai-agents-vs-traditional-automation` | AI & Automation | ৭ মিনিট · `AI agents vs traditional automation` |
| ৬ | Building Scalable Web Applications: Architecture, Performance and Security | `/blog/building-scalable-web-applications` | Software & SaaS | ৮ মিনিট · `building scalable web applications` |
| ৭ | E-commerce Development: Creating Shopping Experiences That Drive Growth | `/blog/ecommerce-development-growth-experiences` | Digital Architecture | ৭ মিনিট · `e-commerce development` |
| ৮ | Core Web Vitals and Technical SEO: Building Websites That Perform | `/blog/core-web-vitals-and-technical-seo` | Digital Architecture | ৮ মিনিট · `Core Web Vitals and Technical SEO` |
| ৯ | UI/UX Design Systems: Creating Consistent and Scalable Digital Products | `/blog/ui-ux-design-systems-scalable-products` | Design & Growth | ৭ মিনিট · `UI/UX design systems` |
| ১০ | Choosing a Technology Partner: What Businesses Should Evaluate Before Starting a Digital Project | `/blog/choosing-a-technology-partner` | Design & Growth | ৭ মিনিট · `choosing a technology partner` |

---

## ৭. QA, বিল্ড, GitHub ও Hostinger ডিপ্লয়মেন্ট স্ট্যাটাস (Phase 10)
- **`npx tsc --noEmit`:** ০টি এরর।
- **`npm run lint`:** ০টি এরর (১টি `@next/next/no-css-tags` ওয়ার্নিং `src/app/layout.tsx`-এ)।
- **`npm run build`:** সফল! মোট **২৮৩/২৮৩** স্ট্যাটিক পেজ তৈরি হয়েছে।
- **Playwright Chromium QA (২৪টি রুট — `/`, `/blog`, ৪টি ক্যাটাগরি, ১০টি আর্টিকেল, `/clients`, `/manifesto`, `/contact`, `/privacy-policy`, `/gdpr`, `/services/website-development`, `/case-studies/viktor`, `/projects/grid`):**
  - ০টি ইস্যু, ০টি 404, ০টি ব্রোকেন ইমেজ, ০টি Grafit ব্র্যান্ড লিক (`grafitLeaks: 0`), এবং ডেস্কটপ/ট্যাবলেট/মোবাইল (`1440×900`, `768×1024`, `390×844`)-এ `overflow: false`।
- **GitHub পুশ:** কমিট করে `origin/main`-এ পুশ করা হয়েছে (ফোর্স-পুশ ছাড়া)।
- **Hostinger ডিপ্লয়মেন্ট স্ট্যাটাস:** Hostinger-এ GitHub `main` থেকে অটো/ম্যানুয়াল ডিপ্লয়মেন্ট সম্পন্ন হওয়ার পর লাইভ `https://pixvarse.com/` যাচাই করতে হবে।
- **অবশিষ্ট কাজ (পরবর্তী ধাপ):** মালিকের অনুমোদন সাপেক্ষে অ-ব্লগ সার্ভিস, কেস স্টাডি ও প্রোজেক্ট পেজগুলোর কনটেন্ট এবং কন্টাক্ট ফর্ম ব্যাকএন্ড Pixvarse-এর আসল পোর্টফোলিও অনুযায়ী চূড়ান্ত করা।
