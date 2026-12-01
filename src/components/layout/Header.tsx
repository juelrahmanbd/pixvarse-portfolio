"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Coins,
  Compass,
  Cpu,
  FileText,
  Film,
  Gem,
  Handshake,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  Megaphone,
  Newspaper,
  Search,
  Shuffle,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import {
  ANNOUNCEMENT_BAR,
  COMPANY_MEGA_MENU,
  OUR_WORK_MEGA_MENU,
  RESOURCES_MEGA_MENU,
  SERVICES_MEGA_MENU,
  type NavServiceItem,
} from "@/data/navigation";
import { Crosshair } from "@/components/ui/Crosshair";
import { EASE_GRAFIT } from "@/lib/motion";

type MenuKey = "Services" | "Our Work" | "Company" | "Resources" | null;

const ICON_MAP: Record<NavServiceItem["iconKey"], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  layout: LayoutTemplate,
  gem: Gem,
  megaphone: Megaphone,
  film: Film,
  code: Code2,
  layers: Layers,
  shuffle: Shuffle,
  wrench: Wrench,
  trending: TrendingUp,
  search: Search,
  cpu: Cpu,
};

function ServiceIcon({ iconKey }: { iconKey: NavServiceItem["iconKey"] }) {
  const Icon = ICON_MAP[iconKey] ?? LayoutTemplate;
  return (
    <Icon
      strokeWidth={1.65}
      className="h-4 w-4 shrink-0 text-zinc-500 transition-colors duration-150 group-hover/item:text-[#5b5bf6]"
    />
  );
}

export function GrafitLogo({ className = "h-[19px] w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GRAFIT"
    >
      {/* G: chamfered octagonal C-form + inner elbow */}
      <path
        d="M17.2 6.8V4.2L13.8 0.8H5.6L1.2 5.2V15.4L4.4 18.6H12.2L16.8 14V11.2L14 8.8H9.2V11.4H14.1V13.3L11.2 16.2H4.1V6.1L6.8 3.4H14.1V6.8H17.2Z"
        fill="currentColor"
      />
      {/* R */}
      <path
        d="M21.2 0.8H30.2C34.1 0.8 36.6 2.6 36.6 6.1C36.6 8.7 35.1 10.3 32.7 11L37.2 18.9H34.4L30 11.4H24V18.9H21.2V0.8ZM24 3.4V9H29.9C32.3 9 33.9 8.2 33.9 6.1C33.9 4 32.3 3.4 29.9 3.4H24Z"
        fill="currentColor"
      />
      {/* A: chamfered arch A */}
      <path
        d="M46.6 0.8H52.8L56.6 4.4V8.5H53.9V3.6H47.6L42.2 8.2L40.3 6.4L46.6 0.8ZM40.4 12.6L44.1 8.9H52.9L56.6 12.6V18.9H53.9V11.5H43.1V18.9H40.4V12.6Z"
        fill="currentColor"
      />
      {/* F */}
      <path
        d="M61.2 0.8H74.6V3.4H64V8.8H72.4V11.3H64V18.9H61.2V0.8Z"
        fill="currentColor"
      />
      {/* I */}
      <path d="M77.6 0.8H80.4V18.9H77.6V0.8Z" fill="currentColor" />
      {/* T: chamfered right corner + top-right accent */}
      <path
        d="M83.2 0.8H88.9L92.5 4.4V18.9H89.8V3.6H83.2V0.8ZM92.5 0.8H99.2V3.4H92.5V0.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

const LIGHT_HEADER_PREFIXES = [
  "/case-studies",
  "/blog",
  "/clients",
  "/partners",
  "/fundraising",
  "/projects/",
];

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey>("Services");
  const [scrolled, setScrolled] = useState(false);
  const [activeTeamSpot, setActiveTeamSpot] = useState<number>(0);

  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isContactPage = pathname === "/contact";
  const isHomePage = pathname === "/";

  const isLightHeader =
    openMenu !== null ||
    scrolled ||
    LIGHT_HEADER_PREFIXES.some((prefix) =>
      prefix.endsWith("/")
        ? pathname.startsWith(prefix) && pathname !== prefix.slice(0, -1)
        : pathname === prefix || pathname.startsWith(prefix + "/")
    );

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const openOnHover = (key: Exclude<MenuKey, null>) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const closeAll = () => {
    clearCloseTimer();
    setOpenMenu(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      clearCloseTimer();
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (isContactPage) {
    return null;
  }

  return (
    <div ref={navRef} className="relative z-40">
      {/* Announcement Bar on inner pages */}
      {!isHomePage && (
        <div className="w-full bg-[#5b5bf6] px-4 py-2 text-center text-xs text-white">
          <span className="italic opacity-90">{ANNOUNCEMENT_BAR.text}</span>
          <span className="mx-2 opacity-75">→</span>
          <Link href={ANNOUNCEMENT_BAR.href} onClick={closeAll} className="font-medium underline underline-offset-4 hover:opacity-85">
            {ANNOUNCEMENT_BAR.ctaLabel}
          </Link>
        </div>
      )}

      {/* Main Navigation Header + Unified Hover Boundary */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-200 ${
          !isHomePage && !scrolled ? "top-8" : "top-0"
        }`}
      >
        <div
          className={`grafit-shell transition-all duration-200 ${
            scrolled || !isHomePage ? "pt-3" : "pt-5"
          }`}
        >
          {/* Unified Hover Container wrapping bar + mega menu panel */}
          <div onMouseLeave={scheduleClose} className="relative">
            <div
              className={`relative flex h-16 items-center justify-between px-4 sm:px-6 transition-colors duration-200 ${
                isLightHeader
                  ? "border border-black/10 bg-white/95 text-[#171719] shadow-sm backdrop-blur-md"
                  : "border border-transparent bg-transparent text-[#fafafa]"
              }`}
            >
              {/* Brand Logo */}
              <Link
                href="/"
                onClick={closeAll}
                className="relative z-20 flex items-center py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5b5bf6]"
                aria-label="Grafit Homepage"
              >
                <GrafitLogo className="h-[18px] w-auto" />
              </Link>

              {/* Desktop Nav Triggers (Hover + Click + Keyboard) */}
              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
                {(["Services", "Our Work", "Company", "Resources"] as const).map((label) => {
                  const isActive = openMenu === label;
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-expanded={isActive}
                      onMouseEnter={() => openOnHover(label)}
                      onFocus={() => openOnHover(label)}
                      onClick={() => {
                        clearCloseTimer();
                        setOpenMenu((prev) => (prev === label ? null : label));
                      }}
                      className={`group flex h-16 cursor-pointer items-center gap-2 px-4 text-sm font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b5bf6] ${
                        isActive ? "opacity-100 text-[#5b5bf6]" : "hover:opacity-75"
                      }`}
                    >
                      <span>{label}</span>
                      <Crosshair
                        active={isActive}
                        size={9}
                        className={
                          isActive
                            ? "text-[#5b5bf6]"
                            : isLightHeader
                            ? "text-zinc-500"
                            : "text-zinc-400"
                        }
                      />
                    </button>
                  );
                })}
              </nav>

              {/* Right Status + CTA */}
              <div className="hidden lg:flex items-center gap-5">
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider opacity-85 transition-opacity hover:opacity-100"
                >
                  <span className="status-pulse-dot inline-block h-2 w-2 rounded-full bg-[#7c7cf9]" />
                  <span>AVAILABLE FOR Q4</span>
                </Link>
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className={`inline-flex h-10 items-center justify-center px-5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b5bf6] ${
                    isLightHeader
                      ? "bg-[#171719] text-[#fafafa] hover:bg-[#27272a]"
                      : "bg-[#fafafa] text-[#171719] hover:bg-white"
                  }`}
                >
                  Let’s talk growth
                </Link>
              </div>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className={`flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors lg:hidden ${
                  isLightHeader || mobileOpen
                    ? "border-black/15 bg-[#171719] text-white"
                    : "border-white/20 bg-white text-[#171719]"
                }`}
              >
                <Crosshair active={mobileOpen} size={14} />
              </button>
            </div>

            {/* Desktop Mega Menu Panels with unbroken hover boundary */}
            <AnimatePresence>
              {openMenu && (
                <motion.div
                  key="mega-menu-shell"
                  role="region"
                  aria-label={`${openMenu} menu`}
                  onMouseEnter={clearCloseTimer}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_GRAFIT }}
                  className="hidden lg:block border-x border-b border-black/10 bg-white text-[#171719] shadow-2xl"
                >
                  {openMenu === "Services" && (
                    <div className="grid grid-cols-3 divide-x divide-black/10">
                      {SERVICES_MEGA_MENU.map((col, colIdx) => (
                        <motion.div
                          key={col.heading}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: colIdx * 0.035, ease: EASE_GRAFIT }}
                          className="relative flex flex-col"
                        >
                          <div className="relative border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                            {col.heading}
                            {colIdx < 2 && (
                              <Crosshair
                                size={10}
                                className="absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400"
                              />
                            )}
                          </div>
                          <ul className="divide-y divide-black/5 p-3">
                            {col.items.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={closeAll}
                                  className="group/item flex items-start gap-3 px-3 py-3 transition-colors duration-150 hover:bg-neutral-50"
                                >
                                  <div className="mt-0.5">
                                    <ServiceIcon iconKey={item.iconKey} />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-sm font-medium text-[#171719] transition-colors group-hover/item:text-[#5b5bf6]">
                                      {item.label}
                                    </div>
                                    <div className="mt-0.5 line-clamp-1 text-xs text-zinc-500">
                                      {item.description}
                                    </div>
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {openMenu === "Our Work" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.18 }}
                      className="grid grid-cols-12 divide-x divide-black/10"
                    >
                      <div className="relative col-span-4">
                        <div className="relative border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          OUR WORK
                          <Crosshair size={10} className="absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400" />
                        </div>
                        <ul className="space-y-1 p-4">
                          {OUR_WORK_MEGA_MENU.links.map((item) => {
                            const Icon =
                              item.iconKey === "sparkles"
                                ? Sparkles
                                : item.iconKey === "compass"
                                ? Compass
                                : Users;
                            return (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={closeAll}
                                  className="group/item flex items-center gap-3 px-3 py-3 text-sm font-medium text-[#171719] transition-colors hover:bg-neutral-50 hover:text-[#5b5bf6]"
                                >
                                  <Icon strokeWidth={1.65} className="h-4 w-4 text-zinc-500 group-hover/item:text-[#5b5bf6]" />
                                  <span>{item.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                      <div className="col-span-8">
                        <div className="border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          FEATURED CASE STUDY
                        </div>
                        <div className="p-4">
                          <Link
                            href={OUR_WORK_MEGA_MENU.featuredCaseStudy.href}
                            onClick={closeAll}
                            className="group grid grid-cols-12 overflow-hidden border border-black/10 bg-[#171719] text-white transition-transform duration-200 hover:-translate-y-0.5"
                          >
                            <div className="col-span-7 flex flex-col justify-between p-6">
                              <div className="flex items-center gap-3">
                                <img
                                  src="/assets/logos/clients/viktor.svg"
                                  alt="Viktor"
                                  className="h-5 w-auto brightness-0 invert"
                                />
                                <div className="flex gap-1.5">
                                  {OUR_WORK_MEGA_MENU.featuredCaseStudy.tags.map((t) => (
                                    <span
                                      key={t}
                                      className="border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <p className="mt-8 text-sm leading-relaxed text-zinc-200">
                                {OUR_WORK_MEGA_MENU.featuredCaseStudy.summary}
                              </p>
                            </div>
                            <div className="col-span-5 divide-y divide-white/15 border-l border-white/15 bg-gradient-to-br from-[#2b2a4a] via-[#4f46e5]/60 to-[#7c3aed]/70">
                              {OUR_WORK_MEGA_MENU.featuredCaseStudy.metrics.map((m) => (
                                <div key={m.value} className="p-5">
                                  <div className="text-2xl font-medium tracking-tight">{m.value}</div>
                                  <div className="mt-1 text-xs text-zinc-200">{m.label}</div>
                                </div>
                              ))}
                            </div>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {openMenu === "Company" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.18 }}
                      className="grid grid-cols-12 divide-x divide-black/10"
                    >
                      <div className="relative col-span-3">
                        <div className="relative border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          GRAFIT
                          <Crosshair size={10} className="absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400" />
                        </div>
                        <ul className="space-y-1 p-4">
                          {COMPANY_MEGA_MENU.companyLinks.map((item) => {
                            const Icon = item.iconKey === "compass" ? Compass : FileText;
                            return (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={closeAll}
                                  className="group/item flex items-center gap-3 px-3 py-3 text-sm font-medium hover:bg-neutral-50 hover:text-[#5b5bf6]"
                                >
                                  <Icon strokeWidth={1.65} className="h-4 w-4 text-zinc-500 group-hover/item:text-[#5b5bf6]" />
                                  <span>{item.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                      <div className="relative col-span-4">
                        <div className="relative border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          JOIN OUR TEAM
                          <Crosshair size={10} className="absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400" />
                        </div>
                        <ul className="space-y-1 p-4">
                          {COMPANY_MEGA_MENU.jobLinks.map((job) => (
                            <li key={job.href}>
                              <Link
                                href={job.href}
                                onClick={closeAll}
                                className="group/item flex items-center justify-between px-3 py-2.5 text-sm font-medium hover:bg-neutral-50 hover:text-[#5b5bf6]"
                              >
                                <span>{job.label}</span>
                                <ArrowRight strokeWidth={1.65} className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-[#5b5bf6]" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="col-span-5">
                        <div className="border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          MEET OUR TEAM
                        </div>
                        <div className="p-4">
                          <div className="relative h-56 w-full overflow-hidden border border-black/10 bg-[#171719]">
                            <img
                              src="/assets/illustrations/team-studio-map.svg"
                              alt="Grafit multidisciplinary team architecture"
                              className="h-full w-full object-cover"
                            />
                            {COMPANY_MEGA_MENU.teamHotspots.map((spot, idx) => (
                              <button
                                key={spot.name}
                                type="button"
                                onMouseEnter={() => setActiveTeamSpot(idx)}
                                onClick={() => setActiveTeamSpot(idx)}
                                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                                className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer border px-2.5 py-1 text-left transition-all ${
                                  activeTeamSpot === idx
                                    ? "border-[#818cf8] bg-[#171719] text-white shadow-lg"
                                    : "border-white/20 bg-[#171719]/85 text-zinc-300 hover:border-white/50"
                                }`}
                              >
                                <div className="text-[11px] font-medium leading-tight">{spot.name}</div>
                                <div className="text-[10px] text-zinc-400">{spot.role}</div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {openMenu === "Resources" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.18 }}
                      className="grid grid-cols-12 divide-x divide-black/10"
                    >
                      <div className="relative col-span-3">
                        <div className="relative border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          RESOURCES
                          <Crosshair size={10} className="absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400" />
                        </div>
                        <ul className="space-y-1 p-4">
                          {RESOURCES_MEGA_MENU.links.map((item) => {
                            const Icon =
                              item.iconKey === "newspaper"
                                ? Newspaper
                                : item.iconKey === "handshake"
                                ? Handshake
                                : item.iconKey === "gallery"
                                ? ImageIcon
                                : Coins;
                            return (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={closeAll}
                                  className="group/item flex items-center gap-3 px-3 py-3 text-sm font-medium hover:bg-neutral-50 hover:text-[#5b5bf6]"
                                >
                                  <Icon strokeWidth={1.65} className="h-4 w-4 text-zinc-500 group-hover/item:text-[#5b5bf6]" />
                                  <span>{item.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                      <div className="relative col-span-5">
                        <div className="relative border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          FEATURED STORY
                          <Crosshair size={10} className="absolute -bottom-[5px] -right-[5px] z-10 text-zinc-400" />
                        </div>
                        <div className="p-4">
                          <Link
                            href={RESOURCES_MEGA_MENU.featuredStory.href}
                            onClick={closeAll}
                            className="flex h-64 flex-col justify-between border border-black/10 bg-gradient-to-br from-[#f3f4ff] via-[#e2e5ff] to-[#c7ceff] p-6 transition-transform duration-200 hover:-translate-y-0.5"
                          >
                            <div>
                              <span className="inline-block border border-black/15 bg-white/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                                {RESOURCES_MEGA_MENU.featuredStory.tag}
                              </span>
                              <h3 className="mt-3 text-lg font-medium leading-snug text-[#171719]">
                                {RESOURCES_MEGA_MENU.featuredStory.title}
                              </h3>
                            </div>
                            <div>
                              <p className="text-xs leading-relaxed text-zinc-700">
                                {RESOURCES_MEGA_MENU.featuredStory.excerpt}
                              </p>
                              <div className="mt-4 flex items-center justify-between text-xs text-zinc-600">
                                <span>{RESOURCES_MEGA_MENU.featuredStory.author}</span>
                                <span>{RESOURCES_MEGA_MENU.featuredStory.date}</span>
                              </div>
                            </div>
                          </Link>
                        </div>
                      </div>
                      <div className="col-span-4">
                        <div className="border-b border-black/10 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          LATEST FUNDRAISING
                        </div>
                        <div className="divide-y divide-black/10">
                          {RESOURCES_MEGA_MENU.latestFundraising.map((item) => (
                            <Link
                              key={item.company}
                              href={item.href}
                              onClick={closeAll}
                              className="group/item flex items-center justify-between px-5 py-4 transition-colors hover:bg-neutral-50"
                            >
                              <div>
                                <div className="text-xs font-semibold text-zinc-700">{item.company}</div>
                                <div className="mt-1 text-2xl font-medium tracking-tight text-[#171719]">
                                  {item.amount}
                                </div>
                                <div className="text-[11px] text-zinc-500">{item.detail}</div>
                              </div>
                              <ArrowRight strokeWidth={1.65} className="h-4 w-4 text-zinc-400 transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-[#5b5bf6]" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: EASE_GRAFIT }}
            className="fixed inset-0 z-30 overflow-y-auto bg-[#fafafa] pt-24 pb-10 text-[#171719] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="grafit-shell divide-y divide-black/10">
              {/* Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === "Services" ? null : "Services")}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-xl font-medium"
                >
                  <span>Services</span>
                  <ChevronDown
                    strokeWidth={1.65}
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileExpanded === "Services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "Services" && (
                  <div className="space-y-4 pb-5">
                    {SERVICES_MEGA_MENU.map((col) => (
                      <div key={col.heading}>
                        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          {col.heading}
                        </div>
                        <ul className="space-y-1.5">
                          {col.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={closeAll}
                                className="flex items-center gap-2.5 py-1.5 text-sm font-medium text-zinc-800 hover:text-[#5b5bf6]"
                              >
                                <ServiceIcon iconKey={item.iconKey} />
                                <span>{item.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Our Work Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === "Our Work" ? null : "Our Work")}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-xl font-medium"
                >
                  <span>Our Work</span>
                  <ChevronDown
                    strokeWidth={1.65}
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileExpanded === "Our Work" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "Our Work" && (
                  <ul className="space-y-2 pb-5">
                    {OUR_WORK_MEGA_MENU.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="block py-1.5 text-sm font-medium text-zinc-800"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Company Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === "Company" ? null : "Company")}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-xl font-medium"
                >
                  <span>Company</span>
                  <ChevronDown
                    strokeWidth={1.65}
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileExpanded === "Company" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "Company" && (
                  <ul className="space-y-2 pb-5">
                    {COMPANY_MEGA_MENU.companyLinks.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="block py-1.5 text-sm font-medium text-zinc-800"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    {COMPANY_MEGA_MENU.jobLinks.map((job) => (
                      <li key={job.href}>
                        <Link
                          href={job.href}
                          onClick={closeAll}
                          className="block py-1.5 text-sm text-zinc-600"
                        >
                          {job.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Resources Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === "Resources" ? null : "Resources")}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-xl font-medium"
                >
                  <span>Resources</span>
                  <ChevronDown
                    strokeWidth={1.65}
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileExpanded === "Resources" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "Resources" && (
                  <ul className="space-y-2 pb-5">
                    {RESOURCES_MEGA_MENU.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="block py-1.5 text-sm font-medium text-zinc-800"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-600">
                  <span className="status-pulse-dot inline-block h-2 w-2 rounded-full bg-[#5b5bf6]" />
                  <span>AVAILABLE FOR Q4</span>
                </div>
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="flex w-full items-center justify-center bg-[#171719] px-6 py-4 text-sm font-medium text-white"
                >
                  Let’s talk growth →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
