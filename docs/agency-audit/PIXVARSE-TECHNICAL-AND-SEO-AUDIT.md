# Pixvarse টেকনিক্যাল, UX ও SEO অডিট (PIXVARSE-TECHNICAL-AND-SEO-AUDIT)

## ১. বর্তমান টেকনিক্যাল আর্কিটেকচার
- **ফ্রেমওয়ার্ক:** Next.js `15.2.9` (App Router, ৩৩৮টি স্ট্যাটিক প্রি-রেন্ডারড পেজ: ৩৩২টি কনটেন্ট রুট + `_not-found`, `robots.txt`, `sitemap.xml`)
- **হোস্টিং ও রানটাইম:** Hostinger Node.js (`engines.node >= 20.0.0`)
- **স্টাইলিং ও ফন্ট:** Grafit-এর `BaseLayout.css` + ১০টি পেজ-নির্দিষ্ট CSS ফাইল, `Aeonik Pro` ও `Coanda` লোকাল ফন্ট (`/fonts/`), Phosphor Icons (`cdn.jsdelivr.net`)
- **অ্যানিমেশন ও ইন্টারঅ্যাকশন:** GSAP (`3.15.1`, `ScrollTrigger`, `CustomEase`), Three.js WebGL শেডার (`NewHomeHero`, `ShaderBox`, `CardShader`), Lottie (`CardLottie`), এবং `[data-char-reveal]` / `[data-scroll-reveal]`

---

## ২. ওয়েবসাইট স্ট্রাকচার ও UX অডিট (Phase 7)

### ইতিবাচক দিক (Strengths)
- **হেডার ও মেগা-মেনু:** ৪টি সুসংগঠিত ড্রপডাউন (`Services`, `Our Work`, `Company`, `Resources`), ডেস্কটপে হোভার/ক্লিক ও মোবাইলে অ্যাকর্ডিয়ন ড্রয়ার (`.mobile-nav-toggle`) সঠিকভাবে কাজ করে।
- **হোমপেজ ফ্লো:** স্পষ্ট গল্প বলার ধারা — Hero (WebGL ক্রিস্টাল) → Who we are → Services → Work → The Grafit Way (Sticky) → Testimonials → Why Grafit → Our Approach → Blog → CTA।
- **কনভার্শন-কেন্দ্রিক কন্টাক্ট পেজ:** `/contact` পেজে হেডার/ফুটার বাদ দিয়ে ডিস্ট্র্যাকশন-ফ্রি স্প্লিট-স্ক্রিন ফর্ম ও সোশ্যাল প্রুফ।
- **রেসপন্সিভ ও অ্যাক্সেসিবিলিটি:** ডেস্কটপ (`1440×900`), ট্যাবলেট (`768×1024`), ও মোবাইল (`390×844`)-এ শূন্য হরাইজন্টাল ওভারফ্লো; `prefers-reduced-motion` সাপোর্ট রয়েছে।

### শনাক্তকৃত টেকনিক্যাল ও স্ট্রাকচারাল সমস্যা (Verified Issues)
1. **২৩টি ব্রোকেন ইন্টারনাল লিঙ্ক (`404`):** ব্লগ আর্টিকেলের ভেতরে পুরোনো বা অনুপস্থিত URL-এ লিঙ্ক দেওয়া আছে (যেমন `/case-studies/viktor-com` ২১টি পেজে, `/services/content-strategy` ১১টি পেজে, `/blog-post/...` ৬টি লিঙ্ক, `/cro`, `/webflow-development`, `/services/website-integrations`, `/services/website-maintenance`)।
2. **গুরুত্বপূর্ণ ইনডেক্স পেজের অনুপস্থিতি:** `/services` (404), `/about` (404), `/work` (404), `/terms` (404)। কোনো ভিজিটর সরাসরি `/services` বা `/about`-এ গেলে 404 পাবেন।
3. **কন্টাক্ট ফর্ম ও থার্ড-পার্টি ইন্টিগ্রেশন:** `/contact` পেজের ফর্ম সাবমিশন, Cal.com বুকিং (`jakub`/`mikolaj`), Google Tag Manager (`G-RWMKHEP26F`) এবং Snitcher ট্র্যাকিং এখনো Grafit-এর সাথে যুক্ত বা Pixvarse ব্যাকএন্ড ছাড়া অকার্যকর।
4. **ডোমেইন ও ব্র্যান্ড অসংগতি:** `https://pixvarse.com/sitemap.xml` সঠিক ডোমেইন (`pixvarse.com`) ব্যবহার করলেও পেজ টাইটেল, মেটা ডেসক্রিপশন, OG ইমেজ এবং কনটেন্টে Grafit-এর নাম ও `hello@grafit.agency` রয়েছে।
5. **ব্লগ আর্টিকেল স্ট্যাটিক HTML ব্লব নির্ভরতা:** বর্তমানে ৩৩২টি পেজের HTML `src/data/grafit/*.json` (~১৬.১৪ MB JSON) ও `public/grafit/` (~৫২২ MB মিডিয়া) হিসেবে সংরক্ষিত — যা ১:১ ক্লোনের জন্য কার্যকর হলেও দীর্ঘমেয়াদে Pixvarse-এর নিজস্ব CMS/MDX বা React কম্পোনেন্ট আর্কিটেকচারে রূপান্তর করা উত্তম।

---

## ৩. SEO অডিট সারাংশ
- **`robots.txt`:** `Allow: /` এবং `Sitemap: https://pixvarse.com/sitemap.xml` সঠিকভাবে কনফিগার করা আছে।
- **`sitemap.xml`:** ৩৩২টি URL-ই HTTP 200 OK; কোনো ডেড URL সাইটম্যাপে নেই।
- **অন-পেজ SEO দুর্বলতা:**
  - সব টাইটেল ও মেটা ডেসক্রিপশনে এখনো `Grafit | ...` রয়েছে (`Pixvarse` নেই)।
  - ২৩টি ভাঙা ইন্টারনাল লিঙ্ক (`404`) ক্রল বাজেট ও ইন্টারনাল লিঙ্ক জুস নষ্ট করছে।
  - `Best ... Agencies in 2026` ধরনের অনেকগুলো ওভারল্যাপিং লিস্টিকল আর্টিকেল রয়েছে, যেগুলো Pixvarse-এর আসল নিশ ও সার্ভিসের সাথে সামঞ্জস্যপূর্ণ করে নতুনভাবে সাজাতে হবে।
