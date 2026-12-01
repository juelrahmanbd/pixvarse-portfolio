"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SUCCESS_STORIES } from "@/data/homepage";
import { PixvarseButton } from "@/components/ui/PixvarseButton";

export function SuccessStoriesSection() {
  return (
    <section className="border-t border-black/10 bg-[#fafafa] py-24 text-[#171719] lg:py-28">
      <div className="grafit-shell">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl">
              <span className="block text-[#171719]">Architecture built</span>
              <span className="block text-zinc-500">to scale cleanly.</span>
            </h2>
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

        {/* 3 Architecture Showcase Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SUCCESS_STORIES.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className={`group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-lg border border-black/10 p-7 text-white transition-transform duration-300 hover:-translate-y-1 ${card.bgClass}`}
            >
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

              {/* Tilted Browser / UI Preview Frame */}
              <div className="relative z-10 my-6 flex flex-1 items-center justify-center">
                {card.theme === "indigo" && (
                  <div className="w-60 translate-y-2 -rotate-3 rounded-xl border-4 border-[#171719] bg-white p-5 text-[#171719] shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                    <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-black/15" />
                    <div className="text-center text-sm font-medium leading-tight">
                      {card.previewTitle}
                    </div>
                    <div className="mt-3 text-center font-mono text-[10px] text-[#5b5bf6]">
                      {card.previewMetric}
                    </div>
                  </div>
                )}

                {card.theme === "dark-violet" && (
                  <div className="w-60 -rotate-2 rounded-sm border border-white/20 bg-[#1a102b] p-5 text-center shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                    <div className="font-mono text-[10px] text-purple-300">Elementor + Divi 5</div>
                    <div className="mt-2 text-sm font-medium leading-snug text-white">
                      {card.previewTitle}
                    </div>
                    <div className="mt-4 inline-block bg-[#6d28d9] px-3 py-1 text-[10px] text-white">
                      {card.previewCta}
                    </div>
                  </div>
                )}

                {card.theme === "dark-slate" && (
                  <div className="w-full max-w-[270px] rotate-2 rounded-sm border border-white/20 bg-[#141418] p-5 shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                    <div className="font-mono text-[9px] text-zinc-400">{card.url}</div>
                    <div className="mt-2 text-sm font-medium text-white">
                      {card.previewTitle}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="border border-white/10 bg-emerald-500/10 p-2 font-mono text-[11px] text-emerald-300">
                        {card.statA}
                      </div>
                      <div className="border border-white/10 bg-indigo-500/10 p-2 font-mono text-[11px] text-indigo-300">
                        {card.statB}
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
          ))}
        </div>
      </div>
    </section>
  );
}
