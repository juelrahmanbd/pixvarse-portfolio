# Pixvarse সামগ্রিক আইডেন্টিটি, ইমেজ ও সার্ভিস অডিট ইনভেন্টরি (PHASE 1)

**অডিটের তারিখ:** ৬ ডিসেম্বর ২০২৬  
**ওয়েবসাইট:** `https://pixvarse.com/`  
**রিপোজিটরি:** `https://github.com/juelrahmanbd/pixvarse-portfolio` (`main`)

---

## ১. আবিষ্কৃত পুরোনো/অননুমোদিত ব্যক্তিগত পোর্ট্রেট ও পরিবর্তন ম্যাপ

| পেজ / ফাইল | বর্তমান ইমেজ URL | ধরন | বর্তমান কন্টেন্ট / অল্ট টেক্সট | করণীয় পদক্ষেপ | কারণ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/case-studies/callstack` (`case-studies.json`) | `/grafit/sanity/3bd32699892a29df5001c109a5560e7f11739e85-400x400-a5f2cfd0.heif` | পুরোনো Founder পোর্ট্রেট (`.heif`) | `Juel Rahman — Founder & CEO at PIXVARSE` | `/images/founder/juel-rahman.webp` দিয়ে প্রতিস্থাপন | এখানে Founder & CEO হিসেবে Juel Rahman প্রদর্শিত, তাই অনুমোদিত ফাউন্ডার ছবি প্রয়োজন |
| `/manifesto` (`pages-core.json`) | `/grafit/images/manifesto/founder-jakub.jpg` + `signature-jakub.svg` | পুরোনো Founder পোর্ট্রেট ও সিগনেচার | `Juel Rahman — Founder & CEO` | `/images/founder/juel-rahman.webp` ব্যবহার এবং `signature-jakub.svg` অপসারণ | Jakub-এর ছবি ও স্বাক্ষর সরিয়ে Juel Rahman-এর আসল ছবি স্থাপন |
| `/manifesto` (`pages-core.json`) | `/grafit/images/manifesto/founder-marcin.png` + `signature-marcin.svg` | পুরোনো Co-founder পোর্ট্রেট | `Juel Rahman — Founder` (দ্বিতীয় ফিগার) | সম্পূর্ণ দ্বিতীয় `<figure>` ব্লক অপসারণ | Juel Rahman একমাত্র Founder & CEO; দ্বিতীয় ডুপ্লিকেট/প্রাক্তন সহ-প্রতিষ্ঠাতা ব্লক অপ্রয়োজনীয় |
| `/saas-showcase` ও `/saas-showcase/*` (২১৬টি স্থানে) | `/grafit/images/j-startek-4-3.png` | পুরোনো Founder পোর্ট্রেট | `alt="Juel Rahman"` | `/images/founder/juel-rahman.webp` দিয়ে প্রতিস্থাপন | সব SaaS শোকেস পেজে Juel Rahman-এর নামের পাশে পুরোনো ছবি ছিল |
| `/careers/{senior-project-manager, growth-expert, marketing-lead}` (`careers.json`) | `/grafit/sanity/780f453da7143f37c440dbbfa8d4ea05b89513fc-223x223-ee1e3216.heif` (৩টি স্থানে) | পুরোনো Founder/টিম পোর্ট্রেট (`.heif`) | `alt="Juel Rahman"` | `/images/founder/juel-rahman.webp` দিয়ে প্রতিস্থাপন | জব পোস্টে Juel Rahman-এর নামের সাথে পুরোনো ছবি ছিল |
| `src/data/brand.ts`, `FounderProfileSection.tsx`, `BlogIndexClient.tsx`, `BlogArticleView.tsx`, `/contact`, `/blog`, `/careers`, `shell.json`, `services.json`, `solutions.json` | `/images/founder/juel-rahman.jpg` | আগের অনুমোদিত JPG পোর্ট্রেট | `Juel Rahman — Founder & CEO` | `/images/founder/juel-rahman.webp`-এ আপডেট | নির্ধারিত `.webp` ফাউন্ডার ছবি সর্বত্র একরকম রাখার জন্য |
| `shell.json` (`navbarHtml`) | `/grafit/astro/grafit-team.QVUJtgt9.png` (২টি স্থানে) | পুরোনো Grafit টিমের গ্রুপ ছবি | `Group of young men... / Pixvarse team gathered outdoors.` | টিম ছবিটি অপসারণ (বা প্রোমোশনাল/অননুমোদিত টিম ফটো না রাখা) | এটি Grafit-এর আসল পোলিশ টিমের ছবি, Pixvarse-এর নয় |
| `/case-studies/*`, `/projects/*` | `Mike Grabowski`, `Peggy Rayzis`, `Fryderyk Wiatrowski`, `Konrad Szczygieł`, এবং প্রোডাক্ট স্ক্রিনশট/লোগো | ক্লায়েন্ট/প্রোজেক্ট অ্যাসেট | নির্দিষ্ট ক্লায়েন্ট প্রোজেক্টের অংশ | **সংরক্ষিত (অক্ষত রাখা হয়েছে)** | এগুলো ভুয়া নয় এবং নির্দিষ্ট প্রোজেক্ট/কেস-স্টাডির মূল অংশ; ফাউন্ডার ছবি দিয়ে প্রতিস্থাপন করা হবে না |

---

## ২. লোকেশন, কন্টাক্ট ও সার্ভিস আর্কিটেকচার পরিবর্তন ম্যাপ

| বিষয় | বর্তমান অবস্থা | প্রয়োজনীয় পরিবর্তন |
| :--- | :--- | :--- |
| **লোকেশন (`Dhaka, Bangladesh`)** | `brand.ts`, `layout.tsx` JSON-LD, `FounderProfileSection.tsx`, `/contact`-এ শহর/দেশ নেই | `Dhaka, Bangladesh` যোগ করা (`layout.tsx` `Organization` schema, `FounderProfileSection`, `/contact`, `brand.ts`) — কোনো রাস্তার ঠিকানা বা পোস্টাল কোড ছাড়া |
| **কন্টাক্ট তথ্য** | `support@pixvarse.com` ও `01304555973` | সর্বত্র `mailto:support@pixvarse.com` ও `tel:01304555973` অপরিবর্তিত ও সামঞ্জস্যপূর্ণ রাখা |
| **WordPress সার্ভিস** | ১১টি সার্ভিস আছে (`website-development`, `webflow-development`, `website-migration` ইত্যাদি), কিন্তু কোনো `/services/wordpress-development` নেই | বিদ্যমান সার্ভিস ডিজাইন সিস্টেম ও টেমপ্লেট অনুসরণ করে `/services/wordpress-development` তৈরি, `Services` মেগা-মেনু (`Development` ক্যাটাগরি) ও মোবাইল মেনুতে যুক্ত করা, রিলেটেড সার্ভিসে ইন্টারনাল লিঙ্ক ও `sitemap.xml`-এ যোগ করা |
