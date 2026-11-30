"use client";

import { useEffect, useRef, useState } from "react";
import { GROWTH_ENGINE_PHASES } from "@/data/homepage";

export function GrowthEngineSticky() {
  const [activePhase, setActivePhase] = useState(0);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);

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
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const current = GROWTH_ENGINE_PHASES[activePhase] ?? GROWTH_ENGINE_PHASES[0];

  const points = current.chartNodes
    .map((node, idx) => {
      const x = 60 + idx * 140;
      const y = 210 - (node.value / 120) * 165;
      return `${x},${Math.round(y)}`;
    })
    .join(" ");

  return (
    <section className="relative bg-[#171719] text-[#fafafa]">
      <div className="grafit-shell py-24 lg:py-36">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Scroll Narrative Column */}
          <div className="space-y-20 lg:col-span-5 lg:space-y-56">
            {GROWTH_ENGINE_PHASES.map((phase, idx) => {
              const isActive = idx === activePhase;
              return (
                <div
                  key={phase.id}
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  onClick={() => setActivePhase(idx)}
                  className={`cursor-pointer border-l-2 pl-6 transition-all duration-300 ${
                    isActive
                      ? "border-[#818cf8] opacity-100"
                      : "border-white/10 opacity-45 hover:opacity-75"
                  }`}
                >
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#818cf8]">
                    0{idx + 1} / GROWTH ENGINE
                  </span>
                  <h2 className="mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.04em] sm:text-5xl">
                    {phase.headline}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-zinc-400">
                    {phase.description}
                  </p>
                  <ul className="mt-8 space-y-4 border-t border-white/10 pt-6">
                    {phase.points.map((pt) => (
                      <li key={pt.title} className="text-sm">
                        <span className="font-medium text-white">{pt.title}</span>
                        <span className="mt-0.5 block text-xs text-zinc-400">{pt.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Telemetry Visualization */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28 border border-white/10 bg-[#1d1d21] p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    PIPELINE VELOCITY DIAGNOSTIC
                  </p>
                  <p className="mt-1 text-base font-medium text-white">{current.headline}</p>
                </div>
                <div className="flex gap-1.5">
                  {GROWTH_ENGINE_PHASES.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePhase(i)}
                      aria-label={`View phase ${i + 1}`}
                      className={`h-8 w-8 cursor-pointer font-mono text-xs transition-colors ${
                        activePhase === i
                          ? "bg-[#5b5bf6] text-white"
                          : "border border-white/15 text-zinc-400 hover:text-white"
                      }`}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive SVG Growth Curve */}
              <div className="mt-8">
                <svg viewBox="0 0 540 245" className="h-auto w-full overflow-visible">
                  <defs>
                    <linearGradient id="engineLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={activePhase === 0 ? "#ef4444" : "#818cf8"} />
                      <stop offset="100%" stopColor={activePhase === 0 ? "#f97316" : "#34d399"} />
                    </linearGradient>
                  </defs>

                  {[50, 100, 150, 200].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="520"
                      y2={y}
                      stroke="rgba(255,255,255,0.07)"
                      strokeDasharray="3 4"
                    />
                  ))}

                  <polyline
                    fill="none"
                    stroke="url(#engineLine)"
                    strokeWidth="3"
                    points={points}
                    className="transition-all duration-500"
                  />

                  {current.chartNodes.map((node, idx) => {
                    const x = 60 + idx * 140;
                    const y = 210 - (node.value / 120) * 165;
                    const fill =
                      node.status === "drop"
                        ? "#ef4444"
                        : node.status === "warn"
                        ? "#f59e0b"
                        : node.status === "peak"
                        ? "#34d399"
                        : "#818cf8";
                    return (
                      <g key={node.label} className="transition-all duration-500">
                        <circle cx={x} cy={y} r="10" fill={fill} fillOpacity="0.2" />
                        <circle cx={x} cy={y} r="4.5" fill={fill} stroke="#171719" strokeWidth="1.5" />
                        <text
                          x={x}
                          y={y - 16}
                          textAnchor="middle"
                          fill="#fafafa"
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {node.value}%
                        </text>
                        <text x={x} y="234" textAnchor="middle" fill="#a1a1aa" fontSize="11">
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
