import type { Metadata } from "next";
import { PIXVARSE_BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "GDPR & Data Protection | Pixvarse",
  description:
    "GDPR data protection commitments and contact rights for Pixvarse clients and international partners.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/gdpr` },
};

export default function GdprPage() {
  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">LEGAL</p>
        <h1 className="mt-4 text-4xl font-normal tracking-tight sm:text-6xl">GDPR &amp; Data Protection</h1>
        <div className="mt-10 space-y-6 border-t border-white/10 pt-10 text-sm leading-relaxed text-zinc-300">
          <p>
            Pixvarse works with businesses and partner agencies worldwide, including EU-based organizations subject to Regulation (EU) 2016/679 (GDPR). We respect your rights to access, rectify, restrict, port, or erase any project inquiry information shared with us.
          </p>
          <p>
            To exercise any data protection right, contact{" "}
            <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="underline hover:text-white">
              {PIXVARSE_BRAND.contact.primaryEmail}
            </a>{" "}
            or{" "}
            <a href={PIXVARSE_BRAND.contact.mailtoSupport} className="underline hover:text-white">
              {PIXVARSE_BRAND.contact.supportEmail}
            </a>.
          </p>
          <div className="border border-white/10 bg-[#1d1d21] p-6">
            <h2 className="text-base font-medium text-white">Local-First Preference Storage</h2>
            <p className="mt-2 text-xs text-zinc-400">
              Consent choices on this site are persisted locally in browser storage without unauthorized third-party tracking scripts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
