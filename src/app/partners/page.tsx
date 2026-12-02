import type { Metadata } from "next";
import { Cloud, Code2, Layers, ShieldCheck } from "lucide-react";
import { PARTNERS_LIST } from "@/data/company";
import { PIXVARSE_BRAND } from "@/data/brand";
import { Crosshair } from "@/components/ui/Crosshair";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export const metadata: Metadata = {
  title: "Agency Partnerships & Core Stack | Pixvarse",
  description:
    "White-label WordPress, Elementor, Divi 5, WooCommerce, Next.js, and Laravel development partnerships for digital agencies and studios.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/partners` },
};

const PARTNER_ICONS = [Layers, ShieldCheck, Code2, Cloud];

export default function PartnersPage() {
  return (
    <div>
      <section className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            PARTNERSHIPS &amp; CAPABILITY ECOSYSTEM
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-[-0.03em] sm:text-6xl">
            White-Label &amp; Technology Partnerships
          </h1>
          <p className="mt-4 max-w-xl text-base text-zinc-600">
            Pixvarse collaborates seamlessly with international creative agencies, product teams, and growing companies needing reliable WordPress, full-stack web, and technical SEO delivery.
          </p>

          <div className="relative mt-14 grid grid-cols-1 border border-black/10 bg-white md:grid-cols-2">
            <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] text-zinc-400" />
            <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] text-zinc-400" />
            {PARTNERS_LIST.map((partner, idx) => {
              const Icon = PARTNER_ICONS[idx % PARTNER_ICONS.length];
              return (
                <div
                  key={partner.name}
                  className={`flex flex-col justify-between border-black/10 bg-white p-8 sm:p-10 ${
                    idx < 2 ? "border-b" : idx === 2 ? "border-b md:border-b-0" : ""
                  } ${idx % 2 === 0 ? "md:border-r" : ""}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center border border-black/10 bg-[#171719] text-white">
                        <Icon strokeWidth={1.5} className="h-5 w-5" />
                      </div>
                      <span className="inline-block border border-black/10 bg-neutral-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5b5bf6]">
                        {partner.badge}
                      </span>
                    </div>
                    <h2 className="mt-6 text-2xl font-medium tracking-tight">{partner.name}</h2>
                    <p className="mt-1 font-mono text-xs text-zinc-500">{partner.category}</p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                      {partner.description}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-black/10 pt-5">
                    <PixvarseButton href="/contact" variant="outline-light">
                      Discuss a partnership
                    </PixvarseButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <h2 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Need a dependable technical partner?
          </h2>
          <div className="mt-8 flex justify-center">
            <PixvarseButton href="/contact" variant="light">
              Let&apos;s build together
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
