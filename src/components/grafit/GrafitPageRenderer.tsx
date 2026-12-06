"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import type { GrafitPageData } from "@/types/grafit";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const w = window as unknown as Record<string, unknown>;
  w.gsap = gsap;
  w.ScrollTrigger = ScrollTrigger;
  w.CustomEase = CustomEase;
}

function parseMainClass(mainAttrs: string): string {
  const m = mainAttrs.match(/class=["']([^"']*)["']/i);
  return m ? m[1] : "overflow-x-clip";
}

export function GrafitPageRenderer({ page }: { page: GrafitPageData }) {
  const mainRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const pathname = usePathname() || "/";

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    let cancelled = false;
    const mountId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    // 1. Setup [data-fit] responsive scaler
    const fitNodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-fit]")
    );
    const applyFit = (el: HTMLElement) => {
      const parent = el.parentElement;
      if (!parent) return;
      const style = getComputedStyle(parent);
      const avail =
        parent.clientWidth -
        parseFloat(style.paddingLeft || "0") -
        parseFloat(style.paddingRight || "0");
      const targetW = Number(el.dataset.fit) || 1;
      const zoom = window.innerWidth < 992 ? Math.min(1, avail / targetW) : 1;
      el.style.setProperty("--fit-zoom", String(zoom));
      if (zoom < 1) {
        el.style.transform = `scale(${zoom})`;
        el.style.transformOrigin = "0 0";
        el.style.marginRight = `${-targetW * (1 - zoom)}px`;
        el.style.marginBottom = `${-el.offsetHeight * (1 - zoom)}px`;
      } else {
        el.style.transform = "";
        el.style.transformOrigin = "";
        el.style.marginRight = "";
        el.style.marginBottom = "";
      }
    };
    fitNodes.forEach(applyFit);
    const fitObserver = new ResizeObserver(() => fitNodes.forEach(applyFit));
    new Set(fitNodes.map((n) => n.parentElement).filter(Boolean)).forEach(
      (p) => p && fitObserver.observe(p)
    );

    // 2. Setup [data-char-reveal] & [data-scroll-reveal]
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let revealObserver: IntersectionObserver | null = null;

    if (!reducedMotion) {
      root.querySelectorAll<HTMLElement>("[data-char-reveal]").forEach((el) => {
        if (el.hasAttribute("data-char-split")) return;
        if (!el.hasAttribute("aria-label")) {
          el.setAttribute(
            "aria-label",
            el.textContent?.replace(/\s+/g, " ").trim() ?? ""
          );
        }
        let charIdx = 0;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const textNodes: Text[] = [];
        while (walker.nextNode()) {
          textNodes.push(walker.currentNode as Text);
        }
        textNodes.forEach((txt) => {
          const frag = document.createDocumentFragment();
          (txt.data || "").split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.append(part);
              return;
            }
            const wordSpan = document.createElement("span");
            wordSpan.className = "nh-char-word";
            wordSpan.setAttribute("aria-hidden", "true");
            [...part].forEach((ch) => {
              const chSpan = document.createElement("span");
              chSpan.className = "nh-char";
              chSpan.style.setProperty("--c", String(charIdx++));
              chSpan.textContent = ch;
              wordSpan.append(chSpan);
            });
            frag.append(wordSpan);
          });
          txt.replaceWith(frag);
        });
        el.setAttribute("data-char-split", "");
      });

      document.documentElement.setAttribute("data-scroll-reveal", "");
      const targets = Array.from(
        root.querySelectorAll<HTMLElement>(
          '[data-scroll-reveal], [data-char-reveal]:not([data-char-reveal="intro"])'
        )
      );
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const items = el.hasAttribute("data-reveal-group")
              ? Array.from(
                  el.querySelectorAll<HTMLElement>(
                    "[data-scroll-reveal], [data-char-reveal]"
                  )
                )
              : [el];
            items.forEach((item) => {
              item.classList.add("is-revealed");
              if (item.getAttribute("data-scroll-reveal") === "wipe") {
                window.setTimeout(() => item.classList.add("is-wiped"), 2150);
              }
            });
            revealObserver?.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -25% 0px" }
      );
      targets
        .filter((el) => !el.closest("[data-reveal-group]"))
        .forEach((el) => revealObserver?.observe(el));
      root
        .querySelectorAll<HTMLElement>("[data-reveal-group]")
        .forEach((grp) => revealObserver?.observe(grp));
    } else {
      root
        .querySelectorAll<HTMLElement>("[data-scroll-reveal], [data-char-reveal]")
        .forEach((el) => el.classList.add("is-revealed", "is-wiped"));
    }

    // 3. Execute inline scripts safely
    for (const code of page.inlineScripts || []) {
      try {
        const fn = new Function(code);
        fn();
      } catch (err) {
        console.warn("Inline script note:", err);
      }
    }

    // 4. Dynamically import Grafit ES modules for shaders, GSAP animations, carousels, etc.
    (async () => {
      for (const modUrl of page.moduleScripts || []) {
        if (cancelled) break;
        try {
          await import(/* webpackIgnore: true */ `${modUrl}?v=${mountId}`);
        } catch (err) {
          console.warn("Module script note:", modUrl, err);
        }
      }
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    })();

    // 5. Intercept internal anchor clicks inside <main> for SPA routing
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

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
    root.addEventListener("click", handleClick);

    return () => {
      cancelled = true;
      root.removeEventListener("click", handleClick);
      fitObserver.disconnect();
      revealObserver?.disconnect();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [page, pathname, router]);

  return (
    <>
      {page.cssFiles
        .filter((f) => !f.endsWith("/BaseLayout.css"))
        .map((cssHref) => (
          <link key={cssHref} rel="stylesheet" href={cssHref} />
        ))}
      <main
        ref={mainRef}
        id="main"
        className={parseMainClass(page.mainAttrs)}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: page.mainHtml }}
      />
    </>
  );
}
