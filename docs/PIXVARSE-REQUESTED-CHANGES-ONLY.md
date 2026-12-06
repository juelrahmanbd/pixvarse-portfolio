# Pixvarse অনুমোদিত পরিবর্তন রিপোর্ট (PIXVARSE-REQUESTED-CHANGES-ONLY)

**তারিখ:** ৬ ডিসেম্বর ২০২৬  
**ব্রাঞ্চ:** `main` (`git@github.com:juelrahmanbd/pixvarse-portfolio`)

---

## ১. শুধুমাত্র অনুমোদিত ৩টি পরিবর্তন

### ১) পূর্ববর্তী ফুটার পুনরুদ্ধার (Pixvarse লোগোসহ)
- **পরিবর্তিত ফাইল:** `src/data/grafit/shell.json`, `src/components/grafit/GrafitGlobalShell.tsx`
- কমিট `399cdbd`-এ থাকা হুবহু পূর্ববর্তী ফুটারের লেআউট, কলাম (`SOLUTIONS`, `OUR WORK`, `PIXVARSE`, `EXPLORE`, `SOCIAL`), স্পেসিং, টাইপোগ্রাফি, কালার, `CERTIFIED PARTNERS`, `Explore AI Summary`, লিঙ্ক ও রেসপন্সিভ আচরণ পুনরুদ্ধার করা হয়েছে।
- শুধুমাত্র পুরোনো Grafit সিগনেট SVG লোগোর বদলে অনুমোদিত **Pixvarse** সিগনেট লোগো (`aria-label="PIXVARSE"`) এবং Grafit ব্র্যান্ড টেক্সট (`Grafit` → `Pixvarse`, `grafit.agency` → `pixvarse.com`, `© 2026 Pixvarse. All rights reserved.`) আপডেট করা হয়েছে।

### ২) হোমপেজ থেকে অননুমোদিত "Leadership" সেকশন অপসারণ
- **পরিবর্তিত ফাইল:** `src/app/page.tsx`
- হোমপেজ (`/`) থেকে কেবল `<FounderProfileSection variant="dark" compact />` ("Leadership") সেকশনটি সরানো হয়েছে।
- `/clients`, `/manifesto`, ও ব্লগের অনুমোদিত ফাউন্ডার প্রোফাইল ও ছবি অপরিবর্তিত রাখা হয়েছে।

### ৩) হেডার মেগা-মেনু হোভার অ্যানিমেশন ঠিক করা
- **পরিবর্তিত ফাইল:** `public/grafit/scripts/Navbar.astro_astro_type_script_index_0_lang.BudeXgas.js`
- `.nav-desktop-wrap .nav-contain` থেকে মাউস সরানোর সময় তাৎক্ষণিক বন্ধ হওয়া ও ফ্লিকারিং রোধ করতে `160ms` হোভার-গ্রেস টাইমার (`CLOSE_GRACE_MS = 160`) যুক্ত করা হয়েছে, যা মেনু কলামের ভেতরে বা ড্রপডাউনে কার্সর নেওয়ার সাথে সাথেই বাতিল হয়।
- `isSolid()` ডায়নামিক করা হয়েছে যাতে রাউট পরিবর্তনেও স্ক্রল ও মেগা-মেনু স্টেট স্থিতিশীল থাকে; মোবাইল মেনু আচরণ ও সকল মেনু লিঙ্ক/লেবেল অপরিবর্তিত রাখা হয়েছে।

---

## ২. যাচাইকরণ ও সীমাবদ্ধতা নিশ্চিতকরণ
- **অপরিবর্তিত অংশ:** হোমপেজের অন্য কোনো সেকশন, সার্ভিস পেজ, ব্লগ ডিজাইন বা আর্টিকেল, অন্যান্য পেজের ফাউন্ডার প্রোফাইল, কালার, টাইপোগ্রাফি বা ন্যাভিগেশন লেবেল পরিবর্তন করা হয়নি।
- **`npx tsc --noEmit`:** ০টি এরর।
- **`npm run lint`:** ০টি এরর (১টি `@next/next/no-css-tags` ওয়ার্নিং `src/app/layout.tsx`-এ)।
- **`npm run build`:** সফল (**২৮৩/২৮৩** স্ট্যাটিক পেজ)।
- **Playwright QA:**
  - হোমপেজে `leadershipCount: 0`, `/clients`-এ `clientsLeadership: 1`।
  - ফুটারে `footerPixvarseLogo: true`, `© 2026 Pixvarse. All rights reserved.`, `footerGrafitText: 0`।
  - ডেস্কটপ মেগা-মেনু হোভার ওপেন (`opacity: 1`, `stackHeight: 243`), কলাম জুড়ে কার্সর মুভমেন্টে স্থিতিশীল (`active: true`), `Our Work`-এ স্মুথ সুইচ, ও বাইরে সরলে ক্লিন ক্লোজ (`stackHeight: 0`)।
  - মোবাইল মেনু টগল (`aria-expanded="true"`) কার্যকর।
