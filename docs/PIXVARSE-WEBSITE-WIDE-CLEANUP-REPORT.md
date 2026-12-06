# Pixvarse ওয়েবসাইট-ব্যাপী ব্র্যান্ড ক্লিনআপ, মালিকানা হালনাগাদ ও এক্সটার্নাল লিঙ্ক অপসারণ রিপোর্ট

**তারিখ:** ৬ ডিসেম্বর ২০২৬  
**প্রোজেক্ট:** `https://pixvarse.com/`  
**রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`)

---

## ১. পরিদর্শিত ও যাচাইকৃত সংখ্যা
- **মোট পরিদর্শিত সক্রিয় ফাইল:** ১,৭৫৮টি (আর্কাইভকৃত ব্যাকআপ `docs/archive/` বাদে)
- **মোট সক্রিয় রুট (Next.js App Router):** ২৮১টি কন্টেন্ট রুট (`/`, ৪টি কোম্পানি পেজ, ১১টি সার্ভিস, ৩টি সলিউশন, ১৪টি প্রোজেক্ট, ৬টি কেস স্টাডি, ১৫টি ব্লগ রুট, ২১৫টি SaaS শোকেস, ৫টি ক্যারিয়ার, `/contact`, ২টি লিগ্যাল)
- **অডিট রিপোর্ট (Phase 1):** `docs/PIXVARSE-WEBSITE-WIDE-CLEANUP-AUDIT.md`

---

## ২. সম্পন্নকৃত ক্লিনআপ ও হালনাগাদ

### ক) Grafit ডোমেইন, ইমেইল ও ব্র্যান্ড রেফারেন্স অপসারণ (Phase 2)
- `public/grafit/scripts/Analytics.astro_astro_type_script_index_0_lang.Cn4GYut5.js` এবং `public/grafit/scripts/contact.astro_astro_type_script_index_3_lang.BNMHKnwb.js` থেকে `grafit.agency` ও `hello@grafit.agency` সরিয়ে `pixvarse.com` ও `support@pixvarse.com` করা হয়েছে।
- `src/data/grafit/saas-showcase.json` (২১৪টি), `case-studies.json` (৩৩টি), `pages-core.json` (১৩টি), `projects.json` (৪টি), ও `shell.json`-এ থাকা সব অবশিষ্ট `Grafit` ব্র্যান্ড ও `grafit.agency` রেফারেন্স `Pixvarse` ও `pixvarse.com`-এ পরিবর্তন করা হয়েছে।

### খ) সোশ্যাল মিডিয়া ও এক্সটার্নাল লিঙ্ক অপসারণ (Phase 3)
- `src/data/grafit/shell.json`-এর ফুটার থেকে সম্পূর্ণ `SOCIAL` কলাম (`webflow.com/@grafit`, `clutch.co/profile/grafit-webflow-enterprise-partner`, `linkedin.com/company/grafit-agency/`, `instagram.com/grafit.agency/` হিসেবে রূপান্তরিত লিঙ্কসমূহ) অপসারণ করা হয়েছে যাতে কোনো Grafit বা অননুমোদিত সোশ্যাল লিঙ্ক না থাকে।
- ন্যাভবার, সার্ভিস, সলিউশন, ক্যারিয়ার ও SaaS শোকেস থেকে ২৪০+ Grafit টিম `linkedin.com/in/...` লিঙ্ক অপসারণ করা হয়েছে।
- `src/data/siteConfig.ts` থেকেও পুরোনো placeholder সোশ্যাল ও ইমেইল (`juelrahman09@gmail.com`, `wa.me/8801700000000`, `linkedin.com/in/juelrahman`, `x.com/pixvarse`) পরিষ্কার করা হয়েছে।

### গ) মালিকানা ও Founder পরিচয় হালনাগাদ (Phase 4)
- **একমাত্র স্বীকৃত Founder & CEO:** `Juel Rahman` (`Founder & CEO`, ছবি: `/images/founder/juel-rahman.jpg`)।
- `src/data/grafit/shell.json` (`Company` মেগা-মেনু), `pages-core.json` (হোমপেজ শেডার টেক্সট `JAKUB STARTEK` → `JUEL RAHMAN`), `services.json`, `solutions.json`, `case-studies.json`, `careers.json`, এবং `saas-showcase.json` থেকে `Jakub Startek`, `CEO & Co-founder`, `Co-founder` ও ১১ জন Grafit টিম মেম্বারের পরিচয়/ছবি (`startek-1-1.png`) অপসারণ করে `Juel Rahman` (`Founder & CEO`) স্থাপন করা হয়েছে।

### ঘ) অফিশিয়াল Pixvarse কন্টাক্ট তথ্য (Phase 5)
- `src/data/brand.ts`, `src/app/layout.tsx`, `src/components/brand/FounderProfileSection.tsx`, `src/components/blog/BlogIndexClient.tsx`, `src/components/blog/BlogArticleView.tsx`, `src/components/brand/PixvarseFooter.tsx`, `src/data/siteConfig.ts`, `src/data/grafit/pages-core.json`, এবং `careers.json`-এ অনুমোদিত কন্টাক্ট তথ্য স্থাপন করা হয়েছে:
  - **Primary Email:** `support@pixvarse.com` (`mailto:support@pixvarse.com`)
  - **Contact Number:** `01304555973` (`tel:01304555973`)
- অননুমোদিত `contact@pixvarse.com`, `+8801304555973`, `https://wa.me/8801304555973`, এবং `Dhaka, Bangladesh` অফিস ঠিকানা অপসারণ করা হয়েছে।

---

## ৩. পরিবর্তিত ফাইল তালিকা
- `docs/PIXVARSE-WEBSITE-WIDE-CLEANUP-AUDIT.md` (নতুন অডিট রিপোর্ট)
- `docs/PIXVARSE-WEBSITE-WIDE-CLEANUP-REPORT.md` (এই ফাইনাল রিপোর্ট)
- `src/data/brand.ts`, `src/data/siteConfig.ts`, `src/app/layout.tsx`
- `src/components/brand/FounderProfileSection.tsx`, `src/components/brand/PixvarseFooter.tsx`
- `src/components/blog/BlogIndexClient.tsx`, `src/components/blog/BlogArticleView.tsx`
- `src/data/grafit/{shell,pages-core,services,solutions,case-studies,projects,careers,saas-showcase}.json`
- `public/grafit/scripts/{Analytics.astro_astro_type_script_index_0_lang.Cn4GYut5.js,contact.astro_astro_type_script_index_3_lang.BNMHKnwb.js}`

---

## ৪. QA, বিল্ড ও অবশিষ্ট রেফারেন্স স্ট্যাটাস
- **`npx tsc --noEmit`:** ০টি এরর।
- **`npm run lint`:** ০টি এরর (১টি `@next/next/no-css-tags` ওয়ার্নিং `src/app/layout.tsx`-এ)।
- **`npm run build`:** সফল (**২৮৩/২৮৩** স্ট্যাটিক পেজ)।
- **সক্রিয় কোডবেস স্ক্যান (১,৭৫৮টি ফাইল):** `src/` ও `public/`-এ `grafit.agency`, `hello@grafit.agency`, Grafit সোশ্যাল লিঙ্ক, `linkedin.com/in/`, বা পুরোনো `contact@pixvarse.com` / WhatsApp-এর **০টি** ম্যাচ রয়েছে। *(ঐতিহাসিক ব্যাকআপ `docs/archive/grafit-blog-backup/` ও রিপোর্ট `docs/*.md` ইচ্ছাকৃতভাবে সংরক্ষিত।)*
- **Playwright Chromium QA (২০টি রুট ও ডেস্কটপ/ট্যাবলেট/মোবাইল ভিউপোর্ট):**
  - ১৯/২০টি রুটে ০টি ইস্যু, ০টি 404, ০টি ব্রোকেন ইমেজ, `grafitText: 0`, `badHrefs: []`, `overflow: false`।
  - `/case-studies/viktor`-এ কেবল Slack মকআপের ভেতরে ১টি `Jakub` ফার্স্ট-নেম টেক্সট রয়েছে (কেস স্টাডি মকআপ অংশ হিসেবে অপরিবর্তিত; চাইলে পরবর্তীতে এটিও সরানো যাবে)।
- **মালিকের অনুমোদনের জন্য অবশিষ্ট নোট:** `/contact` পেজের ফর্ম ব্যাকএন্ড এন্ডপয়েন্ট ও Cal.com বুকিং লিঙ্ক Pixvarse-এর নিজস্ব অ্যাকাউন্ট ক্রেডেনশিয়াল পেলে সংযুক্ত করতে হবে।
