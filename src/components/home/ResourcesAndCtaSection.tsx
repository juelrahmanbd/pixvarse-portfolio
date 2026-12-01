import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA_HOME, RESOURCES_HOME } from "@/data/homepage";
import { GrafitButton } from "@/components/ui/GrafitButton";

const CTA_LOGOS: Record<string, string> = {
  viktor: "/assets/logos/clients/viktor.svg",
  inven: "/assets/logos/clients/inven.svg",
  clay: "/assets/logos/clients/clay.svg",
  "{callstack}": "/assets/logos/clients/callstack.svg",
};

export function ResourcesAndCtaSection() {
  return (
    <>
      {/* Resources Bento matching ref-sec-resources.png */}
      <section className="bg-[#fafafa] py-24 text-[#171719] lg:py-32">
        <div className="grafit-shell">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
              {RESOURCES_HOME.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
              {RESOURCES_HOME.headline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Large Featured Blog Card */}
            <Link
              href={RESOURCES_HOME.featuredPost.href}
              className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-sm border border-black/10 bg-[radial-gradient(circle_at_70%_45%,#c7ceff_0%,#e2e6ff_48%,#f5f6ff_100%)] p-8 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-6"
            >
              <div className="bg-halftone-light pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 border border-black/15 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#171719] shadow-xs">
                  <span>{RESOURCES_HOME.featuredPost.title}</span>
                  <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-600">
                  BLOG
                </span>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="max-w-sm text-xl font-normal leading-snug text-[#171719]">
                    Ideas for your next stage of growth, from the team building it.
                  </p>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Right Stacked Cards */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {/* Case Studies Card with laptop visual */}
              <Link
                href="/case-studies"
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-sm border border-black/10 bg-white p-8 transition-colors hover:border-black/30"
              >
                <div className="max-w-xs">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    CASE STUDIES
                  </span>
                  <h3 className="mt-3 text-xl font-normal leading-snug">
                    See what we’ve built with category leaders.
                  </h3>
                </div>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <img
                    src="/assets/mockups/case-callstack.svg"
                    alt="Case study preview"
                    width={240}
                    height={140}
                    loading="lazy"
                    className="h-24 w-44 border border-black/10 object-cover shadow-md transition-transform duration-300 group-hover:-translate-y-1"
                  />
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              {/* Fundings Card with stacked funding cards */}
              <Link
                href="/fundraising"
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-sm border border-black/10 bg-white p-8 transition-colors hover:border-black/30"
              >
                <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                      FUNDINGS
                    </span>
                    <h3 className="mt-3 text-xl font-normal leading-snug">
                      Rounds raised by the teams we build with.
                    </h3>
                  </div>
                  <div className="flex items-end justify-end gap-3 sm:col-span-6">
                    <div className="w-full max-w-[200px] border border-black/15 bg-[#171719] p-3 text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="font-mono text-[9px] text-zinc-400">{"{callstack}"}</div>
                      <div className="mt-1 font-mono text-[9px] text-[#818cf8]">ACQUISITION</div>
                      <div className="mt-1 text-xl font-normal">500M PLN</div>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Dark CTA matching ref-sec-cta-footer.png */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#171719] py-24 text-center text-[#fafafa] lg:py-32">
        {/* Subtle oversized geometric emblem outline background */}
        <svg
          viewBox="0 0 600 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto h-full w-full max-w-4xl opacity-[0.06]"
        >
          <path
            d="M120 40L300 160L120 280M480 40L300 160L480 280"
            stroke="#818cf8"
            strokeWidth="24"
            strokeLinejoin="round"
          />
        </svg>

        <div className="grafit-shell relative z-10">
          <div className="inline-flex items-center gap-2 border border-white/15 bg-[#1d1d21] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300">
            <span className="status-pulse-dot h-2 w-2 rounded-full bg-[#818cf8]" />
            <span>{FINAL_CTA_HOME.badge}</span>
          </div>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-normal tracking-[-0.035em] text-white sm:text-[3.5rem] sm:leading-[1.08]">
            {FINAL_CTA_HOME.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-zinc-400">
            {FINAL_CTA_HOME.subheadline}
          </p>
          <div className="mt-8 flex justify-center">
            <GrafitButton href={FINAL_CTA_HOME.ctaHref} variant="light">
              {FINAL_CTA_HOME.ctaLabel}
            </GrafitButton>
          </div>

          <div className="mt-14">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              TRUSTED BY
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-8">
              {FINAL_CTA_HOME.trustedLogos.map((logo) => (
                <img
                  key={logo}
                  src={CTA_LOGOS[logo]}
                  alt={logo}
                  width={110}
                  height={22}
                  className="h-5 w-auto brightness-0 invert opacity-80"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
