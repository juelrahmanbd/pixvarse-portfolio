"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS_HOME } from "@/data/homepage";
import { MOTION_TRANSITION } from "@/lib/motion";
import { Crosshair } from "@/components/ui/Crosshair";

const TAB_LOGO_MAP: Record<string, string> = {
  callstack: "/assets/logos/clients/callstack.svg",
  viktor: "/assets/logos/clients/viktor.svg",
  icproject: "/assets/logos/clients/icproject.svg",
};

export function TestimonialsSection() {
  const [selected, setSelected] = useState(0);
  const active = TESTIMONIALS_HOME[selected];

  return (
    <section className="border-t border-white/10 bg-[#171719] py-24 text-[#fafafa] lg:py-32">
      <div className="grafit-shell">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
          WHAT CLIENTS SAY
        </p>
        <h2 className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-[3.5rem] sm:leading-[1.05]">
          Growth, in their words.
        </h2>

        <div className="relative mt-12 grid grid-cols-1 border border-white/10 lg:grid-cols-12">
          {/* 4 Corner Crosshair Markers matching ref-sec-testimonials.png */}
          <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-10 text-zinc-500" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-10 text-zinc-500" />

          {/* Client Selector Tabs */}
          <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10 lg:col-span-3 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-b-0 lg:border-r">
            {TESTIMONIALS_HOME.map((item, idx) => {
              const isSelected = idx === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.company}
                  onClick={() => setSelected(idx)}
                  className={`relative flex cursor-pointer items-center justify-center px-4 py-7 transition-colors lg:py-12 ${
                    isSelected
                      ? "bg-[#222227] text-white"
                      : "bg-transparent text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-300"
                  }`}
                >
                  <img
                    src={TAB_LOGO_MAP[item.id]}
                    alt={item.company}
                    width={120}
                    height={22}
                    className={`h-5 w-auto transition-opacity ${
                      isSelected ? "opacity-100 brightness-0 invert" : "opacity-50"
                    }`}
                  />
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-16 bg-[#5b5bf6]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quote Card */}
          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:border-r lg:border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={MOTION_TRANSITION.fast}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <Quote strokeWidth={1.35} className="h-7 w-7 text-zinc-600" />
                  <blockquote className="mt-6 text-lg leading-relaxed text-zinc-100 sm:text-xl">
                    “{active.quote}”
                  </blockquote>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#242429] font-mono text-xs text-[#818cf8]">
                      {active.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{active.author}</div>
                      <div className="text-xs text-zinc-400">{active.role}</div>
                    </div>
                  </div>
                  <Link
                    href={active.caseStudyHref}
                    className="inline-flex items-center gap-3 border border-white/15 bg-[#1b1b1f] pl-4 pr-1 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <span>See case study</span>
                    <span className="flex h-7 w-7 items-center justify-center bg-white/10">
                      <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Metric Highlight Card with Glowing Radial & Gradient Spline */}
          <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.12),#171719_68%)] p-8 text-center lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={MOTION_TRANSITION.fast}
                className="relative z-10 pb-8"
              >
                <div className="text-5xl font-normal tracking-tight text-indigo-100">
                  {active.metricValue}
                </div>
                <div className="mt-2 text-sm font-medium text-zinc-200">{active.metricLabel}</div>
                <div className="mt-1 text-xs text-zinc-400">{active.metricSub}</div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Orange-to-Indigo Glowing Curve */}
            <svg
              viewBox="0 0 260 80"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 w-full"
            >
              <defs>
                <linearGradient id="testSpline" x1="0" y1="75" x2="260" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#f97316" />
                  <stop offset="0.55" stopColor="#5b5bf6" />
                  <stop offset="1" stopColor="#818cf8" />
                </linearGradient>
              </defs>
              <path
                d="M 0 78 C 65 40, 120 55, 165 50 C 205 46, 235 28, 260 10"
                stroke="url(#testSpline)"
                strokeWidth="2"
              />
              <circle cx="152" cy="51" r="3.5" fill="#ffffff" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
