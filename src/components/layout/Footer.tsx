"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Cpu,
  Globe,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AI_SUMMARY_PROMPTS, FOOTER_COLUMNS } from "@/data/navigation";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { PixvarseLogo } from "@/components/ui/PixvarseLogo";
import { ContentBoxReveal } from "@/components/motion/ContentBoxReveal";

const SOLUTION_ICONS = [LayoutTemplate, TrendingUp, Cpu, Sparkles];

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/contact") {
    return null;
  }

  const openCookieSettings = () => {
    window.dispatchEvent(new Event("open-cookie-settings"));
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#17171a] text-[#fafafa]">
      <div aria-hidden="true" className="bg-infinite-grid pointer-events-none absolute inset-0 opacity-35" />
      <ContentBoxReveal variant="editorial" className="grafit-shell relative z-10 py-12 lg:py-16">
        {/* Top Row: Pixvarse Emblem + Direct Availability Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
          <Link href="/" aria-label="Pixvarse Home" className="inline-flex items-center text-white hover:opacity-85">
            <PixvarseLogo tone="light" />
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-zinc-300">
              <MapPin strokeWidth={1.5} className="h-3.5 w-3.5 text-[#818cf8]" />
              <span>{PIXVARSE_BRAND.location.display}</span>
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-white/35 hover:text-white"
            >
              <span className="status-pulse-dot h-1.5 w-1.5 rounded-full bg-[#7c7cf9]" />
              <span>Accepting New Projects</span>
              <span className="font-medium text-white underline underline-offset-2">Start a project</span>
            </Link>
          </div>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-normal tracking-tight text-white">
              {PIXVARSE_BRAND.headline}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Flagship WordPress development, custom web applications, software engineering, and technical SEO — founded by Juel Rahman in {PIXVARSE_BRAND.location.display}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PixvarseButton href="/contact" variant="light">
                Let’s build together
              </PixvarseButton>
              <a
                href={PIXVARSE_BRAND.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#818cf8] hover:text-white"
              >
                <MessageCircle strokeWidth={1.65} className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 space-y-1.5 text-xs text-zinc-400">
              <a href={PIXVARSE_BRAND.contact.mailtoPrimary} className="flex items-center gap-2 hover:text-white">
                <Mail strokeWidth={1.5} className="h-3.5 w-3.5 text-[#818cf8]" />
                <span>{PIXVARSE_BRAND.contact.primaryEmail}</span>
              </a>
              <a href={PIXVARSE_BRAND.contact.mailtoSupport} className="flex items-center gap-2 hover:text-white">
                <Mail strokeWidth={1.5} className="h-3.5 w-3.5 text-zinc-500" />
                <span>Support: {PIXVARSE_BRAND.contact.supportEmail}</span>
              </a>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                CORE CAPABILITY STACK
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <img src="/assets/logos/stack-wordpress.svg" alt="WordPress Core & Gutenberg" width={144} height={38} className="h-9 w-auto" />
                <img src="/assets/logos/stack-elementor-divi.svg" alt="Elementor & Divi 5" width={144} height={38} className="h-9 w-auto" />
                <img src="/assets/logos/stack-woocommerce.svg" alt="WooCommerce" width={144} height={38} className="h-9 w-auto" />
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
                      const isExternal = link.href.startsWith("http") || link.href.startsWith("mailto:");
                      return (
                        <li key={link.label}>
                          {isExternal ? (
                            <a
                              href={link.href}
                              target={link.href.startsWith("http") ? "_blank" : undefined}
                              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="inline-flex max-w-full items-center gap-2 break-all text-xs text-zinc-400 transition-colors hover:text-white"
                            >
                              <span>{link.label}</span>
                            </a>
                          ) : (
                            <Link
                              href={link.href}
                              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                            >
                              {SolIcon && <SolIcon strokeWidth={1.6} className="h-3.5 w-3.5 shrink-0 text-zinc-500" />}
                              <span>{link.label}</span>
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Explore Pixvarse Architecture
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AI_SUMMARY_PROMPTS.map((item, idx) => {
                  const Icon = [Search, Cpu, Sparkles, Globe, Bot][idx % 5];
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      title={item.name}
                      aria-label={item.name}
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
          <p>{PIXVARSE_BRAND.legal.copyright}</p>
        </div>
      </ContentBoxReveal>
    </footer>
  );
}
