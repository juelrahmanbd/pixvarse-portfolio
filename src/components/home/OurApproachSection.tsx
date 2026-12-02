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

  return (
    <section
      id="our-approach"
      className="border-t border-white/10 bg-[#171719] py-24 text-[#fafafa] lg:py-32"
    >
      <div className="grafit-shell">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
          OUR APPROACH
        </h2>

        {/* Main Display Split */}
        <div className="mt-12 grid min-h-[360px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={MOTION_TRANSITION.fast}
              >
                <h3 className="text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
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
                transition={MOTION_TRANSITION.fast}
                className="h-72 w-full max-w-[380px] object-contain"
                style={{ imageRendering: "pixelated" }}
              />
            </AnimatePresence>
          </div>
        </div>

        {/* 6-Tab Bottom Strip matching ref-sec-approach.png */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {OUR_APPROACH_STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            const Icon = TAB_ICONS[idx % TAB_ICONS.length];
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer border-t-2 pt-4 text-left transition-colors ${
                  isActive
                    ? "border-[#5b5bf6] text-white"
                    : "border-white/15 text-zinc-500 hover:border-white/35 hover:text-zinc-300"
                }`}
              >
                <Icon
                  strokeWidth={1.65}
                  className={`h-4 w-4 ${isActive ? "text-[#818cf8]" : "text-zinc-500"}`}
                />
                <div className="mt-2.5 text-xs font-medium leading-snug">{step.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
