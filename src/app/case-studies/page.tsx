import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/work";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export const metadata: Metadata = {
  title: "Architecture Showcases & Demo Builds | Pixvarse",
  description:
    "Inspect Pixvarse capability specimens across custom WordPress, Elementor & Divi 5, WooCommerce, Next.js/React, and Laravel software engineering.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/case-studies` },
};

export default function CaseStudiesPage() {
  return (
    <div>
      {/* Light Editorial Showcase Header + Rows */}
      <section className="bg-[#fafafa] pt-36 pb-24 text-[#171719]">
        <div className="grafit-shell">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            ARCHITECTURE SHOWCASES &amp; DEMO SPECIMENS
          </p>
          <h1 className="mt-4 text-4xl font-normal tracking-[-0.03em] sm:text-[3.5rem] sm:leading-[1.05]">
            Clean systems engineered in code
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border-b border-black/10 pb-12">
            <p className="max-w-lg text-base leading-relaxed text-zinc-600">
              These showcase templates demonstrate Pixvarse&apos;s production architecture across custom WordPress themes, Elementor &amp; Divi 5, WooCommerce, Next.js, and Laravel — clearly marked as architectural specimens and structured for future approved client studies.
            </p>
            <PixvarseButton href="/projects" variant="outline-light">
              View All Showcases
            </PixvarseButton>
          </div>

          <div className="mt-14 space-y-12">
            {CASE_STUDIES.map((cs, idx) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group grid grid-cols-1 items-center gap-8 border border-black/10 bg-white p-6 transition-all hover:border-black/30 hover:shadow-xl lg:grid-cols-12 lg:p-8"
              >
                <div
                  className={`relative overflow-hidden border border-black/10 bg-[#171719] lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={cs.mockupImage}
                    alt={`${cs.brand} architecture showcase mockup`}
                    width={720}
                    height={420}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-6 lg:px-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                      {cs.brand}
                    </span>
                    <span className="text-zinc-300">•</span>
                    <span className="font-mono text-[11px] text-[#5b5bf6]">{cs.industry}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-normal leading-snug tracking-tight text-[#171719] group-hover:text-[#5b5bf6] sm:text-3xl">
                    {cs.headline}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">{cs.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cs.services.map((t) => (
                      <span
                        key={t}
                        className="border border-black/10 bg-neutral-50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#171719]">
                    <span>Inspect architecture showcase</span>
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Bottom CTA */}
      <section className="bg-[#171719] py-20 text-center text-white">
        <div className="grafit-shell">
          <h2 className="text-3xl font-normal tracking-tight sm:text-5xl">
            Let&apos;s build something together.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
            Need a custom WordPress platform, WooCommerce store, or React/Laravel application? Talk directly with Pixvarse.
          </p>
          <div className="mt-8 flex justify-center">
            <PixvarseButton href="/contact" variant="light">
              Start your project
            </PixvarseButton>
          </div>
        </div>
      </section>
    </div>
  );
}
