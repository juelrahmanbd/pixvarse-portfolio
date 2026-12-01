"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SUCCESS_STORIES_HOME } from "@/data/homepage";
import { GrafitButton } from "@/components/ui/GrafitButton";

const STORY_LOGOS: Record<string, string> = {
  viktor: "/assets/logos/clients/viktor.svg",
  Juicebox: "/assets/logos/clients/juicebox.svg",
  "{callstack}": "/assets/logos/clients/callstack.svg",
};

export function SuccessStoriesSection() {
  return (
    <section className="border-t border-black/10 bg-[#fafafa] py-24 text-[#171719] lg:py-28">
      <div className="grafit-shell">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl">
              <span className="block text-[#171719]">Work that moved</span>
              <span className="block text-zinc-500">the numbers.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-16">
            <p className="max-w-md text-sm leading-relaxed text-zinc-600">
              {SUCCESS_STORIES_HOME.description}
            </p>
            <div className="mt-4">
              <GrafitButton href={SUCCESS_STORIES_HOME.ctaHref} variant="outline-light">
                {SUCCESS_STORIES_HOME.ctaLabel}
              </GrafitButton>
            </div>
          </div>
        </div>

        {/* 3 Case Study Metric Cards matching ref-sec-stories.png */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SUCCESS_STORIES_HOME.cards.map((card) => {
            const bgClass =
              card.theme === "light-indigo"
                ? "bg-gradient-to-br from-[#2b265f] via-[#5b56d6] to-[#c7cbff] text-white"
                : card.theme === "violet-dark"
                ? "bg-[radial-gradient(circle_at_60%_30%,#3b1d6a_0%,#14101c_75%)] text-white"
                : "bg-[radial-gradient(circle_at_70%_40%,#1e1b38_0%,#0f0f12_75%)] text-white";

            return (
              <Link
                key={card.slug}
                href={card.href}
                className={`group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-lg border border-black/10 p-7 transition-transform duration-300 hover:-translate-y-1 ${bgClass}`}
              >
                <div className="relative z-10">
                  <h3 className="text-2xl font-normal leading-tight tracking-tight sm:text-[1.75rem]">
                    {card.metric}
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/80">
                    {card.summary}
                  </p>
                </div>

                {/* Tilted Device / Product Visual Frame */}
                <div className="relative z-10 my-6 flex flex-1 items-center justify-center">
                  {card.slug === "viktor" && (
                    <div className="w-56 translate-y-4 -rotate-6 rounded-2xl border-4 border-[#171719] bg-white p-5 text-[#171719] shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-black/15" />
                      <div className="text-center text-base font-medium leading-tight">
                        Viktor does the work. You keep the sign-off.
                      </div>
                      <div className="mt-3 text-center font-mono text-[10px] text-[#5b5bf6]">
                        +75% Sales Form CVR
                      </div>
                    </div>
                  )}

                  {card.slug === "jace-ai" && (
                    <div className="w-60 -rotate-2 rounded-sm border border-white/20 bg-[#1a102b] p-5 text-center shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                      <div className="font-mono text-[10px] text-purple-300">Juicebox</div>
                      <div className="mt-2 text-base font-medium leading-snug text-white">
                        Build a shortlist before the next sync
                      </div>
                      <div className="mt-4 inline-block bg-[#6d28d9] px-3 py-1 text-[10px] text-white">
                        Get started free
                      </div>
                    </div>
                  )}

                  {card.slug === "callstack" && (
                    <div className="w-full max-w-[270px] translate-x-4 rotate-2 rounded-sm border border-white/20 bg-[#141418] p-5 shadow-2xl transition-transform duration-300 group-hover:rotate-0">
                      <div className="font-mono text-[9px] text-zinc-500">callstack.com</div>
                      <div className="mt-2 text-sm font-medium text-white">
                        Engineering expertise. Built into AI.
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <div className="border border-white/10 bg-emerald-500/10 p-2 font-mono text-xs text-emerald-300">
                          3.7x
                        </div>
                        <div className="border border-white/10 bg-indigo-500/10 p-2 font-mono text-xs text-indigo-300">
                          +176%
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Client SVG + Square Arrow Box */}
                <div className="relative z-10 flex items-center justify-between">
                  <img
                    src={STORY_LOGOS[card.brand]}
                    alt={card.brand}
                    width={110}
                    height={22}
                    className="h-5 w-auto brightness-0 invert"
                  />
                  <span className="flex h-9 w-9 items-center justify-center border border-white/25 bg-[#171719]/90 text-white transition-colors group-hover:bg-white group-hover:text-[#171719]">
                    <ArrowRight strokeWidth={1.65} className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
