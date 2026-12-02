import type { Transition } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const EASE_GRAFIT = [0.22, 1, 0.36, 1] as const;
export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const MOTION_DURATION = {
  fast: 0.22,
  normal: 0.42,
  slow: 0.72,
  editorial: 0.85,
} as const;

export const MOTION_TRANSITION: Record<"fast" | "normal" | "slow" | "editorial", Transition> = {
  fast: { duration: MOTION_DURATION.fast, ease: EASE_GRAFIT },
  normal: { duration: MOTION_DURATION.normal, ease: EASE_GRAFIT },
  slow: { duration: MOTION_DURATION.slow, ease: EASE_CINEMATIC },
  editorial: { duration: MOTION_DURATION.editorial, ease: EASE_CINEMATIC },
};

export const VIEWPORT_ONCE = { once: true, amount: 0.16 } as const;

let gsapRegistered = false;

export function registerGsapScrollTrigger(): boolean {
  if (typeof window === "undefined") return false;
  if (!gsapRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    gsapRegistered = true;
  }
  return true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
