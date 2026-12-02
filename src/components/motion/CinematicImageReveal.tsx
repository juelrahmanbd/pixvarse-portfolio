"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsapScrollTrigger } from "@/lib/motion";

interface CinematicImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "center";
}

/**
 * GSAP ScrollTrigger clip-path + subtle scale settle image reveal.
 * Automatically renders immediately when prefers-reduced-motion is active.
 */
export function CinematicImageReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: CinematicImageRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (!registerGsapScrollTrigger()) return;

    const img = el.querySelector("img");
    const fromClip =
      direction === "left"
        ? "inset(0% 100% 0% 0%)"
        : direction === "center"
        ? "inset(8% 8% 8% 8%)"
        : "inset(14% 0% 0% 0%)";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: fromClip, opacity: 0.2 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.85,
          delay,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.05,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, direction]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
