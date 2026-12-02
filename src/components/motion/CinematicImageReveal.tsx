"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsapScrollTrigger } from "@/lib/motion";

interface CinematicImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "center";
  parallax?: boolean;
}

/**
 * GSAP ScrollTrigger clip-path + subtle scale settle + optional continuous scroll parallax.
 * Automatically renders statically when prefers-reduced-motion is active.
 */
export function CinematicImageReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  parallax = false,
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
            start: "top 88%",
            once: true,
          },
        }
      );

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.09 },
          {
            scale: parallax ? 1.05 : 1,
            duration: 1.05,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (parallax) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }
      }
    }, el);

    return () => ctx.revert();
  }, [delay, direction, parallax]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
