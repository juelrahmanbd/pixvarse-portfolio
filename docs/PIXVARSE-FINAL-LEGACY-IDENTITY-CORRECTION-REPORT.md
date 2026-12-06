# Pixvarse ফাইনাল লিগ্যাসি কন্টেন্ট, ইমেজ ও আইডেন্টিটি সংশোধন রিপোর্ট

**তারিখ:** ৬ ডিসেম্বর ২০২৬  
**ওয়েবসাইট:** `https://pixvarse.com/`  
**রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`)

---

## ১. চিহ্নিত ও সংশোধিত পুরোনো Grafit কন্টেন্ট ও পেজসমূহ

| রুট / এলাকা | পাওয়া পুরোনো কন্টেন্ট ও ছবি | গৃহীত সংশোধন |
| :--- | :--- | :--- |
| `/contact` (`src/data/grafit/pages-core.json`) | `"Future-proof your website with a dedicated growth team"`, `"Fryderyk Wiatrowski"`, `"Founder at Viktor.com"`, `"Mike Grabowski"`, `"Matej Novak"`, `"Viktor.com"`, `"Callstack"`, `"EigenPal (YC)"`, `"TRUSTED BY 150+ TECH MARKET LEADERS"`, পুরোনো ৩টি টেস্টিমোনিয়াল ছবি, ৪টি ক্লায়েন্ট লোগো (`Viktor`, `Callstack`, `Clay`, `Twilio`), ও `data-cv2-cal-link-jakub` / `mikolaj` অ্যাট্রিবিউট | বাম পাশের ডার্ক প্যানের লেআউট ও ভিজ্যুয়াল হায়ারার্কি ঠিক রেখে সব অননুমোদিত টেস্টিমোনিয়াল, ক্লায়েন্ট লোগো, `150+` দাবি ও Cal.com অ্যাট্রিবিউট অপসারণ করা হয়েছে। এর পরিবর্তে `Juel Rahman — Founder & CEO, Pixvarse` (`/images/founder/juel-rahman.jpg`), `support@pixvarse.com`, ও `01304555973` স্থাপন করা হয়েছে। |
| `/blog`, `/careers` ও `shell.json` | `/grafit/sanity/ce51a81c6238bb6661534a369af4d7c43bb2909d-512x512-7d11890d.webp` (১৬ স্থানে: `pages-core.json`-এ ১৪টি, `shell.json`-এ ২টি) | `Juel Rahman`-এর অনুমোদিত পোর্ট্রেট `/images/founder/juel-rahman.jpg` দিয়ে প্রতিস্থাপন করা হয়েছে। |
| `/services/*` ও `/solutions/*` | `/grafit/images/startek-1-1.png` (১৪ স্থানে: `services.json`-এ ১১টি, `solutions.json`-এ ৩টি) | `Juel Rahman`-এর অনুমোদিত পোর্ট্রেট `/images/founder/juel-rahman.jpg` দিয়ে প্রতিস্থাপন করা হয়েছে। |
| `shell.json` (হেডার `.mobile-team-avatars`) | ৫ জন প্রাক্তন Grafit কর্মীর অ্যাভাটার (`krychu.CWsvxum2.png`, `a-muchowski.CgbyIs2k.png`, `m-warno.2iIX3SzO.png`, `m-dym.CWwm2mri.png`, `b-krzepina.CIBAY0_l.png`) | প্রাক্তন কর্মীর ছবি অপসারণ করে `Juel Rahman`-এর অনুমোদিত ছবি (`/images/founder/juel-rahman.jpg`) রাখা হয়েছে। |
| `/case-studies/viktor` (`case-studies.json`) | প্রাক্তন Grafit কর্মীদের `team-profile` পোর্ট্রেট (`portrait-grafit-jakub-startek-*`, `portrait-grafit-marcin-warno-*`, `portrait-grafit-krzysztof-kulma-*`) ও `slack-jakub-*` ছবি/নাম (মোট ৪২টি পোর্ট্রেট/ইমেজ ট্যাগ) | অননুমোদিত প্রাক্তন কর্মীদের সব পোর্ট্রেট ও `Jakub` নাম অপসারণ করা হয়েছে (ভুয়াভাবে Juel Rahman-এর ছবি বসানো হয়নি)। |

---

## ২. পরিবর্তিত ফাইল তালিকা
- `src/data/grafit/pages-core.json`
- `src/data/grafit/shell.json`
- `src/data/grafit/services.json`
- `src/data/grafit/solutions.json`
- `src/data/grafit/case-studies.json`
- `docs/PIXVARSE-FINAL-LEGACY-IDENTITY-CORRECTION-REPORT.md`

*(হোমপেজ, প্রোজেক্ট/কেস-স্টাডি প্রোডাক্ট স্ক্রিনশট, ব্লগ, ফুটার, হেডার ও মেগা-মেনু ডিজাইন অপরিবর্তিত রয়েছে।)*

---

## ৩. অনুমোদনের জন্য নোট (অন্যান্য পেজের ক্লায়েন্ট/কেস-স্টাডি প্রসঙ্গ)
- `/contact` পেজ থেকে সব অননুমোদিত টেস্টিমোনিয়াল, `150+` স্ট্যাটাস ও ক্লায়েন্ট লোগো সরানো হয়েছে।
- তবে হোমপেজ (`/`), `/clients`, `/fundraising`, `/case-studies/*` এবং `/projects/*`-এ থাকা মূল ১:১ Grafit ক্লোনের পোর্টফোলিও কেস-স্টাডি ও ক্লায়েন্ট লোগোগুলো (যেমন `Viktor`, `Callstack`, `Clay`, `Oneleet`) এই কাজের নির্দেশনা অনুযায়ী অক্ষত রাখা হয়েছে। পরবর্তীতে Pixvarse-এর নিজস্ব আসল প্রোজেক্ট দিয়ে এগুলো প্রতিস্থাপন করার জন্য আপনার নির্দেশনার অপেক্ষায় থাকলো।

---

## ৪. QA ও বিল্ড ফলাফল
- **`npx tsc --noEmit`:** ০টি এরর।
- **`npm run lint`:** ০টি এরর (১টি `@next/next/no-css-tags` ওয়ার্নিং `src/app/layout.tsx`-এ)।
- **`npm run build`:** সফল (**২৮৩/২৮৩** স্ট্যাটিক পেজ)।
- **Playwright Chromium QA (২০টি রুট + ডেস্কটপ/ট্যাবলেট/মোবাইল):**
  - `Routes tested: 20`, `Routes with issues: 0`, `Viewport overflow issues: 0`।
  - কোনো পেজে `ce51a81c...`, `startek-1-1.png`, `portrait-grafit-`, `slack-jakub-`, বা প্রাক্তন Grafit কর্মীর ছবি পাওয়া যায়নি।
  - `/images/founder/juel-rahman.jpg` সব প্রাসঙ্গিক পেজে সফলভাবে লোড হয়েছে।
  - `/contact` পেজে `Juel Rahman`, `Founder & CEO`, `support@pixvarse.com`, `01304555973` সঠিকভাবে প্রদর্শিত হচ্ছে এবং পুরোনো কোনো টেস্টিমোনিয়াল/লোগো নেই।
