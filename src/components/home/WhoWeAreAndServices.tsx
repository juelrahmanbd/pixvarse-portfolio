"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart3, Sparkles, TrendingUp } from "lucide-react";
import { SERVICES_BENTO, WHO_WE_ARE_DATA } from "@/data/homepage";

export function WhoWeAreAndServices() {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeVariant, setActiveVariant] = useState<"A" | "B">("B");

  return (
    <section className="bg-[#fafafa] text-[#171719]">
      {/* Who We Are Intro */}
      <div className="grafit-shell pt-20 pb-14 text-center lg:pt-28 lg:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
          {WHO_WE_ARE_DATA.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-normal tracking-[-0.03em] text-[#171719] sm:text-5xl lg:text-[3.5rem] lg:leading-[0.96]">
          {WHO_WE_ARE_DATA.headline}
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-zinc-500 sm:text-2xl">
          {WHO_WE_ARE_DATA.statementParts.map((part, i) =>
            part.type === "highlight" ? (
              <Link
                key={i}
                href={part.href!}
                className="mx-0.5 inline-flex items-center gap-1.5 border border-black/15 bg-white px-2.5 py-0.5 text-[#171719] shadow-2xs transition-colors hover:border-[#5b5bf6] hover:text-[#5b5bf6]"
              >
                <Sparkles strokeWidth={1.65} className="h-3.5 w-3.5 text-[#5b5bf6]" />
                <span>{part.content}</span>
              </Link>
            ) : (
              <span key={i}>{part.content}</span>
            )
          )}
        </p>
      </div>

      {/* 3-Card Services Bento matching ref-sec-services.png */}
      <div id="services" className="grafit-shell pb-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_BENTO.map((card) => (
            <div
              key={card.id}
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
                    <div className="absolute inset-x-0 bottom-0 top-7 flex flex-col justify-center bg-[#171719] p-4 text-white">
                      <div className="text-[9px] font-mono text-zinc-400">LEGACY BUILD</div>
                      <div className="mt-1.5 text-sm font-medium leading-tight">
                        Heavy plugins &amp;
                        <br />
                        slow templates
                      </div>
                      <span className="mt-4 inline-block w-fit border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[8px] uppercase text-zinc-300">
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
                          <div className="text-[9px] font-mono text-[#5b5bf6]">CUSTOM WORDPRESS</div>
                          <div className="mt-1.5 text-xs font-semibold leading-tight">
                            Clean theme, ACF Pro, Divi 5 &amp; hardened speed.
                          </div>
                          <div className="mt-2 inline-block bg-[#171719] px-2 py-0.5 text-[9px] text-white">
                            Explore WP Core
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
                      className="pointer-events-none absolute bottom-0 top-7 w-0.5 bg-white/80 shadow"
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
                        <span>Stack</span>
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
                      <div className="rounded-xs bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] p-2.5">
                        <div className="text-xs font-medium leading-tight">
                          Custom software &amp; APIs.
                        </div>
                        <div className="mt-1 flex items-center justify-between font-mono text-[8px] text-indigo-100">
                          <span>Strict TS</span>
                          <span>Clean MVC</span>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-xs border border-black/15 bg-[#1a1a1f] p-3 text-white shadow-md">
                      <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
                        <span>Vitals</span>
                        <BarChart3 strokeWidth={1.65} className="h-3.5 w-3.5 text-[#f59e0b]" />
                      </div>
                      <div>
                        <div className="text-[9px] text-zinc-400">Architecture</div>
                        <div className="text-sm font-semibold">Modular</div>
                      </div>
                      <svg viewBox="0 0 100 40" className="w-full">
                        <path
                          d={
                            activeVariant === "B"
                              ? "M 4 36 Q 42 32 96 6"
                              : "M 4 36 Q 50 30 96 22"
                          }
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2"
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
                    {/* Background clean landing browser */}
                    <div className="absolute right-0 bottom-0 h-44 w-52 rounded-xs border border-black/10 bg-white/95 p-3 shadow-md">
                      <div className="border-b border-black/10 pb-1 font-mono text-[8px] text-zinc-400">
                        pixvarse.com
                      </div>
                      <div className="mt-4 text-center text-xs font-medium text-[#171719]">
                        Technical SEO &amp;
                        <br />
                        Conversion Architecture.
                      </div>
                      <div className="mx-auto mt-3 h-4 w-20 bg-zinc-200" />
                    </div>
                    {/* Overlapping SEO / Growth Highlight Card */}
                    <div className="relative z-10 w-36 rounded-xs border border-black/15 bg-white shadow-xl">
                      <div className="bg-gradient-to-br from-[#6366f1] via-[#7c3aed] to-[#4f46e5] p-3 text-center text-white">
                        <div className="text-[10px] font-medium leading-tight">
                          Clean schema, fast LCP &amp; landing pages.
                        </div>
                        <div className="mt-2 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[8px]">
                          Technical SEO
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

              {/* Card Copy + Outlined Button matching ref-sec-services.png */}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
