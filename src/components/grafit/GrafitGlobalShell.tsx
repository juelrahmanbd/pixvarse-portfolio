"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { grafitShell } from "@/lib/grafit-data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const w = window as unknown as Record<string, unknown>;
  w.gsap = gsap;
  w.ScrollTrigger = ScrollTrigger;
  w.CustomEase = CustomEase;
}

const SOLID_NAV_PREFIXES = [
  "/blog",
  "/careers",
  "/case-studies/icproject",
  "/case-studies/callstack",
  "/case-studies/gentrace",
  "/case-studies/jace-ai",
  "/clients",
  "/gdpr",
  "/manifesto",
  "/partners",
  "/privacy-policy",
  "/projects",
  "/saas-showcase",
];

function isNavSolidForPath(pathname: string): boolean {
  if (pathname === "/case-studies") return false;
  return SOLID_NAV_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

export function GrafitGlobalShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const showChrome = pathname !== "/contact";
  const navRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const navScriptLoaded = useRef(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  // Cookie consent check
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("cookie_consent");
      if (!saved) setShowCookieBanner(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Sync data-nav-solid on route change & initialize Navbar script once
  useEffect(() => {
    if (!showChrome) {
      navScriptLoaded.current = false;
      return;
    }

    const navEl = document.getElementById("nav-component");
    if (navEl) {
      navEl.setAttribute(
        "data-nav-solid",
        isNavSolidForPath(pathname) ? "true" : "false"
      );
      // Close any open dropdowns or mobile menu on route change
      navEl
        .querySelectorAll('[aria-expanded="true"]')
        .forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      const mobileOverlay = document.querySelector(".nav-mobile-overlay");
      if (mobileOverlay) {
        mobileOverlay.classList.remove("is-open");
        mobileOverlay.setAttribute("aria-hidden", "true");
      }
      document.body.style.overflow = "";
    }

    if (!navScriptLoaded.current) {
      navScriptLoaded.current = true;
      const scriptUrl = `/grafit/scripts/Navbar.astro_astro_type_script_index_0_lang.BudeXgas.js?v=${Date.now()}`;
      import(/* webpackIgnore: true */ scriptUrl).catch((err) => {
        console.warn("Navbar script init:", err);
      });
    }
  }, [pathname, showChrome]);

  // Intercept internal links in Navbar & Footer for Next.js SPA navigation
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      if (anchor.hasAttribute("data-cookie-settings")) {
        e.preventDefault();
        setShowCookieBanner(true);
        return;
      }

      if (
        anchor.target === "_blank" ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      ) {
        return;
      }

      if (href.startsWith("/")) {
        e.preventDefault();
        if (href !== pathname) {
          router.push(href);
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        }
      }
    };

    const navNode = navRef.current;
    const footerNode = footerRef.current;
    navNode?.addEventListener("click", handleLinkClick);
    footerNode?.addEventListener("click", handleLinkClick);
    return () => {
      navNode?.removeEventListener("click", handleLinkClick);
      footerNode?.removeEventListener("click", handleLinkClick);
    };
  }, [pathname, router, showChrome]);

  const handleCookieChoice = (choice: "granted" | "rejected") => {
    try {
      window.localStorage.setItem("cookie_consent", choice);
    } catch {
      // ignore
    }
    setShowCookieBanner(false);
  };

  return (
    <>
      {showChrome && (
        <div
          ref={navRef}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: grafitShell.navbarHtml }}
        />
      )}

      {children}

      {showChrome && (
        <div
          ref={footerRef}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: grafitShell.footerHtml }}
        />
      )}

      {showCookieBanner && (
        <div
          id="cookie-banner"
          className="fixed inset-x-4 bottom-4 z-50 border border-light-950-20 bg-dark-950 p-4 text-light-950 shadow-2xl md:left-auto md:max-w-[34rem] md:p-5"
          role="region"
          aria-label="Cookie notice"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-base text-light-950">Cookies and analytics</p>
              <p className="text-sm text-light-600">
                We use analytics to understand site performance and improve
                Grafit Agency. Your choice is saved on this device.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => handleCookieChoice("granted")}
                className="min-h-10 border border-light-950 bg-light-950 px-4 py-2 text-sm text-dark-950 transition-colors hover:bg-light-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-950 motion-reduce:transition-none"
              >
                Accept all
              </button>
              <button
                type="button"
                onClick={() => handleCookieChoice("rejected")}
                className="min-h-10 border border-light-950-20 px-4 py-2 text-sm text-light-950 transition-colors hover:border-light-950-50 hover:bg-light-950-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-950 motion-reduce:transition-none"
              >
                Reject non-essential
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
