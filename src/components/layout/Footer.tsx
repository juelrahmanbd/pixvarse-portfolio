"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  Mail,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { PIXVARSE_BRAND } from "@/data/brand";
import { PixvarseButton } from "@/components/ui/PixvarseButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PixvarseLogo } from "@/components/ui/PixvarseLogo";

const ENGINEERING_CAPABILITY_STACK = [
  { name: "WordPress", role: "Core & ACF", src: "/assets/logos/tech/wordpress.svg", href: "/services/wordpress-development" },
  { name: "Elementor", role: "Pro Systems", src: "/assets/logos/tech/elementor.svg", href: "/services/elementor-divi-development" },
  { name: "Divi 5", role: "Visual Architecture", src: "/assets/logos/tech/divi5.svg", href: "/services/elementor-divi-development" },
  { name: "WooCommerce", role: "Commerce", src: "/assets/logos/tech/woocommerce.svg", href: "/services/woocommerce-development" },
  { name: "Next.js", role: "Web Apps", src: "/assets/logos/tech/nextjs.svg", href: "/services/website-development" },
  { name: "Laravel", role: "Custom APIs", src: "/assets/logos/tech/laravel.svg", href: "/services/website-development" },
] as const;

const TECHNICAL_RESOURCES = [
  { label: "WordPress Flagship", href: "/services/wordpress-development", Icon: Layers },
  { label: "Architecture Showcases", href: "/case-studies", Icon: Sparkles },
  { label: "Stack Directory", href: "/saas-showcase", Icon: Cpu },
  { label: "Engineering Vision", href: "/manifesto", Icon: Compass },
] as const;

export function Footer() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (pathname === "/contact") {
    return null;
  }

  const openCookieSettings = () => {
    window.dispatchEvent(new Event("open-cookie-settings"));
  };

  const isAnimationPaused = userPaused || !inView || !tabVisible;

  return (
    <footer
      ref={footerRef}
      aria-label="Pixvarse Site Footer"
      className="relative overflow-x-hidden border-t border-white/[0.09] bg-[#101012] text-[#F5F5F7]"
    >
      {/* REGION A — SIGNATURE AGENCY CONVERSION SECTION */}
      <div className="relative overflow-hidden border-b border-white/[0.09] bg-[#101012]">
        {/* Architectural SVG Wireframe Background + Seamless 15s Signal Path */}
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="footerAmbient" cx="72%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#5b5bf6" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#101012" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0" />
              <stop offset="50%" stopColor="#c4b5fd" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1440" height="420" fill="url(#footerAmbient)" />

          {/* Fine architectural coordinate lines */}
          <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
            <line x1="0" y1="105" x2="1440" y2="105" />
            <line x1="0" y1="210" x2="1440" y2="210" />
            <line x1="0" y1="315" x2="1440" y2="315" />
            <line x1="360" y1="0" x2="360" y2="420" />
            <line x1="720" y1="0" x2="720" y2="420" />
            <line x1="1080" y1="0" x2="1080" y2="420" />
          </g>

          {/* Static technical curve */}
          <path
            d="M -40 340 C 260 320, 420 140, 720 175 C 980 205, 1140 85, 1480 60"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          {/* Travelling architectural light beam */}
          <path
            d="M -40 340 C 260 320, 420 140, 720 175 C 980 205, 1140 85, 1480 60"
            stroke="url(#signalGrad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            data-paused={isAnimationPaused ? "true" : "false"}
            className="footer-signal-beam"
          />

          {/* Precision intersection nodes */}
          <circle cx="360" cy="210" r="2.5" fill="rgba(196,181,253,0.45)" />
          <circle cx="720" cy="175" r="3" fill="rgba(196,181,253,0.55)" />
          <circle cx="1080" cy="105" r="2.5" fill="rgba(196,181,253,0.45)" />
        </svg>

        <div className="grafit-shell relative z-10 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Statement */}
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5B4FC]">
                YOUR NEXT DIGITAL PARTNER
              </p>
              <h2
                className="mt-4 max-w-3xl font-normal tracking-[-0.04em] text-[#F5F5F7]"
                style={{ fontSize: "clamp(2.25rem, 4.4vw, 4.25rem)", lineHeight: 1.04 }}
              >
                Great ideas deserve exceptional engineering.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B1B1BA] sm:text-lg">
                Strategy, design and technology. Built for businesses ready to move forward.
              </p>
            </div>

            {/* Right Asymmetrical Conversion Column */}
            <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
              <div className="inline-flex items-center gap-2.5 border border-white/[0.11] bg-[#18181C]/90 px-3.5 py-2 text-xs text-[#D4D4DC]">
                <span className="h-2 w-2 rounded-full bg-[#818cf8]" aria-hidden="true" />
                <span>Accepting New Projects</span>
                <span className="font-mono text-[11px] text-[#92929D]">· {PIXVARSE_BRAND.location.display}</span>
              </div>

              <div className="flex w-full flex-wrap items-center gap-3.5 lg:justify-end">
                <PixvarseButton href="/contact" variant="light">
                  Start a project
                </PixvarseButton>
                <WhatsAppButton />
              </div>

              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#92929D] transition-colors hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
              >
                {userPaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Resume ambient motion</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause ambient motion</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* REGION B — BRAND COLUMN & EDITORIAL NAVIGATION ARCHITECTURE */}
      <div className="grafit-shell py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-3">
            <div>
              <Link
                href="/"
                aria-label="Pixvarse Home"
                className="inline-flex items-center text-[#F5F5F7] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#818cf8]"
              >
                <PixvarseLogo tone="light" />
              </Link>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#B1B1BA]">
                Flagship WordPress engineering, custom web applications, software systems, and technical SEO — founded by {PIXVARSE_BRAND.founder.name}.
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-[#B1B1BA]">
                <div className="flex items-center gap-2">
                  <MapPin strokeWidth={1.6} className="h-4 w-4 shrink-0 text-[#818cf8]" aria-hidden="true" />
                  <span>{PIXVARSE_BRAND.location.display}</span>
                </div>
                <a
                  href={PIXVARSE_BRAND.contact.mailtoPrimary}
                  className="flex items-center gap-2 transition-colors hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
                >
                  <Mail strokeWidth={1.6} className="h-4 w-4 shrink-0 text-[#818cf8]" aria-hidden="true" />
                  <span>{PIXVARSE_BRAND.contact.primaryEmail}</span>
                </a>
              </div>
            </div>

            {/* Verified Official Social Presence */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#92929D]">
                ENGINEERING PROFILE
              </p>
              <div className="mt-3 flex items-center gap-3">
                <a
                  href={PIXVARSE_BRAND.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pixvarse Founder on GitHub"
                  className="inline-flex items-center gap-2 border border-white/[0.09] bg-[#18181C] px-3 py-2 text-xs text-[#D4D4DC] transition-colors duration-200 hover:border-white/25 hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Balanced 5-Column Navigation Architecture */}
          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5"
          >
            {FOOTER_COLUMNS.map((col, colIdx) => (
              <div key={col.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#92929D]">
                  <span className="text-[#818cf8]/80">0{colIdx + 1}</span> · {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => {
                    const isExternal = link.href.startsWith("http") || link.href.startsWith("mailto:");
                    const linkClasses =
                      "group relative inline-flex max-w-full items-center gap-1.5 text-[14px] leading-[1.55] text-[#D4D4DC] transition-colors duration-200 hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]";
                    const inner = (
                      <>
                        <span className="relative break-words transition-transform duration-200 group-hover:translate-x-0.5">
                          {link.label}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#818cf8] transition-transform duration-200 group-hover:scale-x-100"
                          />
                        </span>
                        <ArrowUpRight
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#818cf8] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </>
                    );

                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className={linkClasses}
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link href={link.href} className={linkClasses}>
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* REGION C — ENGINEERING CAPABILITY STACK & TECHNICAL RESOURCES */}
        <div className="mt-14 border-y border-white/[0.09] bg-[#18181C]/70">
          <div className="grid grid-cols-1 divide-y divide-white/[0.09] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Core Stack Horizontal Strip */}
            <div className="p-6 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#92929D]">
                CORE ENGINEERING STACK
              </p>
              <div className="mt-4 grid grid-cols-1 gap-px bg-white/[0.09] min-[400px]:grid-cols-2 sm:grid-cols-3">
                {ENGINEERING_CAPABILITY_STACK.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group flex flex-col justify-center gap-1.5 bg-[#141418] px-4 py-3.5 transition-colors duration-200 hover:bg-[#202024] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#818cf8]"
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      width={132}
                      height={28}
                      className="h-[22px] w-auto self-start object-contain object-left opacity-90 transition-opacity group-hover:opacity-100"
                    />
                    <span className="font-mono text-[10px] tracking-[0.04em] text-[#92929D] transition-colors group-hover:text-[#B1B1BA]">
                      {item.role}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Labeled Technical Resources */}
            <div className="p-6 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#92929D]">
                TECHNICAL ARCHITECTURE &amp; RESOURCES
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TECHNICAL_RESOURCES.map(({ label, href, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex items-center justify-between border border-white/[0.09] bg-[#141418] px-3.5 py-3 text-xs font-medium text-[#D4D4DC] transition-colors duration-200 hover:border-white/25 hover:bg-[#202024] hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon strokeWidth={1.65} className="h-3.5 w-3.5 text-[#818cf8]" aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                    <ArrowUpRight
                      strokeWidth={1.65}
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[#92929D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* REGION D — MINIMAL LEGAL & COPYRIGHT BAR */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#92929D] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/gdpr"
              className="transition-colors hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
            >
              GDPR
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="cursor-pointer transition-colors hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#818cf8]"
            >
              Cookie Settings
            </button>
          </div>
          <p className="text-[#B1B1BA]">{PIXVARSE_BRAND.legal.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
