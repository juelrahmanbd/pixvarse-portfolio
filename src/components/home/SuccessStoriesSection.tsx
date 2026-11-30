"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SUCCESS_STORIES_HOME } from "@/data/homepage";
import { GrafitButton } from "@/components/ui/GrafitButton";

export function SuccessStoriesSection() {
  return (
    <section className="border-t border-black/10 bg-[#fafafa] py-20 text-[#171719] lg:py-28">
      <div className="grafit-shell">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
              {SUCCESS_STORIES_HOME.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-normal leading-[1.08] tracking-[-0.03em] sm:text-5xl">
              {SUCCESS_STORIES_HOME.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-12">
            <p className="max-w-lg text-base leading-relaxed text-zinc-600">
              {SUCCESS_STORIES_HOME.description}
            </p>
            <div className="mt-5">
              <GrafitButton href={SUCCESS_STORIES_HOME.ctaHref} variant="outline-light">
                {SUCCESS_STORIES_HOME.ctaLabel}
              </GrafitButton>
            </div>
          </div>
        </div>

        {/* 3 Case Study Metric Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SUCCESS_STORIES_HOME.cards.map((card) => {
            const bgClass =
              card.theme === "light-indigo"
                ? "bg-gradient-to-br from-[#e0e4ff] via-[#c7ceff] to-[#98a2ff] text-[#171719]"
                : card.theme === "violet-dark"
                ? "bg-gradient-to-br from-[#3b2178] via-[#271854] to-[#171719] text-white"
                : "bg-gradient-to-br from-[#232329] via-[#1a1a1f] to-[#111113] text-white";

            return (
              <Link
                key={card.slug}
                href={card.href}
                className={`group relative flex min-h-[420px] flex-col justify-between overflow-hidden border border-black/10 p-7 transition-transform duration-300 hover:-translate-y-1 ${bgClass}`}
              >
                <div>
                  <h3 className="text-2xl font-medium leading-tight tracking-tight sm:text-[1.75rem]">
                    {card.metric}
                  </h3>
                  <p
                    className={`mt-2 max-w-xs text-sm leading-relaxed ${
                      card.theme === "light-indigo" ? "text-zinc-800" : "text-zinc-300"
                    }`}
                  >
                    {card.summary}
                  </p>
                </div>

                {/* Abstracted Product / Ad Visual Frame */}
                <div className="my-6 flex items-center justify-center">
                  <div
                    className={`w-full max-w-[260px] -rotate-2 border p-4 shadow-xl transition-transform duration-300 group-hover:rotate-0 ${
                      card.theme === "light-indigo"
                        ? "border-black/15 bg-white text-[#171719]"
                        : "border-white/15 bg-[#121216]/90 text-white"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] opacity-65">
                      <span>{card.tag}</span>
                      <span>{card.mockupMetric}</span>
                    </div>
                    <div className="mt-3 text-sm font-medium">
                      {card.theme === "light-indigo"
                        ? "Viktor handles the workflow automatically."
                        : card.theme === "violet-dark"
                        ? "AI recruiting sprint: 50 creative hooks."
                        : "Engineering expertise. Built into AI."}
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      <span className="h-1.5 w-12 bg-[#5b5bf6]" />
                      <span className="h-1.5 w-8 bg-current opacity-20" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold tracking-tight">{card.brand}</span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                      card.theme === "light-indigo"
                        ? "border-black/15 bg-[#171719] text-white group-hover:bg-[#5b5bf6]"
                        : "border-white/20 bg-white/10 text-white group-hover:bg-white group-hover:text-[#171719]"
                    }`}
                  >
                    <ArrowRight className="h-4 w-4" />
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
