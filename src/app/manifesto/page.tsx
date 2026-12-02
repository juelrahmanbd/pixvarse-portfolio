"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { MANIFESTO_SECTIONS } from "@/data/company";
import { PIXVARSE_BRAND } from "@/data/brand";
import { Crosshair } from "@/components/ui/Crosshair";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";

export default function ManifestoPage() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#171719] pb-28 text-[#fafafa]">
      {/* Top scroll reading progress bar */}
      <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-white/10">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-[#5b5bf6] transition-[width] duration-100"
        />
      </div>

      {/* Volumetric Dark Hero Matching Reference Aesthetic */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#121216] pt-36 pb-24 lg:pt-44 lg:pb-32">
        <div
          aria-hidden="true"
          className="bg-infinite-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_18%,rgba(91,91,246,0.34),transparent_68%),radial-gradient(circle_at_22%_55%,rgba(244,63,94,0.22),transparent_48%),radial-gradient(circle_at_78%_55%,rgba(244,63,94,0.22),transparent_48%)]"
        />
        <div className="pointer-events-none absolute inset-0 bg-halftone-dark opacity-45" />

        <div className="grafit-shell relative z-10 max-w-5xl">
          <div className="relative border border-white/15 bg-[#121216]/55 px-6 py-16 text-center backdrop-blur-sm sm:px-14 sm:py-24">
            <Crosshair size={12} className="pointer-events-none absolute -left-[6px] -top-[6px] text-white/60" />
            <Crosshair size={12} className="pointer-events-none absolute -right-[6px] -top-[6px] text-white/60" />
            <Crosshair size={12} className="pointer-events-none absolute -bottom-[6px] -left-[6px] text-white/60" />
            <Crosshair size={12} className="pointer-events-none absolute -bottom-[6px] -right-[6px] text-white/60" />

            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a5b4fc]">
              PIXVARSE ENGINEERING MANIFESTO
            </p>
            <EditorialTextReveal as="h1" immediate className="mx-auto mt-5 max-w-3xl text-4xl font-normal leading-[1.06] tracking-[-0.035em] text-white sm:text-6xl">
              Clean websites without bloat.
              <br />
              WordPress &amp; software engineered right.
            </EditorialTextReveal>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Founded by {PIXVARSE_BRAND.founder.name} in {PIXVARSE_BRAND.location.display} to deliver fast, maintainable digital platforms built around real business goals.
            </p>
          </div>
        </div>
      </section>

      <div className="grafit-shell max-w-5xl pt-16">
        {/* System Architecture Diagram */}
        <div className="border border-white/15 bg-[#111114] p-3">
          <img
            src="/assets/services/ai-native-architecture.svg"
            alt="Pixvarse digital platform architecture diagram"
            width={640}
            height={360}
            className="w-full object-cover"
          />
        </div>

        {/* Comparison Grid */}
        <div className="mt-12 grid grid-cols-1 border border-white/10 md:grid-cols-2">
          <div className="border-b border-white/10 bg-[#18181c] p-8 md:border-b-0 md:border-r">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              TYPICAL BLOATED BUILDS
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-400">
              {[
                "Heavy multipurpose themes with 30+ conflicting plugins",
                "Multiple non-technical handoff layers slowing feedback",
                "Neglected security updates, poor mobile speed & broken schema",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <X strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#1e1e26] p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
              PIXVARSE STANDARD
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-100">
              {[
                "Custom WordPress, Elementor/Divi 5 systems, Next.js & Laravel",
                "Direct senior execution led by Founder & CEO Juel Rahman",
                "Hardened security, Core Web Vitals speed & clean JSON-LD SEO",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 space-y-20 border-t border-white/10 pt-14">
          {MANIFESTO_SECTIONS.map((sec) => (
            <section key={sec.id} className="space-y-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
                {sec.label}
              </p>
              <h2 className="text-3xl font-normal tracking-tight text-white sm:text-4xl">
                {sec.heading}
              </h2>
              <div className="space-y-4">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-20 border border-white/15 bg-[#1d1d21] p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
            BUILD WITH PIXVARSE
          </p>
          <h2 className="mt-3 text-3xl font-normal tracking-tight">
            Ready to build a faster, cleaner website or custom platform?
          </h2>
          <div className="mt-6">
            <PixvarseButton href="/contact" variant="light">
              Let&apos;s build together
            </PixvarseButton>
          </div>
        </div>
      </div>
    </div>
  );
}
