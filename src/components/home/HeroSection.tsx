"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Layers, TrendingUp, Zap } from "lucide-react";
import { HERO_DATA, TRUSTED_LOGOS_GRID } from "@/data/homepage";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { BrandLockup } from "@/components/ui/BrandIcon";
import { HeroCrystalCanvas } from "@/components/home/HeroCrystalCanvas";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { EASE_GRAFIT } from "@/lib/motion";

export function HeroSection() {
  const [activePill, setActivePill] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.045]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.28]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -26]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActivePill((p) => (p + 1) % HERO_DATA.annotations.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * 10, y: ny * 8 });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#171719] pt-20 text-[#fafafa]"
    >
      {/* Visual Stage: Glowing Vector Trajectory (Back) + 3D Dithered Mountain & Crystals (Front) */}
      <div className="relative flex-1 flex flex-col justify-end">
        <motion.div
          style={{ y: stageY, scale: stageScale, opacity: stageOpacity }}
          className="pointer-events-none absolute inset-x-0 top-2 h-[290px] sm:top-4 sm:h-[340px] lg:top-7 lg:h-[530px] overflow-hidden"
        >
          {/* Subtle obsidian ambient halo centered behind the hero crystals */}
          <div
            aria-hidden="true"
            className="bg-infinite-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_42%_at_48%_45%,rgba(129,140,248,0.16),transparent_72%)]"
          />

          {/* Layer 2: WebGL2 3D Obsidian Mountain + Iridescent Crystal Shards (exact 1084x533 proportion) */}
          <div
            style={{
              transform: `translate3d(${pointerOffset.x}px, ${pointerOffset.y}px, 0)`,
              transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative z-[2] mx-auto h-full w-full max-w-[1100px] scale-[1.24] sm:scale-100"
          >
            <HeroCrystalCanvas />
          </div>

          {/* Layer 3: Floating Integrated Service Labels (Desktop / Tablet) */}
          <div className="grafit-shell pointer-events-none absolute inset-0 z-[4]">
            <div className="relative h-full w-full">
              {HERO_DATA.annotations.map((tag, i) => {
                const Icon = i === 0 ? Zap : i === 1 ? TrendingUp : Layers;
                const isHighlighted = activePill === i;
                return (
                  <Link
                    key={tag.label}
                    href={tag.href}
                    style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
                    onMouseEnter={() => setActivePill(i)}
                    className="pointer-events-auto group absolute hidden -translate-x-1/2 flex-col items-center md:flex"
                  >
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-normal tracking-tight backdrop-blur-md transition-all duration-500 ${
                        isHighlighted
                          ? "border-white/30 bg-[#171719]/80 text-[#fafafa] shadow-[0_0_24px_rgba(129,140,248,0.22)]"
                          : "border-white/15 bg-[#171719]/45 text-zinc-400 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      <Icon
                        strokeWidth={1.35}
                        className={`h-3.5 w-3.5 transition-colors duration-500 ${
                          isHighlighted ? "text-[#a5b4fc]" : "text-zinc-500 group-hover:text-[#a5b4fc]"
                        }`}
                      />
                      <span>{tag.label}</span>
                    </span>
                    <span
                      style={{ height: `${tag.stemH}px` }}
                      className={`w-px transition-opacity duration-500 ${
                        isHighlighted
                          ? "bg-gradient-to-b from-white/45 to-transparent opacity-100"
                          : "bg-gradient-to-b from-white/20 to-transparent opacity-60"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Spacer pushing Hero Copy cleanly into lower-left / lower-right alignment */}
        <motion.div
          style={{ y: copyY }}
          className="grafit-shell relative z-10 pt-[265px] pb-10 sm:pt-[345px] lg:pt-[385px] lg:pb-12"
        >
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_GRAFIT }}
                className="font-mono text-sm uppercase tracking-[-0.02em] text-zinc-400 sm:text-base"
              >
                {HERO_DATA.eyebrow}
              </motion.h1>
              <EditorialTextReveal
                as="p"
                immediate
                delay={0.08}
                className="mt-4 max-w-[605px] text-4xl font-normal leading-[1.06] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.12]"
              >
                {HERO_DATA.headline}
              </EditorialTextReveal>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_GRAFIT }}
              className="lg:col-span-5 lg:pl-12"
            >
              <p className="max-w-[432px] text-base leading-6 text-zinc-300">
                {HERO_DATA.subheadline}
              </p>
              <div className="mt-6">
                <PixvarseButton href={HERO_DATA.ctaHref} variant="light">
                  {HERO_DATA.ctaLabel}
                </PixvarseButton>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Trusted By Market Leaders 6-Column Architectural Grid */}
      <div className="relative z-10 border-t border-white/10 bg-[#171719]">
        <div className="grafit-shell">
          {/* Row 1: 6 cols desktop (TRUSTED BY spans 2 cols); 2 cols mobile/tablet (TRUSTED BY on top full width) */}
          <div className="grid grid-cols-2 border-x border-white/10 lg:grid-cols-6">
            {TRUSTED_LOGOS_GRID.row1.map((item, idx) =>
              item.type === "label" ? (
                <div
                  key={item.name}
                  className="order-first col-span-2 flex h-20 items-center justify-center border-b border-white/10 px-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 lg:order-none lg:col-span-2 lg:border-r"
                >
                  {item.name}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative flex h-20 items-center justify-center border-b border-white/10 px-4 text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-white ${
                    idx < 4 ? "lg:border-r" : ""
                  } ${idx === 0 || idx === 3 ? "border-r lg:border-r" : ""}`}
                >
                  <BrandLockup
                    brand={item.name}
                    label={item.name}
                    surface="dark"
                    size="md"
                    className="opacity-95 transition-opacity duration-200 group-hover:opacity-0"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#818cf8] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {item.badge}
                    <ArrowUpRight strokeWidth={1.75} className="h-3 w-3" />
                  </span>
                </Link>
              )
            )}
          </div>

          {/* Row 2: 6 equal columns on desktop, 2 columns on mobile/tablet */}
          <div className="grid grid-cols-2 border-x border-white/10 lg:grid-cols-6">
            {TRUSTED_LOGOS_GRID.row2.map((item, idx) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group relative flex h-20 items-center justify-center border-b border-white/10 px-4 text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-white ${
                  idx < 5 ? "lg:border-r" : ""
                } ${idx % 2 === 0 ? "border-r lg:border-r" : ""}`}
              >
                <BrandLockup
                  brand={item.name}
                  label={item.name}
                  surface="dark"
                  size="md"
                  className="opacity-95 transition-opacity duration-200 group-hover:opacity-0"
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
