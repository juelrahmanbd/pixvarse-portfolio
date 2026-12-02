"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Code2, Layers, Search, Wrench } from "lucide-react";
import { WHY_PIXVARSE_BENTO } from "@/data/homepage";
import { Crosshair } from "@/components/ui/Crosshair";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { prefersReducedMotion, registerGsapScrollTrigger } from "@/lib/motion";

const STRIP_LOGOS: Record<string, string> = {
  WordPress: "/assets/logos/tech/wordpress.svg",
  Elementor: "/assets/logos/tech/elementor.svg",
  "Divi 5": "/assets/logos/tech/divi5.svg",
  "Next.js": "/assets/logos/tech/nextjs.svg",
};

export function WhyPixvarseSection() {
  const gaugeNeedleRef = useRef<SVGLineElement | null>(null);
  const gaugeBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const needle = gaugeNeedleRef.current;
    const box = gaugeBoxRef.current;
    if (!needle || !box || prefersReducedMotion() || !registerGsapScrollTrigger()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        needle,
        { rotation: -125, svgOrigin: "100 98" },
        {
          rotation: 0,
          svgOrigin: "100 98",
          ease: "none",
          scrollTrigger: {
            trigger: box,
            start: "top 88%",
            end: "center 45%",
            scrub: 0.7,
          },
        }
      );
    }, box);

    return () => ctx.revert();
  }, []);

  const ticks = Array.from({ length: 28 }).map((_, i) => {
    const angle = (-135 + (i / 27) * 270) * (Math.PI / 180);
    const r1 = 56;
    const r2 = 72;
    const x1 = 100 + Math.sin(angle) * r1;
    const y1 = 88 - Math.cos(angle) * r1;
    const x2 = 100 + Math.sin(angle) * r2;
    const y2 = 88 - Math.cos(angle) * r2;
    const active = i <= 21;
    return { x1, y1, x2, y2, active };
  });

  const orbitIcons = [Wrench, Search, Layers, Code2];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#171719] py-24 text-[#fafafa] lg:py-32">
      <div aria-hidden="true" className="bg-infinite-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="grafit-shell relative z-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
          {WHY_PIXVARSE_BENTO.eyebrow}
        </p>
        <EditorialTextReveal as="h2" className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
          {WHY_PIXVARSE_BENTO.headline}
        </EditorialTextReveal>

        {/* Bento Grid with 4 Corner Crosshairs matching ref-scroll-08 */}
        <div className="relative mt-12 grid grid-cols-1 border border-white/10 lg:grid-cols-12">
          <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-10 text-zinc-500" />

          {/* Tile 1: Integrated Engineering Orbital with Stippled Radial Sphere */}
          <div className="relative flex min-h-[300px] flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#232329] to-[#171719] p-8 lg:col-span-6 lg:border-r">
            <h3 className="text-2xl font-normal leading-tight tracking-tight">
              One integrated
              <br />
              engineering partner.
            </h3>
            <div className="relative mx-auto my-2 flex h-48 w-full max-w-sm items-center justify-center">
              <div className="animate-slow-orbit h-44 w-44 rounded-full border border-dashed border-white/20" />
              <div
                className="absolute flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-white/25 font-mono text-xs font-semibold tracking-widest text-white shadow-2xl"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px), radial-gradient(circle at 28% 28%, rgba(255,255,255,0.34), #171719 72%)",
                  backgroundSize: "5px 5px, 100% 100%",
                }}
              >
                <span className="rounded-xs bg-[#171719]/65 px-2 py-0.5">PIXVARSE</span>
              </div>
              {WHY_PIXVARSE_BENTO.orbitNodes.map((node, i) => {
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
                    className={`absolute ${pos} inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1c1c21]/95 px-3 py-1 text-xs text-zinc-200 shadow-lg backdrop-blur`}
                  >
                    <Icon strokeWidth={1.65} className="h-3 w-3 text-[#818cf8]" />
                    <span>{node}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Tile 2: Flagship WordPress Speed Gauge */}
          <div ref={gaugeBoxRef} className="flex min-h-[300px] flex-col justify-between border-b border-white/10 p-8 text-center lg:col-span-3 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_PIXVARSE_BENTO.stats.flagshipMetric}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_PIXVARSE_BENTO.stats.flagshipCaption}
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
              <line ref={gaugeNeedleRef} x1="100" y1="98" x2="146" y2="54" stroke="#fafafa" strokeWidth="2" />
              <circle cx="100" cy="98" r="3.5" fill="#fafafa" />
            </svg>
          </div>

          {/* Tile 3: 14+ Digital Capabilities Shaded Matrix */}
          <div className="flex min-h-[300px] flex-col justify-between border-b border-white/10 p-8 text-center lg:col-span-3">
            <div>
              <div className="text-5xl font-normal tracking-tight text-white">
                {WHY_PIXVARSE_BENTO.stats.serviceCount}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_PIXVARSE_BENTO.stats.serviceCaption}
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

          {/* Tile 4: Dhaka -> Global Delivery */}
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/10 p-8 text-center lg:col-span-3 lg:border-b-0 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_PIXVARSE_BENTO.stats.deliveryFocus}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_PIXVARSE_BENTO.stats.deliveryCaption}
              </p>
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
              href="/about"
              aria-label="About Pixvarse and Juel Rahman"
              className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center bg-[#fafafa] text-[#171719] transition-colors hover:bg-white"
            >
              <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
            </Link>
          </div>

          {/* Tile 5: Core Tech Pillars with authentic monochrome vector icons */}
          <div className="flex min-h-[260px] flex-col justify-between border-b border-white/10 p-8 text-center lg:col-span-3 lg:border-b-0 lg:border-r">
            <div>
              <div className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
                {WHY_PIXVARSE_BENTO.stats.pillarsCount}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {WHY_PIXVARSE_BENTO.stats.pillarsCaption}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-3">
              {[
                { name: "WordPress", rotate: "-rotate-6", Icon: Wrench },
                { name: "Divi 5", rotate: "rotate-0 -translate-y-1.5", Icon: Layers },
                { name: "Next.js", rotate: "rotate-6", Icon: Code2 },
              ].map((p) => (
                <div
                  key={p.name}
                  title={p.name}
                  className={`flex h-16 w-16 ${p.rotate} flex-col items-center justify-center rounded-xl border border-white/15 bg-[#232329] shadow-xl`}
                >
                  <p.Icon strokeWidth={1.55} className="h-4 w-4 text-[#818cf8]" />
                  <span className="mt-1.5 font-mono text-[9px] text-zinc-300">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tile 6: Clean Vector Stack Strip matching ref-scroll-08 row */}
          <div className="flex min-h-[260px] flex-col justify-between p-8 text-center lg:col-span-6">
            <p className="text-sm text-zinc-400">Production-proven architecture across the full web stack</p>
            <div className="my-6 flex flex-wrap items-center justify-center gap-7">
              {WHY_PIXVARSE_BENTO.capabilitiesStrip.map((name) => (
                <img
                  key={name}
                  src={STRIP_LOGOS[name] ?? "/assets/logos/tech/wordpress.svg"}
                  alt={name}
                  width={120}
                  height={26}
                  className="h-6 w-auto opacity-90"
                />
              ))}
            </div>
            <Link
              href="/services"
              className="mx-auto inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              <span>Inspect complete service inventory →</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
