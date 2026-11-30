"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, TrendingUp, Zap } from "lucide-react";
import { HERO_DATA, TRUSTED_LOGOS_GRID } from "@/data/homepage";
import { GrafitButton } from "@/components/ui/GrafitButton";
import { HeroCrystalCanvas } from "@/components/home/HeroCrystalCanvas";
import { EASE_GRAFIT } from "@/lib/motion";

const CLIENT_LOGO_SLUGS: Record<string, string> = {
  "{callstack}": "/assets/logos/clients/callstack.svg",
  viktor: "/assets/logos/clients/viktor.svg",
  Juicebox: "/assets/logos/clients/juicebox.svg",
  Attention: "/assets/logos/clients/attention.svg",
  clay: "/assets/logos/clients/clay.svg",
  inven: "/assets/logos/clients/inven.svg",
  oneleet: "/assets/logos/clients/oneleet.svg",
  EigenPal: "/assets/logos/clients/eigenpal.svg",
  agenus: "/assets/logos/clients/agenus.svg",
  gentrace: "/assets/logos/clients/gentrace.svg",
};

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#171719] pt-24 text-[#fafafa]">
      {/* Dithered 3D Crystal Mountain Visual Stage */}
      <div className="grafit-shell relative flex-1 flex flex-col justify-end">
        <div className="relative h-[310px] sm:h-[390px] lg:h-[465px] w-full">
          <HeroCrystalCanvas />

          {/* Floating Glass Annotation Callouts */}
          {HERO_DATA.annotations.map((tag, i) => {
            const Icon = i === 0 ? Zap : i === 1 ? TrendingUp : Layers;
            return (
              <Link
                key={tag.label}
                href={tag.href}
                style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
                className="group absolute hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:flex"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1d1d21]/85 px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 group-hover:border-[#818cf8] group-hover:text-white">
                  <Icon strokeWidth={1.65} className="h-3.5 w-3.5 text-[#818cf8]" />
                  <span>{tag.label}</span>
                </span>
                <span className="h-7 w-px bg-gradient-to-b from-white/30 to-transparent" />
              </Link>
            );
          })}
        </div>

        {/* Bottom Hero Copy Split */}
        <div className="relative z-10 -mt-10 grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12 lg:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_GRAFIT }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
              {HERO_DATA.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-normal leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]">
              {HERO_DATA.headline}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_GRAFIT }}
            className="lg:col-span-5 lg:pl-8"
          >
            <p className="max-w-md text-base leading-relaxed text-zinc-300">
              {HERO_DATA.subheadline}
            </p>
            <div className="mt-6">
              <GrafitButton href={HERO_DATA.ctaHref} variant="light">
                {HERO_DATA.ctaLabel}
              </GrafitButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trusted By Market Leaders 2-Row Architectural Grid */}
      <div className="border-t border-white/10">
        <div className="grafit-shell">
          <div className="grid grid-cols-2 border-x border-white/10 sm:grid-cols-5">
            {TRUSTED_LOGOS_GRID.row1.map((item, idx) =>
              item.type === "label" ? (
                <div
                  key={item.name}
                  className="col-span-2 flex h-20 items-center justify-center border-b border-white/10 px-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 sm:col-span-1 sm:border-r"
                >
                  {item.name}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative flex h-20 items-center justify-center border-b border-white/10 px-4 text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-white ${
                    idx < 4 ? "sm:border-r" : ""
                  } ${idx % 2 === 0 ? "border-r sm:border-r" : ""}`}
                >
                  <img
                    src={CLIENT_LOGO_SLUGS[item.name]}
                    alt={item.name}
                    width={130}
                    height={24}
                    className="h-6 w-auto opacity-75 transition-opacity duration-200 group-hover:opacity-15"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#818cf8] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {item.badge}
                    <ArrowUpRight strokeWidth={1.75} className="h-3 w-3" />
                  </span>
                </Link>
              )
            )}
          </div>

          <div className="grid grid-cols-2 border-x border-white/10 sm:grid-cols-3 lg:grid-cols-6">
            {TRUSTED_LOGOS_GRID.row2.map((item, idx) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group relative flex h-20 items-center justify-center border-b border-white/10 px-4 text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-white ${
                  idx < 5 ? "lg:border-r" : ""
                } ${idx % 2 === 0 ? "border-r lg:border-r" : ""}`}
              >
                <img
                  src={CLIENT_LOGO_SLUGS[item.name]}
                  alt={item.name}
                  width={120}
                  height={22}
                  className="h-5 w-auto opacity-75 transition-opacity duration-200 group-hover:opacity-15"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#818cf8] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {item.badge}
                  <ArrowUpRight strokeWidth={1.75} className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
