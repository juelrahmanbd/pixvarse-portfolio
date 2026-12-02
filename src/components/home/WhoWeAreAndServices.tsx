"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart3, Code2, LayoutTemplate, Search, TrendingUp } from "lucide-react";
import { SERVICES_BENTO, WHO_WE_ARE_DATA } from "@/data/homepage";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { EASE_GRAFIT, VIEWPORT_ONCE } from "@/lib/motion";

export function WhoWeAreAndServices() {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeVariant, setActiveVariant] = useState<"A" | "B">("B");
  const chipIcons = [LayoutTemplate, Code2, Search];

  return (
    <section className="bg-[#fafafa] text-[#171719]">
      {/* Who We Are Intro */}
      <div className="grafit-shell pt-20 pb-14 text-center lg:pt-28 lg:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
          {WHO_WE_ARE_DATA.eyebrow}
        </p>
        <EditorialTextReveal
          as="h2"
          className="mt-4 text-4xl font-normal tracking-[-0.03em] text-[#171719] sm:text-5xl lg:text-[3.5rem] lg:leading-[0.98]"
        >
          {WHO_WE_ARE_DATA.headline}
        </EditorialTextReveal>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-zinc-500 sm:text-2xl">
          {WHO_WE_ARE_DATA.statementParts.map((part, i) => {
            if (part.type !== "highlight") {
              return <span key={i}>{part.content}</span>;
            }
            const chipIdx = part.content.toLowerCase().includes("wordpress")
              ? 0
              : part.content.toLowerCase().includes("saas")
              ? 1
              : 2;
            const ChipIcon = chipIcons[chipIdx] ?? LayoutTemplate;
            return (
              <Link
                key={i}
                href={part.href!}
                className="mx-1 inline-flex items-center gap-1.5 rounded-xs border border-black/15 bg-white px-2.5 py-0.5 text-[#171719] shadow-2xs transition-colors hover:border-[#5b5bf6] hover:text-[#5b5bf6]"
              >
                <ChipIcon strokeWidth={1.65} className="h-3.5 w-3.5 text-[#5b5bf6]" />
                <span>{part.content}</span>
              </Link>
            );
          })}
        </p>
      </div>

      {/* 3-Card Services Bento matching ref-scroll-01.png */}
      <div id="services" className="grafit-shell pb-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_BENTO.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_GRAFIT }}
              className="group flex flex-col justify-between rounded-sm border border-black/10 bg-white p-5 transition-all duration-200 hover:border-black/25 hover:shadow-md"
            >
              {/* Inner Preview Stage */}
              <div className="relative h-64 overflow-hidden rounded-xs border border-black/10 bg-[#f2f2f5] p-5">
                {card.mockupType === "before-after" && (
                  <div className="relative h-full w-full overflow-hidden rounded-xs border border-black/15 bg-white shadow-lg">
                    <div className="flex items-center justify-between border-b border-black/10 bg-[#232329] px-3 py-1.5 text-[10px] text-zinc-300">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="font-mono text-[10px]">wordpress-core.pixvarse.com</span>
                      <span className="w-6" />
                    </div>
                    {/* Before Dark Side */}
                    <div className="absolute inset-x-0 bottom-0 top-7 flex flex-col justify-between bg-[#171719] p-4 text-white">
                      <div>
                        <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500">
                          <span>LEGACY BUILD</span>
                          <span>32 PLUGINS</span>
                        </div>
                        <div className="mt-2.5 text-sm font-medium leading-tight">
                          Bloated templates &amp;
                          <br />
                          slow LCP
                        </div>
                        <div className="mt-3 space-y-1.5 opacity-45">
                          <div className="h-1.5 w-24 rounded-full bg-zinc-700" />
                          <div className="h-1.5 w-16 rounded-full bg-zinc-700" />
                        </div>
                      </div>
                      <span className="inline-block w-fit border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[8px] uppercase text-zinc-300">
                        BEFORE
                      </span>
                    </div>
                    {/* After Light Clipped Side */}
                    <div
                      style={{ left: `${sliderPos}%` }}
                      className="absolute bottom-0 right-0 top-7 overflow-hidden bg-gradient-to-br from-white via-[#f5f6ff] to-[#e0e4ff] text-[#171719]"
                    >
                      <div className="flex h-full flex-col justify-between p-4">
                        <div>
                          <div className="text-[9px] font-mono text-[#5b5bf6]">CUSTOM WP + ACF</div>
                          <div className="mt-1.5 text-xs font-semibold leading-tight">
                            Clean theme, Divi 5 &amp; Elementor Pro.
                          </div>
                          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                            <div className="border border-black/10 bg-white/90 p-1.5 text-[8px] font-mono">Gutenberg</div>
                            <div className="border border-black/10 bg-white/90 p-1.5 text-[8px] font-mono">WooCommerce</div>
                          </div>
                        </div>
                        <span className="self-end border border-black/15 bg-white px-2 py-0.5 font-mono text-[8px] uppercase">
                          AFTER
                        </span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={22}
                      max={78}
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      aria-label="Compare legacy template versus custom WordPress engineering"
                      className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
                    />
                    <div
                      style={{ left: `${sliderPos}%` }}
                      className="pointer-events-none absolute bottom-0 top-7 w-0.5 bg-white/85 shadow"
                    >
                      <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-[#27272a] text-[10px] text-white shadow">
                        ↔
                      </div>
                    </div>
                  </div>
                )}

                {card.mockupType === "cro-experiment" && (
                  <div className="grid h-full grid-cols-12 gap-3">
                    <div className="col-span-7 flex flex-col justify-between rounded-xs border border-black/15 bg-[#1e1e23] p-3.5 text-white shadow-md">
                      <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
                        <span>Engineering</span>
                        <div className="flex border border-white/15">
                          {(["A", "B"] as const).map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setActiveVariant(v)}
                              className={`cursor-pointer px-1.5 py-0.5 text-[9px] ${
                                activeVariant === v ? "bg-[#5b5bf6] text-white" : "text-zinc-400"
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <div className="text-[9px] text-zinc-400">Frontend</div>
                          <div className="font-semibold">Next.js</div>
                        </div>
                        <div>
                          <div className="text-[9px] text-zinc-400">Backend</div>
                          <div className="font-semibold text-[#a5b4fc]">
                            {activeVariant === "B" ? "Laravel" : "REST API"}
                          </div>
                        </div>
                      </div>
                      <div className="relative overflow-hidden rounded-xs bg-gradient-to-br from-[#4f46e5] via-[#6d28d9] to-[#4338ca] p-2.5">
                        <div className="text-xs font-medium leading-tight">
                          Custom software &amp; APIs.
                        </div>
                        <div className="mt-2 flex items-center gap-1.5">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 font-mono text-[8px]">R</span>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 font-mono text-[8px]">TS</span>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 font-mono text-[8px]">API</span>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-xs border border-black/15 bg-[#1a1a1f] p-3 text-white shadow-md">
                      <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
                        <span>Telemetry</span>
                        <BarChart3 strokeWidth={1.65} className="h-3.5 w-3.5 text-[#f59e0b]" />
                      </div>
                      <div>
                        <div className="text-[9px] text-zinc-400">Core Web Vitals</div>
                        <div className="text-sm font-semibold">Modular</div>
                      </div>
                      <svg viewBox="0 0 100 40" className="w-full overflow-visible">
                        <path
                          d={
                            activeVariant === "B"
                              ? "M 4 36 Q 42 32 94 7"
                              : "M 4 36 Q 50 30 94 22"
                          }
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2"
                        />
                        <circle
                          cx="94"
                          cy={activeVariant === "B" ? 7 : 22}
                          r="2.5"
                          fill="#fde68a"
                        />
                      </svg>
                      <div className="flex items-center justify-between font-mono text-[8px] text-zinc-400">
                        <span>SSR / SSG</span>
                        <TrendingUp className="h-3 w-3 text-emerald-400" />
                      </div>
                    </div>
                  </div>
                )}

                {card.mockupType === "ads-alignment" && (
                  <div className="relative h-full w-full">
                    {/* Background clean browser wireframe matching ref-scroll-01 right card */}
                    <div className="absolute right-0 bottom-0 h-44 w-56 rounded-xs border border-black/10 bg-white/95 p-3 shadow-md">
                      <div className="flex items-center justify-between border-b border-black/10 pb-1 font-mono text-[8px] text-zinc-400">
                        <span>pixvarse.com</span>
                        <span>SEO + CRO</span>
                      </div>
                      <div className="mt-4 text-center text-xs font-medium text-[#171719]">
                        Technical SEO &amp;
                        <br />
                        Conversion Architecture.
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-1.5 px-2">
                        <div className="h-5 rounded-xs bg-zinc-100" />
                        <div className="h-5 rounded-xs bg-indigo-50" />
                        <div className="h-5 rounded-xs bg-zinc-100" />
                      </div>
                    </div>
                    {/* Overlapping SEO / Ecosystem Wheel Popup */}
                    <div className="relative z-10 w-36 overflow-hidden rounded-xs border border-black/15 bg-white shadow-xl">
                      <div className="bg-gradient-to-br from-[#6366f1] via-[#7c3aed] to-[#4f46e5] p-3 text-center text-white">
                        <div className="text-[10px] font-medium leading-tight">
                          Schema, Speed &amp; Landings
                        </div>
                        <div className="mx-auto mt-2.5 grid h-11 w-11 grid-cols-2 gap-1 rounded-full border border-white/25 p-1.5">
                          <span className="rounded-full bg-white/80" />
                          <span className="rounded-full bg-emerald-300/90" />
                          <span className="rounded-full bg-amber-300/90" />
                          <span className="rounded-full bg-white/60" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between px-2.5 py-1.5 font-mono text-[8px] text-zinc-500">
                        <span>Core Vitals</span>
                        <span>CRO Ready</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Copy + Outlined Button */}
              <div className="pt-6">
                <h3 className="text-2xl font-normal tracking-tight text-[#171719]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  {card.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center justify-center rounded-xs border border-black/15 bg-white px-4 py-2.5 text-xs font-medium text-[#171719] transition-colors hover:border-black/40 hover:bg-neutral-50"
                  >
                    {card.ctaLabel}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
