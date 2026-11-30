"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WHY_GRAFIT_BENTO } from "@/data/homepage";

const COMPANY_LOGOS: Record<string, string> = {
  clay: "/assets/logos/clients/clay.svg",
  Juicebox: "/assets/logos/clients/juicebox.svg",
  viktor: "/assets/logos/clients/viktor.svg",
  oneleet: "/assets/logos/clients/oneleet.svg",
};

export function WhyGrafitSection() {
  const [countsStarted, setCountsStarted] = useState(false);
  const [projectsCount, setProjectsCount] = useState(150);
  const [convCount, setConvCount] = useState(176);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !countsStarted) {
          setCountsStarted(true);
          const start = performance.now();
          const duration = 900;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setProjectsCount(Math.round(eased * 150));
            setConvCount(Math.round(eased * 176));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [countsStarted]);

  return (
    <section ref={ref} className="border-t border-white/10 bg-[#171719] py-24 text-[#fafafa] lg:py-32">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
          {WHY_GRAFIT_BENTO.eyebrow}
        </p>
        <h2 className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
          {WHY_GRAFIT_BENTO.headline}
        </h2>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 border border-white/10 lg:grid-cols-12">
          {/* Tile 1: One growth team orbital */}
          <div className="relative flex min-h-[290px] flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#1f1f25] to-[#171719] p-7 lg:col-span-6 lg:border-r">
            <h3 className="text-2xl font-normal tracking-tight">One growth<br />team.</h3>
            <div className="relative mx-auto my-4 flex h-44 w-full max-w-sm items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-white/15 to-transparent font-mono text-xs font-bold tracking-widest text-white shadow-2xl">
                GRAFIT
              </div>
              {WHY_GRAFIT_BENTO.orbitNodes.map((node, i) => {
                const pos = [
                  "top-0 left-1/2 -translate-x-1/2",
                  "left-0 top-1/2 -translate-y-1/2",
                  "right-0 top-1/2 -translate-y-1/2",
                  "bottom-0 left-1/2 -translate-x-1/2",
                ][i];
                return (
                  <span
                    key={node}
                    className={`absolute ${pos} border border-white/15 bg-[#171719] px-3 py-1 text-xs text-zinc-300`}
                  >
                    {node}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Tile 2: +176% Conversions */}
          <div className="flex min-h-[290px] flex-col justify-between border-b border-white/10 p-7 lg:col-span-3 lg:border-r">
            <div>
              <div className="text-5xl font-normal tracking-tight text-white">+{convCount}%</div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.conversionCaption}
              </p>
            </div>
            <svg viewBox="0 0 200 100" className="mt-6 w-full max-w-[200px] self-center">
              <path
                d="M 20 90 A 80 80 0 0 1 180 90"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="8"
                strokeDasharray="3 5"
              />
              <path d="M 20 90 A 80 80 0 0 1 162 42" fill="none" stroke="#818cf8" strokeWidth="8" />
            </svg>
          </div>

          {/* Tile 3: 150+ Projects Launched */}
          <div className="flex min-h-[290px] flex-col justify-between border-b border-white/10 p-7 lg:col-span-3">
            <div>
              <div className="text-5xl font-normal tracking-tight text-white">{projectsCount}+</div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.projectsCaption}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-10 gap-1.5 opacity-80">
              {Array.from({ length: 40 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 w-2 ${
                    idx % 5 === 0 ? "bg-[#818cf8]" : idx % 3 === 0 ? "bg-white/60" : "bg-white/15"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Tile 4: $500M+ Raised */}
          <div className="flex min-h-[260px] flex-col justify-between border-b border-white/10 p-7 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_GRAFIT_BENTO.stats.fundingTotal}
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.fundingCaption}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <Link
                href="/fundraising"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-200 hover:text-[#818cf8]"
              >
                <span>Explore client fundraising</span>
                <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Tile 5: 3 Official Platform Partners */}
          <div className="flex min-h-[260px] flex-col justify-between border-b border-white/10 p-7 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_GRAFIT_BENTO.stats.partnersCount}
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.partnersCaption}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <img src="/assets/logos/partner-posthog.svg" alt="PostHog" width={120} height={32} className="h-8 w-auto" />
              <img src="/assets/logos/partner-sanity.svg" alt="Sanity" width={120} height={32} className="h-8 w-auto" />
              <img src="/assets/logos/partner-claude.svg" alt="Claude" width={120} height={32} className="h-8 w-auto" />
            </div>
          </div>

          {/* Tile 6: In Good Company */}
          <div className="flex min-h-[260px] flex-col justify-between p-7 lg:col-span-4">
            <p className="text-sm text-zinc-400">In good company</p>
            <div className="my-4 grid grid-cols-2 gap-3">
              {WHY_GRAFIT_BENTO.inGoodCompany.map((name) => (
                <div
                  key={name}
                  className="flex items-center justify-center border border-white/10 bg-white/[0.02] py-3"
                >
                  <img src={COMPANY_LOGOS[name]} alt={name} width={100} height={18} className="h-4 w-auto opacity-85" />
                </div>
              ))}
            </div>
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              <span>Explore client milestones</span>
              <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
