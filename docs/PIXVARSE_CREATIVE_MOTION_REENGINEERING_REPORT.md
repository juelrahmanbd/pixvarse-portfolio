# PIXVARSE — ক্রিয়েটিভ মোশন রি-ইঞ্জিনিয়ারিং রিপোর্ট

**তারিখ:** ২ ডিসেম্বর ২০২৬  
**ওয়েবসাইট:** `https://pixvarse.com/`  
**লোকাল URL:** `http://127.0.0.1:3000`  
**GitHub রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main` ব্রাঞ্চ)

---

## ১. কেন পূর্বের মোশন সাধারণ মনে হচ্ছিল (Diagnosis)

কোডবেজ ও লাইভ সাইট অডিট করে ২টি মূল সমস্যা পাওয়া গিয়েছিল:
1. **`globals.css`-এ ইনফিনিট ব্যাকগ্রাউন্ড ও WhatsApp CSS কিফ্রেম অনুপস্থিত ছিল:** কম্পোনেন্টগুলোতে `.bg-infinite-drift`, `.bg-infinite-grid`, `.bg-infinite-sweep`, `.animate-slow-orbit`, `.wa-cta-sheen` ও `.wa-cta-border-breathe` ক্লাস থাকলেও `src/app/globals.css`-এ সেগুলোর মূল `@keyframes` রুলগুলো ছিল না—ফলে ব্যাকগ্রাউন্ডগুলো দেখতে সম্পূর্ণ স্ট্যাটিক লাগছিল।
2. **ওয়ান-শট রিভিল বনাম স্ক্রল-সংযুক্ত গভীরতা:** হিরো কপি ও ব্যাকগ্রাউন্ড, `WhyPixvarse` স্পিডোমিটার গেজ, `Final CTA` হেক্সাগন এবং পোর্টফোলিও/ব্লগ/স্টুডিও ইমেজ ফ্রেমগুলো স্ক্রল প্রগ্রেসের সাথে ধারাবাহিকভাবে পরিবর্তিত হচ্ছিল না, এবং নেটিভ হুইল স্ক্রলিংয়ে Lenis স্মুথ-মোমেন্টাম ছিল না।

---

## ২. কী কী রি-ডিজাইন ও নতুন মোশন কনসেপ্ট বাস্তবায়িত হয়েছে

1. **Lenis + GSAP ScrollTrigger সিঙ্ক্রোনাইজেশন ([MotionProvider.tsx](file:///D:/Grafit-Local-Recreation/src/components/layout/MotionProvider.tsx)):**
   - `lenis@1.3.30` ইনস্টল করে `gsap.ticker`-এর সাথে সিঙ্ক করা হয়েছে (`lenis.on("scroll", ScrollTrigger.update)` ও `lagSmoothing(0)`), যাতে পুরো সাইটে তরল ও প্রাকৃতিক স্ক্রল মোমেন্টাম পাওয়া যায়।
   - `prefers-reduced-motion: reduce` সক্রিয় থাকলে Lenis স্বয়ংক্রিয়ভাবে বন্ধ থাকে এবং রুট পরিবর্তনে `lenis.scrollTo(0, { immediate: true })` ও `ScrollTrigger.refresh()` চলে।
2. **দৃশ্যমান অথচ মার্জিত অসীম ব্যাকগ্রাউন্ড সিস্টেম ([globals.css](file:///D:/Grafit-Local-Recreation/src/app/globals.css)):**
   - `.bg-infinite-drift`: ১৪-সেকেন্ডের ইন্ডিগো/অবসিডিয়ান অ্যাম্বিয়েন্ট হ্যালো মুভমেন্ট (Hero, Final CTA, Manifesto, Contact, Service Hero)।
   - `.bg-infinite-grid`: ১৮-সেকেন্ডের দৃশ্যমান `rgba(129, 140, 248, 0.085)` `64px` টেকনিক্যাল কোঅর্ডিনেট গ্রিড (`GrowthEngineSticky`, `WhyPixvarseSection`, `Footer`)।
   - `.bg-infinite-sweep`, `.animate-slow-orbit`, `.wa-cta-sheen` ও `.wa-cta-border-breathe` সম্পূর্ণভাবে যুক্ত ও `prefers-reduced-motion: reduce`-এ সুরক্ষিত।
3. **মাল্টি-প্লেন স্ক্রল-স্ক্রাবড গভীরতা ও প্যারালাক্স:**
   - **Hero ([HeroSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/HeroSection.tsx)):** `useScroll` + `useTransform` দিয়ে ক্রিস্টাল ক্যানভাস (`stageY`, `stageScale`, `stageOpacity`) ও ফোরগ্রাউন্ড কপি (`copyY`) ভিন্ন গতিতে চলে মাল্টি-প্লেন ক্যামেরা ডেপথ তৈরি করে।
   - **Success Stories ([SuccessStoriesSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/SuccessStoriesSection.tsx)):** ডেস্কটপে GSAP ScrollTrigger স্ক্রাবড ৩-প্লেন প্যারালাক্স (`-32px` / `+22px` + `scale: 1.02` / `-32px`)।
   - **Why Pixvarse স্পিড গেজ ([WhyPixvarseSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/WhyPixvarseSection.tsx)):** স্ক্রল প্রগ্রেসের সাথে স্পিডোমিটার নিডল `-125deg` থেকে `0deg`-তে মসৃণভাবে ঘোরে।
   - **Final CTA হেক্সাগন ও ইনার পেজ প্যারালাক্স ([ResourcesAndCtaSection.tsx](file:///D:/Grafit-Local-Recreation/src/components/home/ResourcesAndCtaSection.tsx), [CinematicImageReveal.tsx](file:///D:/Grafit-Local-Recreation/src/components/motion/CinematicImageReveal.tsx)):** Final CTA ব্যাকগ্রাউন্ড হেক্সাগনে স্ক্রাবড `scale` ও `rotation`, এবং `about`, `projects`, `blog`, `ResourcesAndCtaSection`-এ `CinematicImageReveal parallax` (`yPercent: -5 → +5`)।

---

## ৩. প্রোডাকশন বিল্ড, ব্রাউজার QA ও GitHub/লাইভ অবস্থা

- `npm.cmd run typecheck`: **পাস** (`exit 0`)
- `npm.cmd run lint`: **পাস** (`exit 0`, **০ এরর, ০ ওয়ার্নিং**)
- `npm.cmd run build` (`Next.js 15.5.29`): **পাস** (`5.2s`, **`50/50`** রুট)
- `npx.cmd playwright test --reporter=list`: **৪টি স্যুটই পাস (`4 passed (1.1m)`)** — ৪০টি রুট HTTP `200`, `0` কনসোল/অ্যাসেট এরর এবং সব ১০টি ভিউপোর্টে `0px` হরাইজন্টাল ওভারফ্লো।
- **GitHub `main` ব্রাঞ্চ:** ফোর্স-পুশ ছাড়াই কমিট ও রিপোর্ট পুশ সম্পন্ন হয়েছে; Hostinger-এ ডিপ্লয় শেষ হলে `https://pixvarse.com/`-এ এই সম্পূর্ণ মোশন সিস্টেম সরাসরি অনুভব করা যাবে।
