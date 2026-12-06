# Pixvarse সম্পূর্ণ লাইভ ওয়েবসাইট ইনভেন্টরি (PIXVARSE-COMPLETE-WEBSITE-INVENTORY)

**অডিটের তারিখ:** ৬ ডিসেম্বর ২০২৬  
**পরীক্ষিত লাইভ ওয়েবসাইট:** `https://pixvarse.com/`  
**গুরুত্বপূর্ণ পর্যবেক্ষণ:** লাইভ `https://pixvarse.com/` বর্তমানে সদ্য ডিপ্লয়কৃত **১:১ Grafit Agency ক্লোন** (Next.js 15 SSG, ৩৩২টি রুট) পরিবেশন করছে, যেখানে এখনো Grafit-এর কন্টেন্ট ও ব্র্যান্ডিং বিদ্যমান। এই ইনভেন্টরি সম্পূর্ণভাবে `https://pixvarse.com/`-এর লাইভ HTTP রেসপন্স, `sitemap.xml`, `robots.txt` এবং ইন্টারনাল লিঙ্ক ক্রলিং-এর ওপর ভিত্তি করে প্রস্তুত করা হয়েছে।

---

## ১. সারসংক্ষেপ ও সঠিক পেজ সংখ্যা (Exact Counts)

| ক্যাটাগরি | পেজ সংখ্যা | স্ট্যাটাস (HTTP 200) | মন্তব্য / উদাহরণ URL |
| :--- | :---: | :---: | :--- |
| হোমপেজ (Homepage) | ১ | ১ | `https://pixvarse.com/` |
| অ্যাবাউট / এজেন্সি (About / Agency) | ৪ | ৪ | `/manifesto`, `/clients`, `/partners`, `/fundraising` |
| সার্ভিসেস ইনডেক্স (`/services`) | ০ | ০ (404) | আলাদা কোনো `/services` ইনডেক্স পেজ নেই |
| স্বতন্ত্র সার্ভিস পেজ (Individual Services) | ১১ | ১১ | `/services/web-design`, `/services/website-development` ইত্যাদি |
| সলিউশনস / ইন্ডাস্ট্রিজ (Solutions) | ৩ | ৩ | `/solutions/ai-native-website`, `/solutions/growth-cro`, `/solutions/ads` |
| পোর্টফোলিও / প্রোজেক্টস ইনডেক্স | ১ | ১ | `https://pixvarse.com/projects` |
| স্বতন্ত্র প্রোজেক্ট পেজ (Projects) | ১৩ | ১৩ | `/projects/grid`, `/projects/frontal`, `/projects/oneleet` ইত্যাদি |
| কেস স্টাডি ইনডেক্স | ১ | ১ | `https://pixvarse.com/case-studies` |
| স্বতন্ত্র কেস স্টাডি (Case Studies) | ৫ | ৫ | `/case-studies/viktor`, `/case-studies/callstack`, `/case-studies/gentrace`, `/case-studies/icproject`, `/case-studies/jace-ai` |
| ব্লগ ইনডেক্স | ১ | ১ | `https://pixvarse.com/blog` |
| ব্লগ ক্যাটাগরি (Blog Categories) | ৭ | ৭ | `/blog/category/saas`, `/blog/category/web-design` ইত্যাদি |
| স্বতন্ত্র ব্লগ আর্টিকেল (Blog Articles) | ৬২ | ৬২ | `/blog/best-design-system-agencies` ইত্যাদি |
| SaaS শোকেস ইনডেক্স | ১ | ১ | `https://pixvarse.com/saas-showcase` |
| SaaS শোকেস আইটেম | ২১৪ | ২১৪ | `/saas-showcase/ramp`, `/saas-showcase/0x` ইত্যাদি |
| ক্যারিয়ার (Careers + ৪টি জব পেজ) | ৫ | ৫ | `/careers`, `/careers/growth-expert` ইত্যাদি |
| কন্টাক্ট (Contact) | ১ | ১ | `https://pixvarse.com/contact` |
| লিগ্যাল / পলিসি (Legal / Policy) | ২ | ২ | `/privacy-policy`, `/gdpr` |
| **মোট লাইভ পেজ (200 OK)** | **৩৩২** | **৩৩২** | `sitemap.xml`-এর সকল ৩৩২টি URL লাইভ |

---

## ২. কোর, সার্ভিস, সলিউশন, কেস স্টাডি, প্রোজেক্ট, ক্যারিয়ার ও লিগ্যাল পেজ তালিকা

| ক্রম | URL | পেজ টাইপ | টাইটেল / মূল উদ্দেশ্য | মূল সেকশন ও CTA | স্ট্যাটাস |
| :---: | :--- | :--- | :--- | :--- | :--- |
| ১ | `/` | হোমপেজ | `Grafit \| Growth design and development for B2B tech` | হিরো WebGL, Who we are, Services, Work, The Grafit Way, Testimonials, Why Grafit, Our Approach, Blog, CTA (`Let's talk growth` -> `/contact`) | সম্পূর্ণ (তবে Grafit ব্র্যান্ডেড) |
| ২ | `/manifesto` | এজেন্সি / অ্যাবাউট | `Manifesto \| Grafit Agency` | Agent-native + context-aware ওয়েবসাইট ভিশন, ৬টি Lottie কার্ড | সম্পূর্ণ |
| ৩ | `/clients` | এজেন্সি / অ্যাবাউট | `Clients \| Grafit Agency` | ক্লায়েন্ট লোগো ও প্রোজেক্ট/কেস স্টাডি লিঙ্ক | সম্পূর্ণ |
| ৪ | `/partners` | এজেন্সি / অ্যাবাউট | `Partners \| Grafit Agency` | প্রযুক্তি ও এজেন্সি পার্টনারশিপ | সম্পূর্ণ |
| ৫ | `/fundraising` | এজেন্সি / অ্যাবাউট | `Fundraising \| Grafit Agency` | ক্লায়েন্টদের $1,054M+ ফান্ডরেইজিং মাইলস্টোন | সম্পূর্ণ |
| ৬ | `/contact` | কন্টাক্ট | `Book a call \| Grafit Agency` | স্প্লিট লেআউট কন্টাক্ট ফর্ম ও ক্লায়েন্ট টেস্টিমোনিয়াল (হেডার/ফুটার ছাড়া) | সম্পূর্ণ (ফর্ম ব্যাকএন্ড/Cal.com ক্রেডেনশিয়াল প্রয়োজন) |
| ৭ | `/careers` | ক্যারিয়ার ইনডেক্স | `Careers \| Grafit Agency` | টিম ওপেনিং ও কালচার | সম্পূর্ণ |
| ৮–১১ | `/careers/{growth-expert, marketing-lead, senior-project-manager, senior-web-designer}` | জব ডিটেইল (৪টি) | প্রতিটি রোল-ভিত্তিক জব বিবরণ ও আবেদন CTA | জব রেসপনসিবিলিটি ও রিকোয়ারমেন্ট | সম্পূর্ণ |
| ১২ | `/case-studies` | কেস স্টাডি ইনডেক্স | `Case Studies \| Grafit Agency` | ৫টি বিস্তারিত কেস স্টাডির তালিকা | সম্পূর্ণ |
| ১৩–১৭ | `/case-studies/{callstack, gentrace, icproject, jace-ai, viktor}` | কেস স্টাডি (৫টি) | বিস্তারিত ক্লায়েন্ট প্রজেক্ট ও রেজাল্ট | হিরো, চ্যালেঞ্জ, সলিউশন, মেট্রিক্স, CTA | সম্পূর্ণ |
| ১৮ | `/projects` | প্রোজেক্ট ইনডেক্স | `Projects \| Grafit Agency` | ১৩টি প্রোজেক্টের তালিকা | সম্পূর্ণ |
| ১৯–৩১ | `/projects/{attention, eigenpal, frontal, grid, medisensonic, mustakbal, oneleet, playmore, popcorn, quarterhill, revenuebase, scalestack, suppmatch}` | প্রোজেক্ট ডিটেইল (১৩টি) | প্রতিটি ব্র্যান্ড ও ওয়েবসাইট প্রোজেক্টের বিবরণ | হিরো, স্টোরি সেকশন, গ্যালারি, রিলেটেড প্রোজেক্ট | সম্পূর্ণ |
| ৩২–৪২ | `/services/{ad-design, ai-workflows, branding, cro, motion-video-design, seo-optimization, web-design, webflow-development, website-development, website-growth, website-migration}` | সার্ভিস পেজ (১১টি) | প্রতিটি সার্ভিসের স্বতন্ত্র ল্যান্ডিং পেজ | হিরো, ভ্যালু প্রপোজিশন, ওয়ার্ক শোকেস, ডেলিভারেবলস, টেস্টিমোনিয়াল, CTA | সম্পূর্ণ |
| ৪৩–৪৫ | `/solutions/{ads, ai-native-website, growth-cro}` | সলিউশন পেজ (৩টি) | প্যাকেজড গ্রোথ সলিউশন | হিরো, প্রবলেম স্ক্রল, ভ্যালু স্টেটমেন্ট, ফেজ, কেস স্টাডি | সম্পূর্ণ |
| ৪৬ | `/blog` | ব্লগ ইনডেক্স | `Blog \| Grafit Agency` | ক্যাটাগরি ফিল্টার ও ৬২টি আর্টিকেল | সম্পূর্ণ |
| ৪৭–৫৩ | `/blog/category/{branding, content-marketing, development, news, product-marketing, saas, web-design}` | ব্লগ ক্যাটাগরি (৭টি) | ক্যাটাগরিভিত্তিক আর্টিকেল আর্কাইভ | ফিল্টার্ড আর্টিকেল গ্রিড | সম্পূর্ণ |
| ৫৪–১১৫ | `/blog/[slug]` | ব্লগ আর্টিকেল (৬২টি) | B2B SaaS, Webflow, CRO, SEO, ডিজাইন সিস্টেম আর্টিকেল | বিস্তারিত তালিকা `PIXVARSE-BLOG-AND-PORTFOLIO-AUDIT.md`-এ | সম্পূর্ণ |
| ১১৬ | `/saas-showcase` | শোকেস ইনডেক্স | `200 Best Webflow SaaS Websites` | ২১৪টি SaaS ওয়েবসাইটের গ্যালারি | সম্পূর্ণ |
| ১১৭–৩৩০ | `/saas-showcase/[slug]` | শোকেস আইটেম (২১৪টি) | প্রতিটি SaaS ব্র্যান্ডের ওয়েবসাইট শোকেস | স্ক্রিনশট, ওভারভিউ, রিলেটেড শোকেস | সম্পূর্ণ |
| ৩৩১ | `/privacy-policy` | লিগ্যাল | `Privacy Policy \| Grafit Agency` | ডেটা প্রাইভেসি নীতি (`hello@grafit.agency` উল্লিখিত) | সম্পূর্ণ |
| ৩৩২ | `/gdpr` | লিগ্যাল | `GDPR \| Grafit Agency` | GDPR কমপ্লায়েন্স তথ্য | সম্পূর্ণ |

---

## ৩. শনাক্তকৃত ব্রোকেন ইন্টারনাল লিঙ্ক ও 404 URL সমূহ (২৮টি)

লাইভ `https://pixvarse.com/` ক্রল করে দেখা গেছে মোট **২৩টি ইন্টারনাল লিঙ্ক** (মূলত ব্লগ আর্টিকেলের ভেতরে থাকা পুরোনো বা অসংলগ্ন লিঙ্ক) এবং **৫টি সাধারণ রুট** (যাচাইকৃত) **404 Not Found** রিটার্ন করে:

### ক) লাইভ পেজের HTML-এর ভেতরে থাকা ভাঙা ইন্টারনাল লিঙ্ক (২৩টি):
1. `/case-studies/viktor-com` — ২১টি ব্লগ পেজে লিঙ্ক করা আছে (সঠিক রুট: `/case-studies/viktor`)
2. `/services/content-strategy` — ১১টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
3. `/services/website-integrations` — ৪টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
4. `/services/product-marketing` — ৩টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
5. `/services/website-maintenance` — ৩টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
6. `/services/product-illustrations` — ২টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
7. `/services/3d-design` — ১টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
8. `/services/cro-audit` — ১টি পেজে লিঙ্ক করা আছে (অস্তিত্ব নেই)
9. `/cro` — ২টি পেজে লিঙ্ক করা আছে (সঠিক রুট: `/services/cro`)
10. `/webflow-development` — ২টি পেজে লিঙ্ক করা আছে (সঠিক রুট: `/services/webflow-development`)
11. `/blog-post/saas-landing-page-best-practices` — ২টি পেজে লিঙ্ক করা আছে (সঠিক প্রিফিক্স: `/blog/...`)
12. `/blog-post/20-high-converting-saas-website-pages` — ১টি পেজে (`/blog/mobile-first-design`)
13. `/blog-post/hubspot-vs-webflow` — ১টি পেজে (`/blog/webflow-tech-stack`)
14. `/blog-post/mobile-first-design` — ১টি পেজে (`/blog/conversion-rate-optimization-best-practices`)
15. `/blog-post/website-content-optimization` — ১টি পেজে (`/blog/mobile-first-design`)
16. `/blog-post/yc-website-conversion-tips` — ১টি পেজে (`/blog/how-to-redesign-your-website-when-going-upmarket`)
17. `/blog/b2b-saas-website-migration-process` — ১টি পেজে (`/blog/best-webflow-development-agencies`)
18. `/blog/dynamic-landing-pages-with-clay-and-webflow` — ১টি পেজে (`/blog/best-webflow-development-agencies`)
19. `/blog/saas-website-redesign` — ১টি পেজে (`/blog/cro-metrics`)
20. `/case-studies/sturdy-ai` — ২টি পেজে
21. `/case-studies/playmore` — ১টি পেজে (সঠিক রুট: `/projects/playmore`)
22. `/case-studies/adapt-api` — ১টি পেজে
23. `/projects/sturdy-ai` — ১টি পেজে

### খ) অনুপস্থিত স্ট্যান্ডার্ড রুট (৫টি যাচাইকৃত 404):
- `/about`, `/services`, `/work`, `/portfolio`, `/terms`
