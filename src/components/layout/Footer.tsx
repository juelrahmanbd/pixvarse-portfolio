"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Cpu,
  Globe,
  LayoutTemplate,
  Megaphone,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AI_SUMMARY_PROMPTS, FOOTER_COLUMNS } from "@/data/navigation";
import { GrafitButton } from "@/components/ui/GrafitButton";

const SOLUTION_ICONS = [LayoutTemplate, TrendingUp, Megaphone, Cpu];

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/contact") {
    return null;
  }

  const openCookieSettings = () => {
    window.dispatchEvent(new Event("open-cookie-settings"));
  };

  return (
    <footer className="border-t border-white/10 bg-[#17171a] text-[#fafafa]">
      <div className="grafit-shell py-12 lg:py-16">
        {/* Top Row: Segmented Starburst Emblem + Hiring Pill matching ref-sec-cta-footer.png */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
          <Link href="/" aria-label="Grafit Home" className="inline-flex items-center text-white hover:opacity-80">
            <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, i) => {
                const a = (i * 36 * Math.PI) / 180;
                const x1 = 16 + Math.cos(a) * 6;
                const y1 = 16 + Math.sin(a) * 6;
                const x2 = 16 + Math.cos(a) * 14;
                const y2 = 16 + Math.sin(a) * 14;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeWidth="2.8"
                  />
                );
              })}
            </svg>
          </Link>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-white/35 hover:text-white"
          >
            <span className="status-pulse-dot h-1.5 w-1.5 rounded-full bg-[#7c7cf9]" />
            <span>We are hiring</span>
            <span className="font-medium text-white underline underline-offset-2">Join us</span>
          </Link>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-normal tracking-tight text-white">
              Growth design for category leaders.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              One design and development partner, from your next launch to your next stage of growth.
            </p>
            <div className="mt-6">
              <GrafitButton href="/contact" variant="light">
                Let’s talk growth
              </GrafitButton>
            </div>

            <div className="mt-10">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                CERTIFIED PARTNERS
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <img src="/assets/logos/partner-sanity.svg" alt="Sanity Partner" className="h-8 w-auto" />
                <img src="/assets/logos/partner-claude.svg" alt="Claude Partner" className="h-8 w-auto" />
                <img src="/assets/logos/partner-webflow.svg" alt="Webflow Enterprise" className="h-8 w-auto" />
              </div>
            </div>
          </div>

          {/* Right 5 Columns */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
              {FOOTER_COLUMNS.map((col, colIdx) => (
                <div key={col.title}>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {col.title}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link, linkIdx) => {
                      const SolIcon = colIdx === 0 ? SOLUTION_ICONS[linkIdx % 4] : null;
                      return (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                          >
                            {SolIcon && <SolIcon strokeWidth={1.6} className="h-3.5 w-3.5 shrink-0 text-zinc-500" />}
                            <span>{link.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Explore AI Summary
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AI_SUMMARY_PROMPTS.map((item, idx) => {
                  const Icon = [Search, Cpu, Sparkles, Globe, Bot][idx % 5];
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      title={item.name}
                      className="inline-flex h-9 w-9 items-center justify-center border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <Icon strokeWidth={1.65} className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-zinc-200">
              Privacy Policy
            </Link>
            <Link href="/gdpr" className="hover:text-zinc-200">
              GDPR
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="cursor-pointer hover:text-zinc-200"
            >
              Cookie Settings
            </button>
          </div>
          <p>© 2026 Grafit Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
