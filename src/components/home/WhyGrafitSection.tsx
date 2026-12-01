"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Code2, Layers, Megaphone, TrendingUp } from "lucide-react";
import { WHY_GRAFIT_BENTO } from "@/data/homepage";
import { Crosshair } from "@/components/ui/Crosshair";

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

  // 28 radial ticks for speedometer gauge matching ref-sec-why.png
  const ticks = Array.from({ length: 28 }).map((_, i) => {
    const angle = (-135 + (i / 27) * 270) * (Math.PI / 180);
    const r1 = 56;
    const r2 = 72;
    const x1 = 100 + Math.sin(angle) * r1;
    const y1 = 88 - Math.cos(angle) * r1;
    const x2 = 100 + Math.sin(angle) * r2;
    const y2 = 88 - Math.cos(angle) * r2;
    const active = i <= 19;
    return { x1, y1, x2, y2, active };
  });

  const orbitIcons = [TrendingUp, Megaphone, Layers, Code2];

  return (
    <section ref={ref} className="border-t border-white/10 bg-[#171719] py-24 text-[#fafafa] lg:py-32">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
          {WHY_GRAFIT_BENTO.eyebrow}
        </p>
        <h2 className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
          {WHY_GRAFIT_BENTO.headline}
        </h2>

        {/* Bento Grid with 4 Corner Crosshairs matching ref-sec-why.png */}
        <div className="relative mt-12 grid grid-cols-1 border border-white/10 lg:grid-cols-12">
          <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-10 text-zinc-500" />

          {/* Tile 1: One growth team orbital with halftone sphere */}
          <div className="relative flex min-h-[300px] flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#232329] to-[#171719] p-8 lg:col-span-6 lg:border-r">
            <h3 className="text-2xl font-normal leading-tight tracking-tight">
              One
              <br />
              growth team.
            </h3>
            <div className="relative mx-auto my-2 flex h-48 w-full max-w-sm items-center justify-center">
              <div className="h-44 w-44 rounded-full border border-white/15" />
              <div className="bg-halftone-dark absolute flex h-28 w-28 items-center justify-center rounded-full border border-white/25 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.22),#171719_75%)] font-mono text-xs font-semibold tracking-widest text-white shadow-2xl">
                GRAFIT
              </div>
              {WHY_GRAFIT_BENTO.orbitNodes.map((node, i) => {
                const Icon = orbitIcons[i % 4];
                const pos = [
                  "top-0 left-1/2 -translate-x-1/2",
                  "left-2 top-1/2 -translate-y-1/2",
                  "right-2 top-1/2 -translate-y-1/2",
                  "bottom-0 left-1/2 -translate-x-1/2",
                ][i];
                return (
                  <span
                    key={node}
                    className={`absolute ${pos} inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1c1c21] px-3 py-1 text-xs text-zinc-200 shadow`}
                  >
                    <Icon strokeWidth={1.65} className="h-3 w-3 text-[#818cf8]" />
                    <span>{node}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Tile 2: +176% Conversions with 28-tick radial gauge + needle */}
          <div className="flex min-h-[300px] flex-col justify-between border-b border-white/10 p-8 text-center lg:col-span-3 lg:border-r">
            <div>
              <div className="text-5xl font-normal tracking-tight text-white">+{convCount}%</div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.conversionCaption}
              </p>
            </div>
            <svg viewBox="0 0 200 120" className="mx-auto mt-4 w-full max-w-[190px]">
              {ticks.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.active ? "rgba(250,250,250,0.85)" : "rgba(255,255,255,0.14)"}
                  strokeWidth="3"
                />
              ))}
              <line x1="100" y1="98" x2="142" y2="52" stroke="#fafafa" strokeWidth="2" />
              <circle cx="100" cy="98" r="3.5" fill="#fafafa" />
            </svg>
          </div>

          {/* Tile 3: 150+ Projects Launched with 10x5 shaded square matrix */}
          <div className="flex min-h-[300px] flex-col justify-between border-b border-white/10 p-8 text-center lg:col-span-3">
            <div>
              <div className="text-5xl font-normal tracking-tight text-white">{projectsCount}+</div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.projectsCaption}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-10 gap-1.5">
              {Array.from({ length: 50 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2.5 w-full ${
                    idx % 7 === 0
                      ? "bg-white/70"
                      : idx % 3 === 0
                      ? "bg-white/35"
                      : "bg-white/15"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Tile 4: $500M+ Raised with ascending spline + square CTA */}
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/10 p-8 text-center lg:col-span-3 lg:border-b-0 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_GRAFIT_BENTO.stats.fundingTotal}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.fundingCaption}
              </p>
              <div className="mt-4 flex items-center justify-center gap-4 font-mono text-[10px] tracking-widest text-zinc-400">
                <span>SEQUOIA</span>
                <span>Y Combinator</span>
              </div>
            </div>
            <svg viewBox="0 0 240 64" fill="none" className="mt-4 w-full">
              <path
                d="M 0 58 C 60 54, 120 44, 175 24 C 205 14, 225 10, 240 6"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="1.5"
              />
              <circle cx="80" cy="49" r="2.5" fill="#171719" stroke="#fff" strokeWidth="1.5" />
              <circle cx="160" cy="30" r="2.5" fill="#171719" stroke="#fff" strokeWidth="1.5" />
            </svg>
            <Link
              href="/fundraising"
              aria-label="Explore client fundraising"
              className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center bg-[#fafafa] text-[#171719] transition-colors hover:bg-white"
            >
              <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
            </Link>
          </div>

          {/* Tile 5: 3 Official Platform Partners with 3 tilted dark app tiles */}
          <div className="flex min-h-[260px] flex-col justify-between border-b border-white/10 p-8 text-center lg:col-span-3 lg:border-b-0 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_GRAFIT_BENTO.stats.partnersCount}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_GRAFIT_BENTO.stats.partnersCaption}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-3">
              {[
                { name: "PostHog", color: "#F54E00", rotate: "-rotate-6" },
                { name: "Sanity", color: "#F03E2F", rotate: "rotate-0 -translate-y-1.5" },
                { name: "Claude", color: "#D97757", rotate: "rotate-6" },
              ].map((p) => (
                <div
                  key={p.name}
                  title={p.name}
                  className={`flex h-16 w-16 ${p.rotate} flex-col items-center justify-center rounded-xl border border-white/15 bg-[#232329] shadow-xl`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-sm"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="mt-1.5 font-mono text-[9px] text-zinc-300">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tile 6: In Good Company horizontal row matching ref-sec-why.png */}
          <div className="flex min-h-[260px] flex-col justify-between p-8 text-center lg:col-span-6">
            <p className="text-sm text-zinc-400">In good company</p>
            <div className="my-6 flex flex-wrap items-center justify-center gap-8">
              {WHY_GRAFIT_BENTO.inGoodCompany.map((name) => (
                <img
                  key={name}
                  src={COMPANY_LOGOS[name]}
                  alt={name}
                  width={100}
                  height={20}
                  className="h-5 w-auto brightness-0 invert opacity-90"
                />
              ))}
            </div>
            <Link
              href="/clients"
              className="mx-auto inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              <span>Explore client milestones</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
