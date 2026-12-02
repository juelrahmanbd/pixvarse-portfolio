"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Cpu, Layers, Rocket, TrendingUp, Users } from "lucide-react";
import { OUR_APPROACH_STEPS } from "@/data/homepage";
import { MOTION_TRANSITION } from "@/lib/motion";

const TAB_ICONS = [Compass, Users, Cpu, TrendingUp, Layers, Rocket];

export function OurApproachSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = OUR_APPROACH_STEPS[activeIdx];
  const stepNumber = `0${activeIdx + 1}`;

  return (
    <section
      id="our-approach"
      aria-labelledby="our-approach-heading"
      className="border-t border-white/10 bg-[#171719] py-20 text-[#fafafa] sm:py-24 lg:py-28"
    >
      <div className="grafit-shell">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <h2
            id="our-approach-heading"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a5b4fc]"
          >
            OUR APPROACH
          </h2>
          <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">
            {stepNumber} / 0{OUR_APPROACH_STEPS.length}
          </span>
        </div>

        {/* Main Display Split */}
        <div className="mt-10 grid min-h-[320px] grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={MOTION_TRANSITION.fast}
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#818cf8]">
                  <span>PRINCIPLE {stepNumber}</span>
                </span>
                <h3 className="mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem]">
                  {current.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border border-white/10 bg-[#121215] p-6 sm:p-8">
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-[#818cf8]/70" />
              <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-[#818cf8]/70" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-[#818cf8]/70" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-[#818cf8]/70" />

              <AnimatePresence mode="wait">
                <motion.img
                  key={current.illustration}
                  src={current.illustration}
                  alt={current.title}
                  width={360}
                  height={280}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={MOTION_TRANSITION.fast}
                  className="h-full max-h-64 w-full max-w-[360px] object-contain"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 6-Tab Bottom Strip */}
        <div
          aria-label="Engineering approach principles"
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6 lg:gap-6"
        >
          {OUR_APPROACH_STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            const Icon = TAB_ICONS[idx % TAB_ICONS.length];
            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`group cursor-pointer border-t-2 pt-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8] ${
                  isActive
                    ? "border-[#5b5bf6] text-white"
                    : "border-white/15 text-zinc-400 hover:border-white/35 hover:text-zinc-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    strokeWidth={1.65}
                    aria-hidden="true"
                    className={`h-4 w-4 transition-colors ${
                      isActive ? "text-[#818cf8]" : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  />
                  <span
                    className={`font-mono text-[10px] tracking-[0.12em] ${
                      isActive ? "text-[#a5b4fc]" : "text-zinc-500"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-2.5 text-xs font-medium leading-snug">{step.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
