"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Gauge,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Pause,
  Play,
  ShoppingBag,
} from "lucide-react";
import { PIXVARSE_BRAND } from "@/data/brand";
import { Crosshair } from "@/components/ui/Crosshair";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EditorialTextReveal } from "@/components/motion/EditorialTextReveal";
import { CinematicImageReveal } from "@/components/motion/CinematicImageReveal";
import { ContentBoxReveal } from "@/components/motion/ContentBoxReveal";

const EXPERTISE_MATRIX = [
  {
    code: "01",
    category: "Web Architecture",
    detail:
      "Custom WordPress, Gutenberg & ACF Pro architecture alongside Elementor Pro, Divi & Divi 5 systemized builds.",
    Icon: Layers,
  },
  {
    code: "02",
    category: "Digital Commerce",
    detail:
      "WooCommerce storefronts and conversion-focused business websites engineered for speed and clarity.",
    Icon: ShoppingBag,
  },
  {
    code: "03",
    category: "Application Engineering",
    detail:
      "React, Next.js, TypeScript & Laravel applications structured for long-term maintainability.",
    Icon: Code2,
  },
  {
    code: "04",
    category: "Performance & Growth",
    detail:
      "Technical SEO, Core Web Vitals optimization and production security hardening.",
    Icon: Gauge,
  },
  {
    code: "05",
    category: "Agency Partnerships",
    detail:
      "White-label technical partnerships and senior execution for digital agencies worldwide.",
    Icon: Handshake,
  },
] as const;

/**
 * Signature Founder-Led Agency Profile Section
 *
 * Replace portrait easily by uploading Juel Rahman's photo to
 * /public/assets/images/ and updating PIXVARSE_BRAND.founder.portraitSrc
 * in src/data/brand.ts.
 */
export function FounderSection() {
  const { founder, contact, location } = PIXVARSE_BRAND;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsVisible(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const isAnimationPaused = userPaused || !isVisible || !isTabVisible;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="founder-section-heading"
      className="border-t border-[#E2E2E7] bg-[#F7F7F8] py-20 text-[#171719] sm:py-24 lg:py-28"
    >
      <div className="grafit-shell">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-5 border-b border-[#E2E2E7] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#62626B]">
              THE LEADERSHIP BEHIND PIXVARSE
            </p>
            <EditorialTextReveal
              as="h2"
              className="mt-3 text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.035em] text-[#171719]"
            >
              <span id="founder-section-heading">Founder-led. Engineering-first.</span>
            </EditorialTextReveal>
          </div>

          <div className="inline-flex items-center gap-2.5 border border-[#E2E2E7] bg-white px-3.5 py-2 font-mono text-[11px] text-[#62626B]">
            <MapPin strokeWidth={1.65} className="h-3.5 w-3.5 shrink-0 text-[#5b5bf6]" aria-hidden="true" />
            <span>
              {location.display} · {location.coverage}
            </span>
          </div>
        </div>

        {/* Asymmetric Two-Column Executive Composition (41% Portrait / 59% Leadership Content) */}
        <div className="relative mt-10 grid grid-cols-1 border border-[#E2E2E7] bg-white lg:grid-cols-12">
          <Crosshair size={10} className="pointer-events-none absolute -left-[5px] -top-[5px] z-20 text-zinc-400" />
          <Crosshair size={10} className="pointer-events-none absolute -right-[5px] -top-[5px] z-20 text-zinc-400" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-20 text-zinc-400" />
          <Crosshair size={10} className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-20 text-zinc-400" />

          {/* Left Column (5/12 = ~41.7%): Dark Architectural Portrait Panel */}
          <div className="relative overflow-hidden border-b border-[#E2E2E7] bg-[#171719] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
            {/* Original Architectural SVG Artwork (separate from photograph) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 480 640"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <radialGradient id="founder-violet-aura" cx="50%" cy="22%" r="60%">
                  <stop offset="0%" stopColor="#5b5bf6" stopOpacity="0.16" />
                  <stop offset="65%" stopColor="#5b5bf6" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#171719" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="480" height="640" fill="url(#founder-violet-aura)" />
              {/* Technical Grid Lines */}
              <line x1="32" y1="0" x2="32" y2="640" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
              <line x1="448" y1="0" x2="448" y2="640" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
              <line x1="0" y1="32" x2="480" y2="32" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
              <line x1="0" y1="538" x2="480" y2="538" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
              {/* Subtle Orbital Arc */}
              <circle cx="448" cy="32" r="110" stroke="#818cf8" strokeOpacity="0.12" strokeWidth="1" />
              <circle cx="32" cy="538" r="76" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
              {/* Architectural Frame Path + 16s Travelling Violet Light */}
              <rect
                x="24"
                y="24"
                width="432"
                height="592"
                stroke="#ffffff"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              <rect
                x="24"
                y="24"
                width="432"
                height="592"
                stroke="#818cf8"
                strokeOpacity="0.65"
                strokeWidth="1.25"
                className="founder-frame-beam"
                data-paused={isAnimationPaused ? "true" : "false"}
              />
              {/* Fine Accent Points */}
              <circle cx="32" cy="32" r="2.2" fill="#818cf8" fillOpacity="0.7" />
              <circle cx="448" cy="32" r="2.2" fill="#818cf8" fillOpacity="0.45" />
            </svg>

            <div className="relative z-10 flex h-full flex-col justify-between gap-6">
              <div>
                {/* Editorial Portrait Index */}
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#92929D]">
                    EXECUTIVE PROFILE · 01
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a5b4fc]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#818cf8]" aria-hidden="true" />
                    DHAKA · GLOBAL
                  </span>
                </div>

                {/* Preserved Approved Founder Portrait */}
                <div className="relative border border-white/15 bg-[#111114] p-1.5">
                  {/* Technical Corner Markers */}
                  <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-[#818cf8]" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-[#818cf8]" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-[#818cf8]" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-[#818cf8]" />

                  <CinematicImageReveal direction="up" className="relative aspect-[4/5] w-full overflow-hidden bg-[#121215]">
                    <img
                      src={founder.portraitSrc}
                      alt={founder.portraitAlt}
                      width={480}
                      height={600}
                      className="h-full w-full object-cover object-top"
                    />
                  </CinematicImageReveal>
                </div>
              </div>

              {/* Executive Identity Caption & Accessible Motion Toggle */}
              <div className="border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="text-lg font-medium tracking-[-0.02em] text-[#F5F5F7]">
                      {founder.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a5b4fc]">
                      Founder &amp; CEO — PIXVARSE
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-[#92929D]">
                      {location.display}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setUserPaused((prev) => !prev)}
                    aria-pressed={userPaused}
                    className="inline-flex min-h-[32px] items-center gap-1.5 border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#B1B1BA] transition-colors hover:border-white/25 hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
                  >
                    {userPaused ? (
                      <>
                        <Play className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Resume frame</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Pause frame</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7/12 = ~58.3%): Leadership Statement, Expertise Matrix & Actions */}
          <ContentBoxReveal
            variant="editorial"
            className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 lg:p-11"
          >
            <div className="space-y-8">
              {/* Leadership Statement */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5b5bf6]">
                  01 · EXECUTIVE STATEMENT
                </p>
                <h3 className="mt-2.5 text-[clamp(1.45rem,2.35vw,2.05rem)] font-medium leading-[1.18] tracking-[-0.025em] text-[#171719]">
                  Direct leadership. Exceptional execution.
                </h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#171719]/85 sm:text-base">
                  Pixvarse was founded on a straightforward principle: businesses and agency partners
                  deserve direct access to technical leadership, thoughtful engineering and carefully
                  executed digital solutions.
                </p>
                <p className="mt-3 text-sm leading-[1.7] text-[#62626B]">
                  {founder.shortBio}
                </p>
              </div>

              {/* Technical Leadership Matrix */}
              <div className="border-t border-[#E2E2E7] pt-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#62626B]">
                    02 · TECHNICAL LEADERSHIP MATRIX
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5b5bf6]">
                    5 CORE DISCIPLINES
                  </span>
                </div>

                <div className="mt-4 divide-y divide-[#E2E2E7] border-y border-[#E2E2E7]">
                  {EXPERTISE_MATRIX.map(({ code, category, detail, Icon }) => (
                    <div
                      key={code}
                      className="group grid grid-cols-1 gap-2 py-3.5 transition-colors hover:bg-[#F7F7F8]/70 sm:grid-cols-12 sm:items-start sm:gap-4 sm:px-2"
                    >
                      <div className="flex items-center gap-2.5 sm:col-span-5">
                        <span className="font-mono text-[11px] text-[#5b5bf6]">{code}</span>
                        <Icon
                          strokeWidth={1.65}
                          className="h-3.5 w-3.5 shrink-0 text-[#62626B] transition-colors group-hover:text-[#5b5bf6]"
                          aria-hidden="true"
                        />
                        <span className="text-[13.5px] font-medium tracking-[-0.01em] text-[#171719]">
                          {category}
                        </span>
                      </div>
                      <p className="text-[13px] leading-[1.55] text-[#62626B] sm:col-span-7">
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA Architecture */}
            <div className="mt-8 flex flex-col gap-4 border-t border-[#E2E2E7] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <PixvarseButton href="/about" variant="dark">
                  Full Founder Profile
                </PixvarseButton>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#E2E2E7] bg-white px-4 py-2.5 text-xs font-medium text-[#171719] transition-colors hover:border-[#171719] hover:bg-[#F7F7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b5bf6]"
                >
                  <span>Work with Juel</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#5b5bf6]" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 text-xs text-[#62626B]">
                <a
                  href={contact.mailtoPrimary}
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#171719] transition-colors hover:text-[#5b5bf6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b5bf6]"
                >
                  <Mail strokeWidth={1.6} className="h-3.5 w-3.5 text-[#5b5bf6]" aria-hidden="true" />
                  <span>{contact.primaryEmail}</span>
                </a>
                <WhatsAppButton variant="light" size="sm" />
              </div>
            </div>
          </ContentBoxReveal>
        </div>
      </div>
    </section>
  );
}
