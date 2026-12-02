# Hostinger প্রোডাকশন ডিপ্লয়মেন্ট ফিক্স রিপোর্ট — PIXVARSE

**তারিখ:** ২ ডিসেম্বর ২০২৬  
**প্রকল্প ডিরেক্টরি:** `D:\Grafit-Local-Recreation`  
**GitHub রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main` ব্রাঞ্চ)  
**টার্গেট লাইভ ডোমেইন:** `https://pixvarse.com/`  
**টার্গেট রানটাইম:** Hostinger Node.js 20.x

---

## ১. মূল কারণ (Root Cause)

Hostinger-এ কমিট `746abef0` (`746abef`) ডিপ্লয় করতে গিয়ে ৩টি মূল কারণে বিল্ড ও কনফিগারেশন লোডিং ব্যর্থ হয়েছিল:

1. **TypeScript কনফিগারেশন কম্পাইলেশন ত্রুটি (`next.config.ts`):** Hostinger বিল্ড এনভায়রনমেন্টে `next.config.ts` রানটাইমে ট্রান্সপাইল করে `next.config.compiled.js` তৈরি হয়, যা টেম্পোরারি হ্যাশ মডিউল `6b0edea80730f.next.config` ইমপোর্ট করার চেষ্টা করে `ERR_MODULE_NOT_FOUND` ত্রুটি দিয়ে ক্র্যাশ করে।
2. **Next.js `16.4.6` ও Turbopack / SWC GLIBC অসামঞ্জস্য:** কমিট `746abef`-এ `"next": "^16.4.6"` ব্যবহৃত হয়েছিল। Next.js 16 ডিফল্টভাবে Turbopack দিয়ে বিল্ড চালায়, `engines.node` হিসেবে `>=20.9.0` চায়, এবং এর নেটিভ বাইনারি `@next/swc-linux-x64-gnu@16.4.6` Hostinger-এর পুরোনো Linux `GLIBC` ভার্সনের সাথে সামঞ্জস্যপূর্ণ না হওয়ায় SWC বাইনারি লোড হতে ব্যর্থ হয়ে WASM fallback-এ পড়ে (যা Turbopack-এ সাপোর্টেড নয়)। উল্লেখযোগ্যভাবে, প্রি-মাইগ্রেশন কাজের সাইট (`origin/backup/pre-grafit-migration`, কমিট `ac0ce40`) Hostinger-এ Next.js 15 + `next.config.mjs` দিয়ে সফলভাবে চলত।
3. **টেম্পোরারি কনফিগারেশন ফাইল ইগনোর রুলে অনুপস্থিতি:** `.gitignore`-এ `.next.config*`, `*.next.config*` এবং `*.compiled.js` প্যাটার্ন ছিল না।

---

## ২. যেসব ফাইল অপসারণ করা হয়েছে (Files Removed)

- `next.config.ts` — সম্পূর্ণভাবে অপসারণ করে এর জায়গায় `next.config.mjs` তৈরি করা হয়েছে।
- `.next/` এবং `tsconfig.tsbuildinfo` — পুরোনো লোকাল বিল্ড আর্টিফ্যাক্ট পরিষ্কার করা হয়েছে।
- যাচাই: গিট ওয়ার্কট্রি ও ব্রাঞ্চ হিস্ট্রিতে কোনো `6b0edea80730f.next.config.ts` বা `*.compiled.js` ফাইল ট্র্যাক করা ছিল না (লোকাল ও রিমোট হিস্ট্রি উভয়ই যাচাইকৃত)।

---

## ৩. `.gitignore` পরিবর্তনসমূহ

ডুপ্লিকেট বা কনফ্লিক্ট ছাড়াই `.gitignore` ফাইলে নিচের রুলসমূহ নিশ্চিত করা হয়েছে:

```gitignore
# next.js
.next/
/out/
.next.config*
*.next.config*
*.compiled.js
```

এর ফলে `.next/`, জেনারেটেড হ্যাশড কনফিগ ফাইল এবং `*.compiled.js` কখনোই গিটে কমিট হবে না।

---

## ৪. Next.js কনফিগারেশন মাইগ্রেশন (`next.config.ts` → `next.config.mjs`)

পূর্বের `next.config.ts`-এর সব অপশন হুবহু সংরক্ষণ করে স্ট্যান্ডার্ড JavaScript ESM ফরম্যাটে [next.config.mjs](file:///D:/Grafit-Local-Recreation/next.config.mjs) তৈরি করা হয়েছে (ফলে আর কোনো TypeScript-টু-JS রানটাইম কম্পাইলেশনের প্রয়োজন নেই):

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

---

## ৫. Next.js ভার্সন

- **পূর্বের ভার্সন:** `next: "^16.4.6"`
- **বর্তমান স্থিতিশীল ভার্সন:** **`next: "15.5.29"`** (অফিশিয়াল Next.js 15 LTS ব্যাকপোর্ট রিলিজ, `npm view next dist-tags` অনুযায়ী `"backport": "15.5.29"`।)
- **কেন `15.5.29` নির্বাচন করা হয়েছে:**
  - `engines.node`: `^18.18.0 || ^19.8.0 || >= 20.0.0` (Hostinger Node.js 20.x-এর সব প্যাচ ভার্সনের সাথে ১০০% সামঞ্জস্যপূর্ণ; যেখানে `16.4.6` ন্যূনতম `>=20.9.0` দাবি করে)।
  - বিল্ড সিস্টেম: Webpack নেটিভলি ব্যবহার করে (`next build`), Turbopack-এর লোকাল পোর্ট/সকেট সীমাবদ্ধতা বা WASM ক্র্যাশ ছাড়াই।
  - React `19.3.1`, TypeScript `5.8.3`, `@tailwindcss/postcss@4.3.5`, `framer-motion@12.0.0`, ও `gsap@3.15.1`-এর সাথে সম্পূর্ণ কম্প্যাটিবল।

---

## ৬. SWC কম্প্যাটিবিলিটি সমাধান (SWC Compatibility Resolution)

- `next@15.5.29`-এর সাথে সম্পূর্ণ ম্যাচ করে `package-lock.json` আপডেট করা হয়েছে:
  - `@next/swc-linux-x64-gnu`: `15.5.29`
  - `@next/swc-linux-x64-musl`: `15.5.29`
  - `@next/swc-wasm-nodejs`: **`15.5.29`** (`package.json`-এর `optionalDependencies`-এ যুক্ত করা হয়েছে)
- Linux সার্ভারে নেটিভ `@next/swc-linux-x64-gnu@15.5.29` কাজ করলে সেটি ব্যবহৃত হবে; আর যদি কোনো কন্টেইনারে GLIBC অসামঞ্জস্য ঘটে, তবুও Next.js `15.5.29` (Webpack) প্রি-ইনস্টলড **`@next/swc-wasm-nodejs@15.5.29`** ব্যবহার করে নির্বিঘ্নে প্রোডাকশন বিল্ড সম্পন্ন করতে পারবে।

---

## ৭. ডিপেন্ডেন্সি পরিবর্তনসমূহ (Dependency Changes)

[package.json](file:///D:/Grafit-Local-Recreation/package.json) ও [eslint.config.mjs](file:///D:/Grafit-Local-Recreation/eslint.config.mjs)-এ পরিবর্তিত প্যাকেজসমূহ:

- `next`: `^16.4.6` → **`15.5.29`**
- `eslint-config-next`: `^16.4.6` → **`15.5.29`**
- `@next/swc-wasm-nodejs`: **`15.5.29`** (`optionalDependencies`-এ যুক্ত)
- `@eslint/eslintrc`: **`^3.3.1`** (`devDependencies`-এ যুক্ত, যাতে ESLint 9 `FlatCompat` সঠিকভাবে `next/core-web-vitals` ও `next/typescript` লোড করতে পারে)
- `react` (`^19.3.1`) ও `react-dom` (`^19.3.1`) অপরিবর্তিত রাখা হয়েছে এবং `eslint.config.mjs`-এ `.next/**` গ্লোবাল ইগনোর আলাদা অবজেক্ট হিসেবে সংযোজন করা হয়েছে।
- `npm.cmd install --include=optional` চালিয়ে `package-lock.json` সম্পূর্ণ সঠিকভাবে রি-জেনারেট করা হয়েছে।

---

## ৮. বিল্ড ফলাফল (Production Build Results)

কমান্ড: `npm.cmd run build` (`next build`, Next.js `15.5.29`):
- **ফলাফল:** **সফল (`exit 0`)**
- কম্পাইলেশন সময়: `3.2s`
- স্ট্যাটিক/ডায়নামিক পেজ জেনারেশন: **`50/50` রুট সফলভাবে বিল্ড সম্পন্ন হয়েছে** (শূন্য ত্রুটি)।
- `next.config.mjs` সফলভাবে লোড হয়েছে এবং প্রোডাকশন সার্ভার (`npm.cmd run start:local`) **`Ready in 445ms`** স্টার্ট দিয়েছে।
- অতিরিক্ত এন্ড-টু-এন্ড যাচাই (`npx.cmd playwright test --reporter=list`): **`4 passed (1.1m)`** — সব রুট `HTTP 200`, শূন্য কনসোল ত্রুটি, শূন্য ব্রোকেন অ্যাসেট এবং সব ভিউপোর্টে শূন্য হরাইজন্টাল ওভারফ্লো।

---

## ৯. TypeScript ফলাফল

কমান্ড: `npm.cmd run typecheck` (`tsc --noEmit`):
- **ফলাফল:** **সফল (`exit 0`)**, কোনো টাইপ এরর নেই।

---

## ১০. ESLint ফলাফল

কমান্ড: `npm.cmd run lint` (`eslint`):
- **ফলাফল:** **সফল (`exit 0`)**, `.next/` থাকা অবস্থাতেও শূন্য লিন্ট এরর বা ওয়ার্নিং।

---

## ১১. Git কমিট

- লোকাল রিপোজিটরি (`D:\Grafit-Local-Recreation`, ব্রাঞ্চ `master`): **`9751cf7`** (`fix: resolve Hostinger Next.js production deployment`)
- রিমোট রিপোজিটরি (`main` ব্রাঞ্চ, ফিক্স কমিট): **`918e4f0`** (`fix: resolve Hostinger Next.js production deployment`) — এই ডকুমেন্টেশন রিপোর্ট (`docs/HOSTINGER_DEPLOYMENT_FIX_REPORT.md`) এর পরবর্তী ডক কমিটে যুক্ত হয়েছে।

---

## ১২. GitHub পুশ স্ট্যাটাস

- **রিপোজিটরি:** `git@github.com:juelrahmanbd/pixvarse-portfolio.git`
- **ব্রাঞ্চ:** `main`
- **স্ট্যাটাস:** ফোর্স পুশ ছাড়াই সফলভাবে পুশ সম্পন্ন (`b4c6a55..918e4f0  main -> main`), এবং `git ls-remote origin refs/heads/main` দ্বারা `918e4f0545bfe07fd16cc363d52f10de4a9b194f` যাচাইকৃত। পূর্ববর্তী `backup/pre-grafit-migration` ও `backup/grafit-recreation` ব্রাঞ্চ অপরিবর্তিত আছে।

---

## ১৩. Hostinger ডিপ্লয়মেন্ট স্ট্যাটাস

- **বাস্তব অবস্থা:** এই এনভায়রনমেন্টে সংযুক্ত Hostinger MCP টোকেনটি অন্য অ্যাকাউন্ট (`u431534709`)-এর সাথে যুক্ত, যেখানে `pixvarse.com` হোস্ট করা নেই (`No website found for domain: pixvarse.com`)। ফলে Hostinger hPanel-এর ভেতরের সরাসরি বিল্ড লগ বা অটো-ডিপ্লয় ট্রিগার এখান থেকে দেখা বা চালানো সম্ভব নয়।
- GitHub-এ ফিক্স (`next.config.mjs` + `next@15.5.29` + `@next/swc-wasm-nodejs@15.5.29` + আপডেটেড `package-lock.json`) পুশ করা হয়ে গেছে।

---

## ১৪. লাইভ ওয়েবসাইট যাচাই (`https://pixvarse.com/`)

কমিট `918e4f0` পুশ করার ৪৫ সেকেন্ড পর সরাসরি `Invoke-WebRequest` (`Cache-Control: no-cache`) দিয়ে লাইভ ডোমেইন যাচাই করা হয়েছে:

- `https://pixvarse.com/` → `HTTP 200` (`SERVER=hcdn`, **`X-Hcdn-Cache-Status: HIT`**), এখনো পূর্বের সাইটের ক্যাশড সংস্করণ দেখাচ্ছে: `<title>Pixvarse — Independent Digital Development Studio | Juel Rahman</title>` (`LEN=159512`, `HAS_WP_FLAGSHIP=False`, `HAS_FOUNDER_JPG=False`)।
- `https://pixvarse.com/services/wordpress-development` → `404 Not Found`।
- `https://pixvarse.com/contact` → `404 Not Found`।
- ক্যাশ বাইপাস টেস্ট (`https://pixvarse.com/?cb=<random>`) → `HTTP 200`, `X-Hcdn-Cache-Status: DYNAMIC`, `<title>Coming soon</title>` (`LEN=42558`)।
- হেডলেস ব্রাউজার অ্যাক্সেস → Hostinger অ্যান্টি-বট প্রোটেকশন পেজ (`HTTP 403`: `"Checking your browser before accessing. Just a moment..."`) রিটার্ন করে।

**সিদ্ধান্ত:** **`https://pixvarse.com/`-এ নতুন অ্যাপ্লিকেশনটি এখনো লাইভ হয়নি**; অরিজিন সার্ভারে বর্তমানে `"Coming soon"` রেসপন্স আসছে এবং রুট ডোমেইনে Hostinger CDN ক্যাশ (`HIT`) পুরোনো ভার্সন পরিবেশন করছে।

---

## ১৫. অবশিষ্ট করণীয় (Remaining Issues / Actions Required)

কোড ও ডিপেন্ডেন্সি পর্যায়ের সব প্রযুক্তিগত ত্রুটি সম্পূর্ণভাবে সমাধান করা হয়েছে। এখন লাইভ `https://pixvarse.com/` চালু করতে `pixvarse.com`-এর Hostinger hPanel থেকে কেবল নিচের ৩টি ধাপ সম্পন্ন করতে হবে:

1. **Hostinger hPanel → Node.js / Git Deployment**-এ গিয়ে নতুন `main` ব্রাঞ্চ থেকে ম্যানুয়ালি **Deploy / Rebuild** ট্রিগার করুন (যাতে `next.config.mjs` ও `next@15.5.29` সহ `npm ci` / `npm install --include=optional && npm run build && npm start` চলে)।
2. Build Command হিসেবে `npm run build` এবং Start Command হিসেবে `npm run start` (Node.js 20.x নির্বাচিত) নিশ্চিত করুন।
3. ডিপ্লয় সম্পন্ন হওয়ার পর Hostinger **CDN / hCache → Purge All Cache** চালান, যাতে পুরোনো `HIT` ক্যাশ সরে গিয়ে নতুন Pixvarse প্রোডাকশন সাইট প্রদর্শিত হয়।
