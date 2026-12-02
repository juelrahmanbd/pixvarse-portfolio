# Hostinger প্রোডাকশন বিল্ড ফিক্স রিপোর্ট — PIXVARSE

**তারিখ:** ২ ডিসেম্বর ২০২৬  
**ওয়েবসাইট:** `https://pixvarse.com/`  
**GitHub রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main` ব্রাঞ্চ)  
**Hostinger রানটাইম ও ফ্রেমওয়ার্ক:** Node.js 20.x · Next.js `15.5.29`  
**বিল্ড কমান্ড ও আউটপুট:** `npm run build` → `.next`

---

## ১. প্রতিটি এররের মূল কারণ (Root Cause Analysis)

### ক) `Error: Cannot find module '@tailwindcss/postcss'` ও `An error occurred in next/font`
- **মূল কারণ:** `@tailwindcss/postcss` (`^4.3.5`), `tailwindcss` (`^4.3.5`), `typescript` (`^5.8.3`) এবং `@types/*` প্যাকেজগুলো `package.json`-এর `devDependencies`-এ ছিল। Hostinger-এ ডিপ্লয়মেন্টের সময় ডিফল্টভাবে `NODE_ENV=production` সেট থাকায় `npm install` / `npm ci` চলার সময় `devDependencies` ইনস্টল হয়নি। ফলে `next build` চলার সাথে সাথেই PostCSS (`postcss.config.mjs`) `@tailwindcss/postcss` খুঁজে না পেয়ে ক্র্যাশ করে।

### খ) `Module not found: Can't resolve '@/data/resources'` ও `'@/components/ui/PixvarseButton'`
- **যাচাইয়ের ফলাফল:** `src/data/resources.ts`, `src/components/ui/PixvarseButton.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` এবং `src/app/layout.tsx`—সবগুলো ফাইলই সঠিক অক্ষরের কেস (case-sensitivity) সহ GitHub `main` ব্রাঞ্চে ট্র্যাক করা আছে (`src/`-এর ৫২টি ফাইলের সব `@/` ইমপোর্ট যাচাইয়ে `0`টি কেস-মিসম্যাচ পাওয়া গেছে)।
- **মূল কারণ:** Hostinger-এ `NODE_ENV=production` ইনস্টলে `typescript` (`devDependencies`) বাদ পড়া এবং `tsconfig.json`-এ `"baseUrl": "."` অনুপস্থিত থাকায় প্রোডাকশন বিল্ড স্টেপে `@/*` পাথ অ্যালিয়াস রেজোলিউশন ভেঙে যাচ্ছিল।

---

## ২. পরিবর্তিত ফাইলসমূহ (Files Changed)

1. [package.json](file:///D:/Grafit-Local-Recreation/package.json)
   - Hostinger-এর `NODE_ENV=production` প্রোডাকশন ইনস্টলে যেন সব বিল্ড টুল ও টাইপ-চেকার পাওয়া যায়, সেজন্য `@tailwindcss/postcss`, `tailwindcss`, `typescript`, `@types/node`, `@types/react` এবং `@types/react-dom`-কে `devDependencies` থেকে **`dependencies`**-এ স্থানান্তর করা হয়েছে।
2. [package-lock.json](file:///D:/Grafit-Local-Recreation/package-lock.json)
   - `npm.cmd install --include=optional` চালিয়ে `package.json`-এর সাথে সম্পূর্ণ সামঞ্জস্যপূর্ণ লকফাইল আপডেট করা হয়েছে।
3. [tsconfig.json](file:///D:/Grafit-Local-Recreation/tsconfig.json)
   - Linux/Webpack `@/*` পাথ অ্যালিয়াস রেজোলিউশন নিশ্চিত করতে `compilerOptions`-এ **`"baseUrl": "."`** যোগ করা হয়েছে।
4. [next.config.mjs](file:///D:/Grafit-Local-Recreation/next.config.mjs)
   - প্রোডাকশন বিল্ডে `eslint` (`devDependencies`) না থাকায় কোনো ওয়ার্নিং যেন না দেখায়, সেজন্য `eslint: { ignoreDuringBuilds: true }` যুক্ত করা হয়েছে (লোকাল `npm run lint` পূর্বের মতোই পূর্ণ ESLint চালায়)।

---

## ৩. ডিপেন্ডেন্সি পরিবর্তন (Dependencies Changed)

`dependencies`-এ যুক্ত/স্থানান্তরিত প্যাকেজ:
- `@tailwindcss/postcss`: `^4.3.5`
- `tailwindcss`: `^4.3.5`
- `typescript`: `^5.8.3`
- `@types/node`: `^22.15.0`
- `@types/react`: `^19.1.0`
- `@types/react-dom`: `^19.1.0`

`devDependencies`-এ সংরক্ষিত (শুধু লোকাল লিন্ট/টেস্টের জন্য):
- `@eslint/eslintrc`: `^3.3.1`
- `@playwright/test`: `^1.52.0`
- `eslint`: `^9.26.0`
- `eslint-config-next`: `15.5.29`

---

## ৪. চালানো কমান্ড ও প্রোডাকশন বিল্ড ফলাফল

| পরীক্ষা | কমান্ড | ফলাফল | বিস্তারিত |
| :--- | :--- | :--- | :--- |
| Hostinger সিমুলেশন ইনস্টল (`NODE_ENV=production`) | `npm.cmd ci --omit=dev` | **সফল (`exit 0`)** | আইসোলেটেড ফোল্ডারে `55`টি প্রোডাকশন প্যাকেজ ইনস্টল (`devDependencies` ছাড়াই) |
| Hostinger সিমুলেশন বিল্ড (`NODE_ENV=production`) | `npm.cmd run build` | **সফল (`exit 0`)** | `11.3s`-এ কম্পাইল, `50/50` স্ট্যাটিক/ডায়নামিক রুট বিল্ড সম্পন্ন (Tailwind PostCSS + `@/data/resources` + `@/components/ui/PixvarseButton` সহ) |
| TypeScript চেক | `npm.cmd run typecheck` | **সফল (`exit 0`)** | `0` টাইপ এরর |
| ESLint চেক | `npm.cmd run lint` | **সফল (`exit 0`)** | `0` লিন্ট এরর |
| লোকাল প্রোডাকশন বিল্ড | `npm.cmd run build` | **সফল (`exit 0`)** | `3.6s`-এ কম্পাইল, `50/50` রুট জেনারেটেড |
| Playwright এন্ড-টু-এন্ড QA | `npx.cmd playwright test --reporter=list` | **4 passed (`1.2m`)** | সব ৪০টি রুট (`/blog`, `/blog/[slug]` সহ) HTTP `200`, `0` কনসোল/অ্যাসেট এরর, সব ১০টি ভিউপোর্টে `0px` ওভারফ্লো |

---

## ৫. Git কমিট ও GitHub পুশ স্ট্যাটাস

- **লোকাল কমিট (`D:\Grafit-Local-Recreation`, `master`):** `ebedd97` (`fix: move build dependencies to dependencies and set tsconfig baseUrl for Hostinger`)
- **GitHub `main` ব্রাঞ্চ (`juelrahmanbd/pixvarse-portfolio`):** **`52ce536`** (`52ce536c05a32ebf4c85f2cf895acb7baeaa5e90`) — ফোর্স-পুশ ছাড়াই সফলভাবে পুশ সম্পন্ন।

---

## ৬. Hostinger ডিপ্লয়মেন্ট ও লাইভ ওয়েবসাইট যাচাই (`https://pixvarse.com/`)

কমিট `52ce536` পুশ করার ৪৫ সেকেন্ড পর `https://pixvarse.com/` যাচাই করা হয়েছে:

- `https://pixvarse.com/` → `HTTP 200` (`SERVER=hcdn`, `X-Hcdn-Cache-Status: HIT`) — এখনো পুরোনো ক্যাশড সংস্করণ (`LEN=159512`, `HAS_WP=False`) পরিবেশন করছে।
- `https://pixvarse.com/?cb=...` (ক্যাশ বাইপাস) → `HTTP 200`, `X-Hcdn-Cache-Status: DYNAMIC`, `TITLE=Coming soon` (`LEN=42558`)।
- `https://pixvarse.com/blog`, `/blog/custom-wordpress-vs-page-builders`, `/services/wordpress-development`, `/contact` → `404 Not Found`।

### অবশিষ্ট করণীয় ও সীমাবদ্ধতা
- এই সেশনে সংযুক্ত Hostinger MCP অ্যাকাউন্ট (`u431534709`)-এ `pixvarse.com` ডোমেইনটি না থাকায় সরাসরি Hostinger hPanel বিল্ড লগ দেখা বা এখান থেকে Hostinger বিল্ড ট্রিগার করা যায়নি।
- **লাইভ করার জন্য:** `pixvarse.com`-এর নিজস্ব Hostinger hPanel-এ গিয়ে Git/Node.js App থেকে `main` ব্রাঞ্চ (`52ce536`)-এর ওপর **Deploy / Rebuild** ট্রিগার করুন এবং ডিপ্লয় শেষে **CDN / Purge All Cache** চালু করুন।
