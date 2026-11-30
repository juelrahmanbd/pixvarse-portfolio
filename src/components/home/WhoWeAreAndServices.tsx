"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { SERVICES_BENTO, WHO_WE_ARE_DATA } from "@/data/homepage";

export function WhoWeAreAndServices() {
  const [sliderPos, setSliderPos] = useState(52);
  const [activeVariant, setActiveVariant] = useState<"A" | "B">("B");

  return (
    <section className="bg-[#fafafa] text-[#171719]">
      {/* Who We Are Intro */}
      <div className="grafit-shell pt-20 pb-14 lg:pt-28 lg:pb-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
          {WHO_WE_ARE_DATA.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-normal tracking-[-0.03em] text-[#171719] sm:text-5xl lg:text-[3.5rem]">
          {WHO_WE_ARE_DATA.headline}
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-zinc-500 sm:text-2xl">
          {WHO_WE_ARE_DATA.statementParts.map((part, i) =>
            part.type === "highlight" ? (
              <Link
                key={i}
                href={part.href!}
                className="mx-1 inline-flex items-center gap-1.5 border border-black/15 bg-white px-2.5 py-0.5 text-[#171719] shadow-2xs transition-colors hover:border-[#5b5bf6] hover:text-[#5b5bf6]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#5b5bf6]" />
                <span>{part.content}</span>
              </Link>
            ) : (
              <span key={i}>{part.content}</span>
            )
          )}
        </p>
      </div>

      {/* 3-Card Services Bento */}
      <div id="services" className="grafit-shell pb-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_BENTO.map((card) => (
            <div
              key={card.id}
              className="group flex flex-col justify-between border border-black/10 bg-white transition-all duration-200 hover:border-black/25 hover:shadow-lg"
            >
              {/* Interactive UI Mockup Frame */}
              <div className="relative h-64 overflow-hidden border-b border-black/10 bg-[#f4f4f6] p-5">
                {card.mockupType === "before-after" && (
                  <div className="relative h-full w-full overflow-hidden border border-black/10 bg-white shadow-sm">
                    {/* Browser top bar */}
                    <div className="flex items-center justify-between border-b border-black/10 bg-neutral-50 px-3 py-1.5 text-[10px] text-zinc-500">
                      <span className="font-mono">viktor.com</span>
                      <div className="flex gap-1">
                        <span className="border border-black/10 bg-white px-1.5 py-0.5 font-mono text-[9px]">
                          BEFORE / AFTER
                        </span>
                      </div>
                    </div>
                    {/* Before layer */}
                    <div className="absolute inset-x-0 bottom-0 top-7 flex flex-col justify-center bg-neutral-100 p-4 text-zinc-400">
                      <div className="h-2.5 w-16 bg-zinc-300" />
                      <div className="mt-2 h-4 w-36 bg-zinc-300" />
                      <div className="mt-2 h-2 w-44 bg-zinc-200" />
                      <span className="mt-4 inline-block w-fit border border-zinc-300 px-2 py-1 font-mono text-[9px]">
                        BEFORE · 1.2% CVR
                      </span>
                    </div>
                    {/* After clipped layer */}
                    <div
                      style={{ width: `${sliderPos}%` }}
                      className="absolute bottom-0 left-0 top-7 overflow-hidden bg-[#171719] text-white"
                    >
                      <div className="w-[320px] p-4">
                        <div className="font-mono text-[9px] text-[#818cf8]">AFTER · AI-NATIVE SYSTEM</div>
                        <div className="mt-1.5 text-sm font-medium leading-tight">
                          Your AI coworker, ready to ship.
                        </div>
                        <div className="mt-3 inline-flex items-center gap-1 bg-white px-2.5 py-1 text-[10px] font-medium text-[#171719]">
                          Start free →
                        </div>
                      </div>
                    </div>
                    {/* Interactive slider */}
                    <input
                      type="range"
                      min={20}
                      max={85}
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      aria-label="Compare before and after website revamp"
                      className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
                    />
                    <div
                      style={{ left: `${sliderPos}%` }}
                      className="pointer-events-none absolute bottom-0 top-7 w-0.5 bg-[#5b5bf6]"
                    >
                      <div className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-[#5b5bf6] text-[9px] text-white shadow">
                        ↔
                      </div>
                    </div>
                  </div>
                )}

                {card.mockupType === "cro-analytics" && (
                  <div className="grid h-full grid-cols-2 gap-3">
                    <div className="flex flex-col justify-between border border-black/10 bg-[#171719] p-3.5 text-white">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-zinc-400">EXPERIMENT</span>
                        <div className="flex border border-white/15">
                          {(["A", "B"] as const).map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setActiveVariant(v)}
                              className={`cursor-pointer px-1.5 py-0.5 font-mono text-[9px] ${
                                activeVariant === v ? "bg-[#5b5bf6] text-white" : "text-zinc-400"
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-lg font-medium leading-tight">
                          {activeVariant === "B" ? "+75% lift" : "Baseline"}
                        </div>
                        <div className="mt-1 text-[10px] text-zinc-400">
                          {activeVariant === "B" ? "120+ Variants tested" : "Control funnel"}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 font-mono text-[10px] text-[#818cf8]">
                        <TrendingUp className="h-3 w-3" />
                        <span>{activeVariant === "B" ? "CTR 3.2%" : "CTR 1.4%"}</span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between border border-black/10 bg-white p-3.5">
                      <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500">
                        <span>GA4 / POSTHOG</span>
                        <BarChart3 className="h-3.5 w-3.5 text-[#5b5bf6]" />
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="text-[10px] text-zinc-500">Users (7d)</div>
                          <div className="text-base font-semibold">2,400</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-zinc-500">Demo CVR</div>
                          <div className="text-base font-semibold text-[#5b5bf6]">
                            {activeVariant === "B" ? "3.8%" : "1.2%"}
                          </div>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-neutral-100">
                        <div
                          className={`h-full bg-[#5b5bf6] transition-all duration-300 ${
                            activeVariant === "B" ? "w-4/5" : "w-1/3"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {card.mockupType === "ads-landing" && (
                  <div className="relative flex h-full items-center justify-center gap-3">
                    <div className="w-1/2 border border-black/10 bg-[#4f46e5] p-3 text-white shadow-md">
                      <div className="font-mono text-[9px] uppercase tracking-wider text-indigo-200">
                        Meta Ads · Sponsored
                      </div>
                      <div className="mt-2 text-xs font-medium leading-snug">
                        Ship AI workflows in minutes, not quarters.
                      </div>
                      <div className="mt-3 inline-block bg-white px-2 py-0.5 text-[9px] font-semibold text-[#171719]">
                        Book Demo
                      </div>
                    </div>
                    <div className="w-1/2 border border-black/10 bg-white p-3 shadow-md">
                      <div className="font-mono text-[9px] text-zinc-400">viktor.com/demo</div>
                      <div className="mt-2 text-xs font-semibold text-[#171719]">
                        1:1 Message-Matched Landing
                      </div>
                      <div className="mt-2 space-y-1">
                        <div className="h-1.5 w-full bg-neutral-200" />
                        <div className="h-1.5 w-3/4 bg-neutral-200" />
                      </div>
                      <div className="mt-3 inline-block bg-[#171719] px-2 py-0.5 text-[9px] text-white">
                        Confirm slot →
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body & Link */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl font-normal tracking-tight text-[#171719]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {card.description}
                  </p>
                </div>
                <Link
                  href={card.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#171719] transition-colors group-hover:text-[#5b5bf6]"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
