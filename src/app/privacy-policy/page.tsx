import type { Metadata } from "next";
import { PIXVARSE_BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy | Pixvarse",
  description:
    "Privacy policy and inquiry data handling notice for Pixvarse, a digital development agency in Dhaka, Bangladesh.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/privacy-policy` },
};

const SECTIONS = [
  {
    id: "s1",
    title: "1. Agency Identity & Scope",
    body: `This Privacy Policy governs pixvarse.com, operated by Pixvarse (founded by Juel Rahman in Dhaka, Bangladesh). For privacy questions, contact ${PIXVARSE_BRAND.contact.primaryEmail} or ${PIXVARSE_BRAND.contact.supportEmail}.`,
  },
  {
    id: "s2",
    title: "2. Information You Provide",
    body: "When you contact Pixvarse via email, WhatsApp, or project inquiry forms, only the details you voluntarily submit (name, email address, company name, scope, and project notes) are used to evaluate and respond to your inquiry.",
  },
  {
    id: "s3",
    title: "3. Browser Cookies & Preferences",
    body: "Pixvarse stores your cookie consent preferences (Essential, Analytics, Marketing) locally in your browser's storage. No third-party ad trackers are loaded automatically.",
  },
  {
    id: "s4",
    title: "4. Contact Form Dispatch Notice",
    body: "Our contact page validates your inquiry on the client and provides direct mailto (contact@pixvarse.com) and WhatsApp (+880 1304555973) handoff links until a dedicated server mailer endpoint is connected.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">LEGAL</p>
        <h1 className="mt-4 text-4xl font-normal tracking-tight sm:text-6xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-zinc-400">
          Pixvarse · {PIXVARSE_BRAND.location.display} · {PIXVARSE_BRAND.contact.primaryEmail}
        </p>

        <div className="mt-12 space-y-10 border-t border-white/10 pt-10">
          {SECTIONS.map((sec) => (
            <section key={sec.id} className="space-y-2">
              <h2 className="text-xl font-medium text-white">{sec.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-300">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
