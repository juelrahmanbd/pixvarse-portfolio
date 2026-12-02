"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Zap } from "lucide-react";
import { GROWTH_ENGINE_PHASES } from "@/data/homepage";
import { MOTION_TRANSITION, prefersReducedMotion, registerGsapScrollTrigger } from "@/lib/motion";

const COLUMNS = ["DISCOVERY", "WORDPRESS", "APPLICATIONS", "SEO & GROWTH"] as const;
const NODE_PILLS = ["Strategy", "Build", "SEO & Data", "Scale"] as const;

export function GrowthEngineSticky() {
  const [activePhase, setActivePhase] = useState(0);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrubBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    triggerRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActivePhase(idx);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.15 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    const bar = scrubBarRef.current;
    if (!sec || !bar || prefersReducedMotion() || !registerGsapScrollTrigger()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0.08 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top center",
            end: "bottom bottom",
            scrub: 0.6,
          },
        }
      );
    }, sec);

    return () => ctx.revert();
  }, []);

  const current = GROWTH_ENGINE_PHASES[activePhase] ?? GROWTH_ENGINE_PHASES[0];
  const pointIcons = [CheckCircle2, TrendingUp, Zap];

  // Visual wave paths matching ref-scroll-04 / ref-scroll-05 / ref-scroll-06 progression
  const waveConfig = [
    {
      d: "M 0 138 C 70 152, 125 128, 195 142 C 265 156, 330 120, 415 134 C 485 146, 540 132, 600 138",
      nodes: [
        { x: 75, y: 144, tag: "Legacy plugins", metric: "", warn: true },
        { x: 225, y: 146, tag: "Dev bottleneck", metric: "", warn: true },
        { x: 375, y: 130, tag: "Slow mobile load", metric: "", warn: true },
        { x: 525, y: 135, tag: "Fragmented vendor", metric: "", warn: true },
      ],
    },
    {
      d: "M 0 125 C 120 123, 240 121, 360 121 C 460 121, 530 123, 600 122",
      nodes: [
        { x: 75, y: 124, tag: "Discovery", metric: "", warn: false },
        { x: 225, y: 122, tag: "Clean WordPress", metric: "", warn: false },
        { x: 375, y: 121, tag: "Next.js & APIs", metric: "", warn: false },
        { x: 525, y: 122, tag: "Schema & Speed", metric: "", warn: false },
      ],
    },
    {
      d: "M 0 152 C 130 144, 240 120, 360 88 C 455 62, 535 32, 600 14",
      nodes: [
        { x: 75, y: 145, tag: "AUDIT", metric: "Clean", warn: false },
        { x: 225, y: 122, tag: "CORE", metric: "WordPress", warn: false },
        { x: 375, y: 84, tag: "VITALS", metric: "Fast LCP", warn: false },
        { x: 525, y: 36, tag: "SCALE", metric: "Global", warn: false },
      ],
    },
  ][activePhase] ?? {
    d: "M 0 152 C 130 144, 240 120, 360 88 C 455 62, 535 32, 600 14",
    nodes: [
      { x: 75, y: 145, tag: "AUDIT", metric: "Clean", warn: false },
      { x: 225, y: 122, tag: "CORE", metric: "WordPress", warn: false },
      { x: 375, y: 84, tag: "VITALS", metric: "Fast LCP", warn: false },
      { x: 525, y: 36, tag: "SCALE", metric: "Global", warn: false },
    ],
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#171719] text-[#fafafa]">
      <div aria-hidden="true" className="bg-infinite-grid pointer-events-none absolute inset-0 opacity-65" />
      <div className="grafit-shell relative z-10 py-24 lg:py-32">
        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Viewport Left + Right Stage */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={MOTION_TRANSITION.fast}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#818cf8]">
                    0{activePhase + 1} / ENGINEERING SYSTEM
                  </p>
                  <h2 className="mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
                    {current.headline}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {current.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* 3 Interactive Phase Selector Rows matching ref-scroll-05/06 */}
              <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
                {GROWTH_ENGINE_PHASES.map((phase, idx) => {
                  const isActive = activePhase === idx;
                  const Icon = pointIcons[idx % 3];
                  const firstPoint = phase.points[0];
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => setActivePhase(idx)}
                      className={`group relative flex w-full cursor-pointer items-start gap-3.5 py-4 text-left transition-opacity ${
                        isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          isActive ? "border-white text-white" : "border-white/30 text-zinc-400"
                        }`}
                      >
                        <Icon strokeWidth={1.6} className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <div className="text-sm font-medium text-white">{firstPoint.title}</div>
                        <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {firstPoint.detail}
                        </div>
                      </div>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 h-px w-28 bg-white/80" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Open Architectural 4-Column Wave & System Hub (ref-scroll-05/06 parity) */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28 flex flex-col justify-between pt-4">
              {/* 4 Vertical Hairline Columns + GSAP Scrubbed Telemetry Bar */}
              <div className="relative min-h-[380px] border-t border-white/[0.06]">
                <div
                  ref={scrubBarRef}
                  aria-hidden="true"
                  style={{ transformOrigin: "0% 50%" }}
                  className="absolute left-0 top-0 h-[1.5px] w-full bg-gradient-to-r from-[#5b5bf6] via-[#818cf8] to-[#10b981]"
                />
                <div className="grid grid-cols-4 divide-x divide-white/[0.06]">
                  {COLUMNS.map((col) => (
                    <div key={col} className="h-[250px] px-3 pt-4 font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                      {col}
                    </div>
                  ))}
                </div>

                {/* Overlapping SVG Glow Wave + Drop Lines into 4 Pills */}
                <div className="pointer-events-none absolute inset-x-0 top-12">
                  <svg viewBox="0 0 600 220" className="w-full overflow-visible" fill="none">
                    <defs>
                      <filter id="waveGlow" x="-10%" y="-40%" width="120%" height="180%">
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    <motion.path
                      key={activePhase}
                      initial={{ pathLength: 0.2, opacity: 0.55 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      d={waveConfig.d}
                      stroke="rgba(250,250,250,0.9)"
                      strokeWidth="1.75"
                      filter="url(#waveGlow)"
                    />

                    {waveConfig.nodes.map((node) => (
                      <g key={`${node.x}-${node.tag}`}>
                        <line
                          x1={node.x}
                          y1={node.y + 4}
                          x2={node.x}
                          y2={210}
                          stroke={node.warn ? "rgba(255,255,255,0.22)" : "rgba(74,222,128,0.55)"}
                          strokeWidth="1"
                        />
                        {node.metric ? (
                          <text
                            x={node.x}
                            y={node.y - 24}
                            textAnchor="middle"
                            fill="#FAFAFA"
                            fontSize="20"
                            fontWeight="500"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {node.metric}
                          </text>
                        ) : null}
                        <text
                          x={node.x}
                          y={node.y - 9}
                          textAnchor="middle"
                          fill={node.warn ? "#F87171" : "#A1A1AA"}
                          fontSize="9"
                          fontFamily="Space Mono, monospace"
                        >
                          {node.tag}
                        </text>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.warn ? 4 : 3.5}
                          fill={node.warn ? "#EF4444" : "#FAFAFA"}
                          stroke="#171719"
                          strokeWidth="1.5"
                        />
                      </g>
                    ))}
                  </svg>
                </div>

                {/* 4 Sculpted Obsidian Pills wired down into Pixvarse System Hub */}
                <div className="relative z-10 mt-1 grid grid-cols-4 gap-3 px-2">
                  {NODE_PILLS.map((pill) => (
                    <div key={pill} className="flex flex-col items-center">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <div className="mt-1 flex w-full max-w-[126px] items-center justify-center rounded-md border border-white/15 bg-gradient-to-b from-[#27272e] to-[#1a1a1f] px-3 py-2 text-xs font-medium text-white shadow-lg">
                        {pill}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Orthogonal Routing Lines + Central Pixvarse Hex Hub */}
                <div className="mx-auto flex max-w-[460px] flex-col items-center">
                  <svg viewBox="0 0 460 44" className="w-full" fill="none" aria-hidden="true">
                    <path
                      d="M 58 0 V 26 H 230 M 172 0 V 26 M 288 0 V 26 M 402 0 V 26 H 230"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-[#25252b] to-[#17171a] shadow-2xl">
                    <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
                      <polygon
                        points="18,4 29.5,10.75 29.5,24.25 18,31 6.5,24.25 6.5,10.75"
                        stroke="#FAFAFA"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <polygon
                        points="18,10 24.5,13.75 24.5,21.25 18,25 11.5,21.25 11.5,13.75"
                        stroke="#818CF8"
                        strokeWidth="1.35"
                        strokeLinejoin="round"
                      />
                      <circle cx="18" cy="17.5" r="2.5" fill="#FAFAFA" />
                    </svg>
                  </div>
                  <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    PIXVARSE ENGINEERING SYSTEM
                  </p>
                </div>
              </div>
            </div>

            {/* Invisible Scroll Triggers so scrolling through section naturally steps phases */}
            <div className="pointer-events-none hidden lg:block space-y-64 pt-12">
              {GROWTH_ENGINE_PHASES.map((phase, idx) => (
                <div
                  key={phase.id}
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  className="h-16"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
