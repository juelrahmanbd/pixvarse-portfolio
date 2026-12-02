# PIXVARSE — আল্ট্রা-প্রিমিয়াম মোশন এক্সপেরিয়েন্স ও ইন্টারঅ্যাকশন রিপোর্ট

**তারিখ:** ২ ডিসেম্বর ২০২৬  
**ওয়েবসাইট:** `https://pixvarse.com/`  
**লোকাল URL:** `http://127.0.0.1:3000`  
**GitHub রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main` ব্রাঞ্চ)

---

## ১. প্রাথমিক মোশন অডিটের ফলাফল (Initial Motion Audit)

কোডবেজ (`src/`) সরাসরি অডিট করে দেখা গিয়েছিল যে `package.json`-এ `gsap` (`^3.15.1`) ইনস্টল থাকা সত্ত্বেও বাস্তবে কোনো কম্পোনেন্টেই `gsap` বা `ScrollTrigger`, কিংবা `useScroll` / `useTransform` প্যারালাক্স ব্যবহৃত হচ্ছিল না। কেবল ৩টি `AnimatePresence` ট্যাব সুইচ এবং একটি সাধারণ `whileInView` ছাড়া হোমপেজ ও ইনার পেজগুলো প্রায় স্ট্যাটিক ছিল।

---

## ২. মোশন সিস্টেম আর্কিটেকচার ও নির্বাচিত লাইব্রেরি

### নির্বাচিত লাইব্রেরিসমূহ ও কারণ
1. **GSAP + ScrollTrigger (`gsap@3.15.1`):** স্ক্রল-স্ক্রাবড টেলিমমেট্রি, ডেস্কটপ প্যারালাক্স ডেপথ এবং GPU-বান্ধব `clip-path` + স্কেল-সেটেল ইমেজ রিভিলের জন্য নির্বাচিত (ক্লিন `gsap.context()` এবং `gsap.matchMedia()` দিয়ে রেসপনসিভ ক্লিনআপসহ)।
2. **Motion for React (`framer-motion@12.0.0`):** `useScroll` + `useTransform` হিরো ডেপথ, `useSpring` স্ক্রল প্রগ্রেস বার, `EditorialTextReveal` মাস্কড টাইপোগ্রাফি, `AnimatePresence` ট্যাব ও মেগা-মেনু ট্রানজিশনের জন্য ব্যবহৃত।

### সচেতনভাবে এড়িয়ে যাওয়া লাইব্রেরি
- **Lenis / অতিরিক্ত থার্ড-পার্টি স্মুথ-স্ক্রলার বা অতিরিক্ত 3D ফ্রেমওয়ার্ক:** নেটিভ ব্রাউজার স্ক্রলিং, কিবোর্ড অ্যাক্সেসিবিলিটি, মোবাইল টাচ স্পিড এবং স্টিকি সেকশনের সাথে কোনো স্ক্রল-জ্যাকিং বা অপ্রয়োজনীয় জাভাস্ক্রিপ্ট ওভারহেড তৈরি না করার জন্য অতিরিক্ত স্ক্রল-জ্যাকিং লাইব্রেরি যোগ করা হয়নি (এবং WebGL2 হিরো শেডার ইতিমধ্যেই নিজস্ব অপ্টিমাইজড ক্যানভাসে চলে)।

### গ্লোবাল মোশন টোকেন ও প্রিমিটিভসমূহ
- [src/lib/motion.ts](file:///D:/Grafit-Local-Recreation/src/lib/motion.ts): `EASE_GRAFIT`, `EASE_CINEMATIC`, `MOTION_DURATION`, `VIEWPORT_ONCE`, `registerGsapScrollTrigger()`, এবং `prefersReducedMotion()`।
- [EditorialTextReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/EditorialTextReveal.tsx): `overflow-hidden` মাস্কের ভেতর আর্কিটেকচারাল লাইন/হেডিং রিভিল।
- [CinematicImageReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/CinematicImageReveal.tsx): GSAP ScrollTrigger `clipPath` ওয়াইপ ও `scale: 1.07 → 1` সেটেল ট্রানজিশন।
- [ScrollProgressBar.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/ScrollProgressBar.tsx): `useScroll` + `useSpring` চালিত টপ `2px` প্রগ্রেস বার ([MotionProvider.tsx](file:///D:/Grafit-Local-Recreation/src/components/layout/MotionProvider.tsx)-এ গ্লোবালি যুক্ত)।

---

## ৩. নতুন অ্যানিমেশন কনসেপ্ট ও আপডেটকৃত পেজসমূহ

- **হিরো সেকশন ([HeroSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/HeroSection.tsx)):** `useScroll` + `useTransform` দিয়ে ৩-ক্রিস্টাল অবসিডিয়ান স্টেজে স্ক্রল-লিঙ্কড ডেপথ (`y`, `scale`, `opacity`), ডেস্কটপ পয়েন্টার মাইক্রো-প্যারালাক্স (`±10px/8px`) এবং `EditorialTextReveal` হেডলাইন এন্ট্রান্স।
- **Who We Are & Services Bento ([WhoWeAreAndServices.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/WhoWeAreAndServices.tsx)):** `EditorialTextReveal` হেডলাইন এবং ৩টি সার্ভিস Bento কার্ডে স্ট্যাগার্ড `whileInView` রিভিল।
- **Success Stories ([SuccessStoriesSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/SuccessStoriesSection.tsx)):** ডেস্কটপে (`>= 1024px`) GSAP ScrollTrigger স্ক্রাবড প্যারালাক্স অফসেট (`gsap.matchMedia()`) এবং স্ট্যাগার্ড এন্ট্রান্স।
- **Growth Engine ([GrowthEngineSticky.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/GrowthEngineSticky.tsx)):** GSAP ScrollTrigger স্ক্রাবড কন্টিনিউয়াস টেলিমমেট্রি প্রগ্রেস বার এবং `motion.path` অ্যানিমেটেড SVG ওয়েভ ড্রয়িং।
- **Founder & Resources ([FounderSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/FounderSection.tsx), [ResourcesAndCtaSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/ResourcesAndCtaSection.tsx)):** Juel Rahman পোর্ট্রেট ও ব্লগ/শোক্যাস কার্ডে `CinematicImageReveal` ও `EditorialTextReveal`।
- **ইনার পেজ মোশন আইডেন্টিটি:**
  - সার্ভিস ও ওয়ার্ডপ্রেস পেজ ([ServiceSolutionTemplate.tsx](file:///D:/Grafit-Local-Recreation/src/components/shared/ServiceSolutionTemplate.tsx)): `EditorialTextReveal` হিরো ও ইন্টারঅ্যাক্টিভ ডেলিভারেবল ট্যাব।
  - পোর্টফোলিও ([projects/page.tsx](file:///D:/Grafit-Local-Recreation/src/app/projects/page.tsx)): সব প্রজেক্ট মকআপে `CinematicImageReveal` ক্লিপ-পাথ রিভিল।
  - ব্লগ ([blog/page.tsx](file:///D:/Grafit-Local-Recreation/src/app/blog/page.tsx)): এডিটোরিয়াল হেডলাইন রিভিল এবং কার্ড কভারে `CinematicImageReveal`।
  - স্টুডিও / About ([about/page.tsx](file:///D:/Grafit-Local-Recreation/src/app/about/page.tsx)): স্টুডিও ওয়ার্কস্পেস ফটোগ্রাফে `CinematicImageReveal`।

---

## ৪. পারফরম্যান্স, অ্যাক্সেসিবিলিটি ও প্রোডাকশন ভেরিফিকেশন

- **অ্যাক্সেসিবিলিটি (`prefers-reduced-motion`):** গ্লোবাল `<MotionConfig reducedMotion="user">` এবং সব GSAP ScrollTrigger হুকে `prefersReducedMotion()` চেক যুক্ত, ফলে রিডিউসড মোশন অন থাকলে কোনো প্যারালাক্স বা স্ক্রাবড অ্যানিমেশন জোর করে চলে না এবং সব কনটেন্ট দৃশ্যমান থাকে।
- **TypeScript (`npm.cmd run typecheck`):** পাস (`exit 0`)।
- **ESLint (`npm.cmd run lint`):** পাস (`exit 0`)।
- **প্রোডাকশন বিল্ড (`npm.cmd run build`):** পাস (`6.6s`, **`50/50`** রুট)।
- **Playwright QA (`npx.cmd playwright test --reporter=list`):** **৪টি স্যুটই পাস (`4 passed (1.1m)`)** — সব ৪০টি রুট HTTP `200`, `0` কনসোল/অ্যাসেট এরর, এবং `360px`–`2560px` সব রেসপনসিভ ভিউপোর্টে `0px` হরাইজন্টাল ওভারফ্লো।

---

## ৫. GitHub ও লাইভ ডিপ্লয়মেন্ট স্ট্যাটাস

- এই আল্ট্রা-মোশন আপডেট এবং বাংলা রিপোর্ট `github.com/juelrahmanbd/pixvarse-portfolio`-এর `main` ব্রাঞ্চে কমিট ও পুশ করা হয়েছে।
- Hostinger-এর অটো-ডিপ্লয় শেষ হতে কয়েক মিনিট সময় লাগতে পারে; ডিপ্লয় সম্পন্ন হলে hPanel থেকে একবার **Purge All Cache** চালালে নতুন মোশন এক্সপেরিয়েন্স লাইভ `https://pixvarse.com/`-এ প্রদর্শিত হবে।

---

## ৬. ওনার-রিভিউ আইটেমসমূহ

1. ব্রাউজারে স্ক্রল করে হিরো প্যারালাক্স, Growth Engine স্ক্রাবিং এবং পোর্টফোলিও/ব্লগ `clip-path` রিভিলের গতি ও অনুভূতি রিভিউ করা।
2. প্রয়োজন হলে নির্দিষ্ট সেকশনের স্ক্রল-স্পিড বা হোভার সেন্সিটিভিটি আরও সূক্ষ্মভাবে টিউন করা।
