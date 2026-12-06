# Pixvarse ওয়েবসাইট-ব্যাপী ব্র্যান্ড ক্লিনআপ অডিট রিপোর্ট (PHASE 1)

**অডিটের তারিখ:** ৬ ডিসেম্বর ২০২৬  
**রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`, হেড কমিট: `24f413a`)  
**স্ক্যানকৃত মোট সক্রিয় ফাইল:** ১,৭৫৭টি (আর্কাইভকৃত ঐতিহাসিক ব্যাকআপ `docs/archive/` বাদে)

---

## ১. আবিষ্কৃত Grafit ডোমেইন, ইমেইল ও স্ক্রিপ্ট রেফারেন্স

| ধরন | ফাইল পাথ | সংখ্যা | বিস্তারিত |
| :--- | :--- | :---: | :--- |
| `grafit.agency` ডোমেইন | `public/grafit/scripts/Analytics.astro_astro_type_script_index_0_lang.Cn4GYut5.js` | ৩ | অ্যানালিটিক্স ডোমেইন রেফারেন্স |
| `grafit.agency` ও `hello@grafit.agency` | `public/grafit/scripts/contact.astro_astro_type_script_index_3_lang.BNMHKnwb.js` | ২ | কন্টাক্ট ফর্ম স্ক্রিপ্টে পুরোনো ডোমেইন ও ইমেইল |
| `Grafit` ব্র্যান্ড শব্দ (টেক্সট/মেটা) | `src/data/grafit/saas-showcase.json` | ২১৪ | SaaS শোকেস পেজগুলোর টাইটেল, মেটা ও কন্টেন্টে Grafit উল্লেখ |
| `Grafit` ব্র্যান্ড শব্দ (কন্টেন্ট/অ্যাট্রিবিউট) | `src/data/grafit/case-studies.json` | ৩৩ | কেস স্টাডি টেক্সট ও বিবরণে Grafit উল্লেখ |
| `Grafit` ব্র্যান্ড শব্দ (কন্টেন্ট/অ্যাট্রিবিউট) | `src/data/grafit/pages-core.json` | ১৩ | `aria-label="The Grafit Way"` ইত্যাদি |
| `Grafit` ব্র্যান্ড শব্দ (কন্টেন্ট) | `src/data/grafit/projects.json` | ৪ | প্রোজেক্ট টেক্সটে উল্লেখ |
| `Grafit` ব্র্যান্ড শব্দ (কন্টেন্ট) | `src/data/grafit/shell.json` | ৩ | শেল HTML-এ অবশিষ্ট রেফারেন্স |

*(নোট: `public/grafit/` এবং `src/data/grafit/` হলো অভ্যন্তরীণ ফোল্ডার/অ্যাসেট পাথ, যা পাবলিক পেজে প্রদর্শিত হয় না। `docs/archive/grafit-blog-backup/` ঐতিহাসিক ব্যাকআপ হিসেবে চিহ্নিত।)*

---

## ২. আবিষ্কৃত Grafit সোশ্যাল মিডিয়া ও এক্সটার্নাল অ্যাকাউন্ট লিঙ্ক

| অবস্থান | লিঙ্কসমূহ | প্রস্তাবিত পরিবর্তন |
| :--- | :--- | :--- |
| `src/data/grafit/shell.json` (Footer `SOCIAL` কলাম) | `https://webflow.com/@grafit`, `https://clutch.co/profile/grafit-webflow-enterprise-partner`, `https://www.linkedin.com/company/grafit-agency/`, `https://www.instagram.com/grafit.agency/` | সম্পূর্ণ `SOCIAL` কলাম ও Grafit সোশ্যাল আইকন অপসারণ করে গ্রিড কলাম ব্যালেন্স রাখা |
| `src/data/grafit/shell.json` (Navbar `Company` মেনু) | ১১টি `linkedin.com/in/...` প্রোফাইল লিঙ্ক (Grafit টিম মেম্বার) | সবগুলো অপসারণ |
| `src/data/grafit/pages-core.json`, `careers.json`, `services.json`, `solutions.json`, `saas-showcase.json` | `linkedin.com/in/jakub-startek/` ও অন্যান্য Grafit টিম LinkedIn লিঙ্ক (২৪০+ স্থানে) | সব অননুমোদিত LinkedIn লিঙ্ক অপসারণ |
| `src/data/siteConfig.ts` | লিগ্যাসি সোশ্যাল/LinkedIn/GitHub কনফিগ (২টি) | যাচাই ও পরিষ্কার করা |

---

## ৩. পুরোনো Founder / Co-founder / টিম পরিচয়

| ফাইল | আবিষ্কৃত পরিচয় | প্রস্তাবিত পরিবর্তন |
| :--- | :--- | :--- |
| `src/data/grafit/shell.json` | `Jakub Startek` (`CEO & Co-founder`), `Marcin Warno` (`Co-founder`), ও ৯ জন Grafit কর্মী (`Adam Muchowski`, `Maciej Dym`, `Błażej Krzepina`, `Maciej Postek`, `Patryk Rachwalak`, `Tomasz Szlachcikowski`, `Grzegorz Musiał`, `Mikołaj Godlewski`, `Krzysztof Kulma`) | সব অননুমোদিত টিম মেম্বার ও Co-founder পরিচয় অপসারণ; নেতৃত্বের ক্ষেত্রে কেবল `Juel Rahman — Founder & CEO` রাখা |
| `src/data/grafit/pages-core.json` (হোমপেজ ও কোর) | হোমপেজ শেডার টেক্সটে `JAKUB STARTEK` (১৪৪টি টিম নাম ম্যাচ) | `Juel Rahman` / `Pixvarse`-এ হালনাগাদ এবং `/clients`, `/careers`, `/contact`-এ সব Grafit টিম নাম অপসারণ |
| `src/data/grafit/services.json`, `solutions.json`, `case-studies.json`, `careers.json`, `saas-showcase.json` | `Jakub Startek` (`CEO & Co-founder`) ও `startek-1-1.png` CTA/অথর ব্যাজ | `Juel Rahman` (`Founder & CEO`) ও `/images/founder/juel-rahman.jpg`-এ পরিবর্তন এবং কোনো Co-founder/Grafit টিম নাম না রাখা |

---

## ৪. কন্টাক্ট তথ্য ও অননুমোদিত চ্যানেল অডিট

| ফাইল | বর্তমান তথ্য | অনুমোদিত অফিশিয়াল তথ্য |
| :--- | :--- | :--- |
| `src/data/brand.ts` | `contact@pixvarse.com`, `+8801304555973`, `https://wa.me/8801304555973`, `Dhaka, Bangladesh` | শুধুমাত্র `support@pixvarse.com` (`mailto:support@pixvarse.com`) ও `01304555973` (`tel:01304555973`); অফিস ঠিকানা, WhatsApp ও আন্তর্জাতিক ফরম্যাট অপসারণ |
| `src/app/layout.tsx` | JSON-LD-তে `+8801304555973` ও `Dhaka, BD` | `01304555973` ও `support@pixvarse.com` ব্যবহার, ঠিকানা/WhatsApp অপসারণ |
| `src/components/brand/FounderProfileSection.tsx` | `contact@pixvarse.com`, `Dhaka, Bangladesh` | `support@pixvarse.com`, `01304555973`, ঠিকানা অপসারণ |
| `src/components/blog/BlogIndexClient.tsx`, `BlogArticleView.tsx` | WhatsApp বাটন ও `Dhaka, Bangladesh` | WhatsApp বাটন ও ঠিকানা অপসারণ; অনুমোদিত `support@pixvarse.com` ও `01304555973` লিঙ্ক |
| `src/data/grafit/pages-core.json`, `careers.json` | `contact@pixvarse.com` (১২ স্থানে) | `support@pixvarse.com`-এ পরিবর্তন |

---

## ৫. রিডাইরেক্ট, রাউটিং ও SEO পরীক্ষা
- `next.config.mjs`: কোনো Grafit রিডাইরেক্ট নেই।
- `src/app/sitemap.ts` ও `src/app/robots.ts`: সব URL `https://pixvarse.com` ব্যবহার করে।
- সক্রিয় পেজে কোনো Grafit রিডাইরেক্ট বা ক্যানোনিকাল URL নেই; কেবল `public/grafit/scripts/` ও `src/data/grafit/`-এর অবশিষ্ট রেফারেন্সগুলো Phase 2–7 অনুযায়ী পরিষ্কার করা হবে।

---

## ৬. প্রস্তাবিত পরিবর্তনের তালিকা
1. `src/data/brand.ts`, `src/app/layout.tsx`, `src/components/brand/FounderProfileSection.tsx`, `src/components/blog/BlogIndexClient.tsx`, `src/components/blog/BlogArticleView.tsx` — অফিশিয়াল কন্টাক্ট (`support@pixvarse.com`, `01304555973`) আপডেট ও অননুমোদিত WhatsApp/ঠিকানা অপসারণ।
2. `src/data/grafit/shell.json` — ফুটার `SOCIAL` কলাম (Grafit সোশ্যাল লিঙ্ক) অপসারণ এবং ন্যাভবার `Company` মেনু থেকে ১১ জন Grafit টিম মেম্বার ও LinkedIn লিঙ্ক অপসারণ।
3. `src/data/grafit/{pages-core,services,solutions,case-studies,projects,careers,saas-showcase}.json` — সব `Grafit` ব্র্যান্ড নাম, `Jakub Startek` / `Co-founder` / Grafit টিম পরিচয়, `linkedin.com/in/...` এবং `contact@pixvarse.com` পরিষ্কার করে `Pixvarse`, `Juel Rahman` (`Founder & CEO`) ও `support@pixvarse.com` স্থাপন।
4. `public/grafit/scripts/{Analytics,contact}.js` — `grafit.agency` ও `hello@grafit.agency` পরিষ্কার করা।
5. `src/data/siteConfig.ts` — পুরোনো লিগ্যাসি কন্টাক্ট/সোশ্যাল তথ্য পরিষ্কার করা (যদি কোথাও ব্যবহৃত হয়)।
