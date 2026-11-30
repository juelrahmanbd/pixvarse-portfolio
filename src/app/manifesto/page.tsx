"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { MANIFESTO_SECTIONS } from "@/data/company";
import { GrafitButton } from "@/components/ui/GrafitButton";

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
    <div className="relative bg-[#171719] pt-36 pb-28 text-[#fafafa]">
      {/* Top scroll reading progress bar */}
      <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-white/10">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-[#5b5bf6] transition-[width] duration-100"
        />
      </div>

      <div className="grafit-shell max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#818cf8]">MANIFESTO</p>
        <h1 className="mt-5 text-4xl font-normal leading-[1.06] tracking-[-0.035em] text-white sm:text-6xl">
          The next era of websites.
          <br />
          Agent-native + context-aware.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Built from your product context. Operated with AI agents under human taste. Engineered so marketing ships at the speed of your product team.
        </p>

        {/* System Architecture Diagram */}
        <div className="mt-12 border border-white/15 bg-[#111114] p-3">
          <img
            src="/assets/services/ai-native-architecture.svg"
            alt="Agent-native and context-aware website system diagram"
            width={640}
            height={360}
            className="w-full object-cover"
          />
        </div>

        {/* Comparison Grid */}
        <div className="mt-12 grid grid-cols-1 border border-white/10 md:grid-cols-2">
          <div className="border-b border-white/10 bg-[#18181c] p-8 md:border-b-0 md:border-r">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              LEGACY BROCHURE WEBSITES
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-400">
              {[
                "Context scattered across Notion, Slack, and decks",
                "Six-week dev relay for every new campaign page",
                "Zero machine-readable product clarity for AI search",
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
              AGENT-NATIVE WEB SYSTEM
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-100">
              {[
                "Product context wired directly into structured CMS blocks",
                "Weekly experiments & landing pages shipped in hours",
                "Built for both human buyers and AI answer engines",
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
            BUILD THE NEXT SYSTEM
          </p>
          <h2 className="mt-3 text-3xl font-normal tracking-tight">
            Ready to turn your website into an agent-native growth asset?
          </h2>
          <div className="mt-6">
            <GrafitButton href="/contact" variant="light">
              Let’s talk growth
            </GrafitButton>
          </div>
        </div>
      </div>
    </div>
  );
}
