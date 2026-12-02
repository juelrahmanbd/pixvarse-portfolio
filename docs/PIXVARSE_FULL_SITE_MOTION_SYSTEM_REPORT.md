# PIXVARSE — ফুল-সাইট সিনেম্যাটিক স্ক্রল, কনটেন্ট রিভিল ও অসীম ব্যাকগ্রাউন্ড মোশন সিস্টেম রিপোর্ট

**তারিখ:** ২ ডিসেম্বর ২০২৬  
**ওয়েবসাইট:** `https://pixvarse.com/`  
**লোকাল সার্ভার:** `http://127.0.0.1:3000`  
**GitHub রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main` ব্রাঞ্চ)

---

## ১. রেফারেন্স মোশন পর্যবেক্ষণ (Reference Motion Observations)

`https://www.grafit.agency/` ব্রাউজারে স্ক্রল ও ইন্টারঅ্যাক্ট করে দেখা গেছে যে প্রিমিয়াম অনুভূতি কেবল একটি ফ্রেমওয়ার্ক বা জেনেরিক fade-up দিয়ে তৈরি হয় না; বরং:
1. হিরো থেকে পরবর্তী সেকশনে স্ক্রল-লিঙ্কড ডেপথ ট্রানজিশন,
2. পরিমিত ও মাস্কড এডিটোরিয়াল টাইপোগ্রাফি রিভিল,
3. টেকনিক্যাল গ্রিড ও অ্যাম্বিয়েন্ট হ্যালোর নিরবচ্ছিন্ন সূক্ষ্ম ব্যাকগ্রাউন্ড মুভমেন্ট, এবং
4. স্টিকি সিস্টেম ও কনটেন্ট কার্ডের সুশৃঙ্খল হারার্কিক্যাল এন্ট্রান্স একসাথে কাজ করে।

---

## ২. মোশন সিস্টেম আর্কিটেকচার ও টেক্সট/কনটেন্ট-বক্স অ্যানিমেশন

- **ইউনিফাইড মোশন টোকেন ও হেল্পার ([src/lib/motion.ts](file:///D:/Grafit-Local-Recreation/src/lib/motion.ts)):** `EASE_CINEMATIC`, `EASE_GRAFIT`, `MOTION_DURATION`, `VIEWPORT_ONCE`, `registerGsapScrollTrigger()`, এবং `prefersReducedMotion()`।
- **গ্লোবাল স্ক্রল টেলিমমেট্রি ও রিডিউসড-মোশন প্রোভাইডার ([MotionProvider.tsx](file:///D:/Grafit-Local-Recreation/src/components/layout/MotionProvider.tsx)):** `<MotionConfig reducedMotion="user">` ও [ScrollProgressBar.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/ScrollProgressBar.tsx) দিয়ে প্রতিটি রুটে `useScroll` + `useSpring` প্রগ্রেস বার।
- **টেক্সট অ্যানিমেশন ভোকাবুলারি:**
  - [EditorialTextReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/EditorialTextReveal.tsx): হিরো, `WhoWeAreAndServices`, `SuccessStories`, `WhyPixvarse`, `Founder`, `Resources/CTA`, `About`, `Blog`, `Projects`, `Manifesto`, `Contact`, এবং সার্ভিস পেজগুলোর বড় হেডলাইনের জন্য `overflow-hidden` মাস্কড লাইন রিভিল।
  - [WordStaggerReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/WordStaggerReveal.tsx): স্ক্রিন-রিডার ফ্রেন্ডলি `aria-label` সহ শব্দ-ভিত্তিক স্ট্যাগার রিভিল (`FounderSection` শর্ট-বায়ো ও এডিটোরিয়াল ব্লকে ব্যবহৃত)।
- **কনটেন্ট-বক্স ও ইমেজ অ্যানিমেশন সিস্টেম:**
  - [ContentBoxReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/ContentBoxReveal.tsx): পরিমিত ডিসপ্লেসমেন্ট ও অপাটিটি রিভিল (`FounderSection` রাইট প্যানেল, `Footer` আর্কিটেকচারাল গ্রিড)।
  - [CinematicImageReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/CinematicImageReveal.tsx): GSAP ScrollTrigger `clipPath` ওয়াইপ ও `scale: 1.07 → 1` সেটেল ট্রানজিশন (`FounderSection`, `ResourcesAndCtaSection`, `about`, `projects`, `blog`)।

---

## ৩. সিমলেস অসীম ব্যাকগ্রাউন্ড মোশন (Infinite Background Concepts)

সব ডেকোরেটিভ ব্যাকগ্রাউন্ডে `pointer-events: none` ও GPU-বান্ধব `transform` / `opacity` / `background-position` ব্যবহার করে [globals.css](file:///D:/Grafit-Local-Recreation/src/app/globals.css)-এ ৪টি সিমলেস ইনফিনিট লুপ তৈরি করা হয়েছে:

1. **`.bg-infinite-drift` (Infinite Gradient Drift):** `18s ease-in-out infinite alternate` — [HeroSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/HeroSection.tsx), [ResourcesAndCtaSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/ResourcesAndCtaSection.tsx) Final CTA, [manifesto/page.tsx](file:///D:/Grafit-Local-Recreation/src/app/manifesto/page.tsx), [contact/page.tsx](file:///D:/Grafit-Local-Recreation/src/app/contact/page.tsx) এবং [ServiceSolutionTemplate.tsx](file:///D:/Grafit-Local-Recreation/src/components/shared/ServiceSolutionTemplate.tsx) হিরোতে সূক্ষ্ম ইন্ডিগো/ভায়োলেট অ্যাম্বিয়েন্ট হ্যালো মুভমেন্ট।
2. **`.bg-infinite-grid` (Animated Engineering Grid):** `24s linear infinite` (`64px` কোঅর্ডিনেট শিফট) — [GrowthEngineSticky.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/GrowthEngineSticky.tsx), [WhyPixvarseSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/WhyPixvarseSection.tsx) এবং [Footer.tsx](file:///D:/Grafit-Local-Recreation/src/components/layout/Footer.tsx)-এ ইঞ্জিনিয়ারিং-অনুপ্রাণিত ব্যাকড্রপ।
3. **`.bg-infinite-sweep` (Infinite Specular Light Sweep):** `11s` সিমলেস ডায়াগোনাল লাইট সুইপ ([contact/page.tsx](file:///D:/Grafit-Local-Recreation/src/app/contact/page.tsx) বাম ডার্ক প্যানেল ও WhatsApp CTA শীন)।
4. **`.animate-slow-orbit` (Continuous Orbital Rotation):** `38s linear infinite` — [WhyPixvarseSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/WhyPixvarseSection.tsx)-এর ডটেড অর্বিটাল রিং।

---

## ৪. নির্বাচিত ও সচেতনভাবে এড়িয়ে যাওয়া লাইব্রেরি

- **নির্বাচিত:** `gsap@3.15.1` + `ScrollTrigger` (ডেস্কটপ স্ক্রল-স্ক্রাবড প্যারালাক্স, Growth Engine টেলিমমেট্রি ও `clip-path` ইমেজ রিভিল), `framer-motion@12.0.0` (`useScroll`, `useTransform`, `useSpring`, `EditorialTextReveal`, `WordStaggerReveal`, `ContentBoxReveal`, `AnimatePresence`), এবং বিশুদ্ধ CSS keyframes (নিরবচ্ছিন্ন ব্যাকগ্রাউন্ড লুপ)।
- **সচেতনভাবে এড়িয়ে যাওয়া:** **Lenis** বা কোনো থার্ড-পার্টি স্মুথ-স্ক্রলার যোগ করা হয়নি, যাতে নেটিভ ব্রাউজার স্ক্রলিং, কিবোর্ড নেভিগেশন, মোবাইল টাচ-স্ক্রল এবং স্টিকি সেকশনের সাথে কোনো স্ক্রল-জ্যাকিং বা ইনপুট বিলম্ব না ঘটে।

---

## ৫. অ্যাক্সেসিবিলিটি, পারফরম্যান্স ও QA ফলাফল

- **Reduced Motion সুরক্ষা:** [globals.css](file:///D:/Grafit-Local-Recreation/src/app/globals.css)-এর `@media (prefers-reduced-motion: reduce)` ব্লকে `.bg-infinite-drift`, `.bg-infinite-grid`, `.bg-infinite-sweep`, `.animate-slow-orbit`, `.animate-grafit-marquee` সহ সব ইনফিনিট লুপ স্বয়ংক্রিয়ভাবে বন্ধ হয়, পাশাপাশি `<MotionConfig reducedMotion="user">` ও `prefersReducedMotion()` সব JS/GSAP অ্যানিমেশন নিয়ন্ত্রণ করে।
- **TypeScript (`npm.cmd run typecheck`):** পাস (`exit 0`)।
- **ESLint (`npm.cmd run lint`):** পাস (`exit 0`, **০ এরর, ০ ওয়ার্নিং**)।
- **প্রোডাকশন বিল্ড (`npm.cmd run build`, Next.js `15.5.29`):** পাস (`4.1s`, **`50/50`** রুট)।
- **Playwright QA (`npx.cmd playwright test --reporter=list`):** **৪টি স্যুটই পাস (`4 passed (1.1m)`)** — ৪০টি রুট HTTP `200`, `0` কনসোল/অ্যাসেট ত্রুটি, ও `360px`–`2560px` সব ভিউপোর্টে `0px` হরাইজন্টাল ওভারফ্লো।

---

## ৬. GitHub, লাইভ অবস্থা ও ওনার-রিভিউ আইটেমসমূহ

- এই পূর্ণ-সাইট মোশন সিস্টেম এবং বাংলা রিপোর্ট `github.com/juelrahmanbd/pixvarse-portfolio`-এর `main` ব্রাঞ্চে পুশ করা হয়েছে।
- Hostinger-এর অটো-ডিপ্লয় সম্পন্ন হলে hPanel থেকে **Purge All Cache** চালালে নতুন অসীম ব্যাকগ্রাউন্ড লুপ, মাস্কড টেক্সট রিভিল ও স্ক্রল কোরিওগ্রাফি সরাসরি `https://pixvarse.com/`-এ দেখা যাবে।
- **ওনার রিভিউ পয়েন্ট:** লাইভ সাইটে স্ক্রল করে ব্যাকগ্রাউন্ড ড্রিফটের গতি, স্ট্যাগার টাইমিং ও `clip-path` রিভিলগুলো চূড়ান্তভাবে পর্যালোচনা করুন।
