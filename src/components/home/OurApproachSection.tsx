"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OUR_APPROACH_STEPS } from "@/data/homepage";

export function OurApproachSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = OUR_APPROACH_STEPS[activeIdx];

  return (
    <section
      id="our-approach"
      className="border-t border-white/10 bg-[#171719] py-20 text-[#fafafa] lg:py-28"
    >
      <div className="grafit-shell">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
          OUR APPROACH
        </h2>

        {/* Main Display Split */}
        <div className="mt-10 grid min-h-[340px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
                  {current.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.illustration}
                src={current.illustration}
                alt={current.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="h-60 w-full max-w-[340px] object-contain"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* 6-Tab Bottom Switcher */}
        <div className="mt-12 grid grid-cols-2 border border-white/10 sm:grid-cols-3 lg:grid-cols-6">
          {OUR_APPROACH_STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer border-b border-r border-white/10 p-4 text-left transition-colors last:border-r-0 ${
                  isActive
                    ? "bg-white/[0.06] text-white"
                    : "bg-transparent text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-300"
                }`}
              >
                <div className="font-mono text-[10px] text-[#818cf8]">0{idx + 1}</div>
                <div className="mt-1.5 text-xs font-medium leading-snug">{step.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
