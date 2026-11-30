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
      {/* Resources Bento (Light) */}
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
              className="group flex min-h-[400px] flex-col justify-between border border-black/10 bg-gradient-to-br from-[#eef0ff] via-[#d7dcff] to-[#c4cbff] p-7 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-6"
            >
              <div className="flex items-center justify-between">
                <span className="border border-black/15 bg-white/90 px-3 py-1 text-xs font-medium text-[#171719]">
                  {RESOURCES_HOME.featuredPost.title}
                </span>
              </div>
              <div className="my-5 overflow-hidden border border-black/10 bg-white/60">
                <img
                  src="/assets/blog/saas-agencies.svg"
                  alt="SaaS Web Design Agencies Report"
                  loading="lazy"
                  width={640}
                  height={340}
                  className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div>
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
              <Link
                href="/case-studies"
                className="group flex flex-1 flex-col justify-between border border-black/10 bg-white p-7 transition-colors hover:border-black/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    CASE STUDIES
                  </span>
                  <span className="font-mono text-[10px] text-[#5b5bf6]">+176% AVG IMPACT</span>
                </div>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <h3 className="max-w-xs text-xl font-normal leading-snug">
                    See what we’ve built with category leaders.
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              <Link
                href="/fundraising"
                className="group flex flex-1 flex-col justify-between border border-black/10 bg-white p-7 transition-colors hover:border-black/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    FUNDINGS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {RESOURCES_HOME.fundings.map((f) => (
                      <span
                        key={f.company}
                        className="border border-black/10 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-zinc-700"
                      >
                        {f.value}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <h3 className="max-w-xs text-xl font-normal leading-snug">
                    Rounds raised by the teams we build with.
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Dark CTA */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#171719] bg-arch-grid-dark py-24 text-center text-[#fafafa] lg:py-32">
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
                  height={20}
                  className="h-5 w-auto opacity-75"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
