"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Layers, ShieldCheck } from "lucide-react";
import { SUCCESS_STORIES } from "@/data/homepage";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { EASE_GRAFIT, VIEWPORT_ONCE, prefersReducedMotion, registerGsapScrollTrigger } from "@/lib/motion";

export function SuccessStoriesSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion() || !registerGsapScrollTrigger()) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const cards = el.querySelectorAll("[data-story-card]");
      if (cards.length >= 3) {
        gsap.to(cards[0], {
          y: -32,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
        gsap.to(cards[1], {
          y: 22,
          scale: 1.02,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
        gsap.to(cards[2], {
          y: -32,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="border-t border-black/10 bg-[#fafafa] py-24 text-[#171719] lg:py-28">
      <div className="grafit-shell">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <EditorialTextReveal as="h2" className="text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl">
              <span className="block text-[#171719]">Architecture built</span>
              <span className="block text-zinc-500">to scale cleanly.</span>
            </EditorialTextReveal>
          </div>
          <div className="lg:col-span-6 lg:pl-16">
            <p className="max-w-md text-sm leading-relaxed text-zinc-600">
              Explore sample Pixvarse builds across flagship WordPress custom themes, Elementor &amp; Divi 5 design systems, WooCommerce storefronts, and custom Next.js / Laravel software.
            </p>
            <div className="mt-4">
              <PixvarseButton href="/case-studies" variant="outline-light">
                Explore demo showcases
              </PixvarseButton>
            </div>
          </div>
        </div>

        {/* 3 Architectural Device/Browser Showcase Cards with GSAP ScrollTrigger Parallax */}
        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SUCCESS_STORIES.map((card, idx) => (
            <motion.div
              key={card.id}
              data-story-card
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: EASE_GRAFIT }}
              className="flex"
            >
              <Link
                href={card.href}
                className={`group relative flex min-h-[450px] w-full flex-col justify-between overflow-hidden rounded-lg border border-black/10 p-7 text-white transition-transform duration-300 hover:-translate-y-1 ${card.bgClass}`}
              >
              {/* Subtle halftone dot layer for visual depth */}
              <div className="bg-halftone-dark pointer-events-none absolute inset-0 opacity-30" />

              <div className="relative z-10">
                <span className="inline-block border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/90">
                  DEMO SHOWCASE
                </span>
                <h3 className="mt-3 text-2xl font-normal leading-tight tracking-tight sm:text-[1.75rem]">
                  {card.headline}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/80">
                  {card.summary}
                </p>
              </div>

              {/* Layered Hardware / Browser Specimen Preview matching ref-scroll-02 */}
              <div className="relative z-10 my-5 flex flex-1 items-end justify-center pt-4">
                {card.theme === "indigo" && (
                  <div className="w-56 translate-y-4 -rotate-3 rounded-[26px] border-[5px] border-[#171719] bg-white p-4 text-[#171719] shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                    <div className="mx-auto mb-3 h-2 w-12 rounded-full bg-[#171719]/85" />
                    <div className="mb-2 flex items-center justify-center gap-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-50 text-[#5b5bf6]">
                        <Layers strokeWidth={1.6} className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                        <ShieldCheck strokeWidth={1.6} className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="text-center text-sm font-semibold leading-tight">
                      {card.previewTitle}
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-1.5 text-[8px] font-mono">
                      <div className="border border-black/10 bg-neutral-50 px-2 py-1 text-center">ACF Pro</div>
                      <div className="border border-black/10 bg-neutral-50 px-2 py-1 text-center text-[#5b5bf6]">CLS 0.00</div>
                    </div>
                  </div>
                )}

                {card.theme === "dark-violet" && (
                  <div className="relative flex w-full items-center justify-center">
                    <div className="absolute -left-2 bottom-2 h-32 w-40 -rotate-12 rounded-sm border border-white/10 bg-[#140e21]/90 p-3 text-[9px] text-zinc-500">
                      Divi 5 Presets
                    </div>
                    <div className="relative z-10 w-60 -rotate-2 rounded-sm border border-white/20 bg-[#1a102b]/95 p-5 text-center shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                      <div className="font-mono text-[10px] text-purple-300">Elementor + Divi 5</div>
                      <div className="mt-2 text-sm font-medium leading-snug text-white">
                        {card.previewTitle}
                      </div>
                      <div className="mx-auto mt-3 flex h-8 w-8 items-center justify-center rounded-md border border-purple-400/40 bg-[#6d28d9]/40">
                        <Code2 strokeWidth={1.6} className="h-4 w-4 text-purple-200" />
                      </div>
                      <div className="mt-3 inline-block bg-[#6d28d9] px-3 py-1 text-[10px] text-white">
                        {card.previewCta}
                      </div>
                    </div>
                  </div>
                )}

                {card.theme === "dark-slate" && (
                  <div className="w-full translate-x-4 translate-y-4 rotate-2 rounded-sm border border-white/20 bg-[#111115] p-5 shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[9px] text-zinc-400">
                      <span>{card.url}</span>
                      <span>TS · MVC</span>
                    </div>
                    <div className="mt-3 text-sm font-medium text-white">
                      {card.previewTitle}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="border border-white/10 bg-emerald-500/10 p-2.5 font-mono text-[11px] text-emerald-300">
                        <div>{card.statA}</div>
                        <div className="mt-0.5 text-[8px] text-emerald-200/70">App Router</div>
                      </div>
                      <div className="border border-white/10 bg-indigo-500/10 p-2.5 font-mono text-[11px] text-indigo-300">
                        <div>{card.statB}</div>
                        <div className="mt-0.5 text-[8px] text-indigo-200/70">REST Webhooks</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 text-xs">
                <span className="font-mono uppercase tracking-wider text-white/80">
                  {card.brand}
                </span>
                <span className="flex h-8 w-8 items-center justify-center bg-[#171719] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
                </span>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
