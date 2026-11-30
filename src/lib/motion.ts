import type { Transition } from "framer-motion";

export const EASE_GRAFIT = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.18,
  normal: 0.32,
  slow: 0.55,
} as const;

export const MOTION_TRANSITION: Record<"fast" | "normal" | "slow", Transition> = {
  fast: { duration: MOTION_DURATION.fast, ease: EASE_GRAFIT },
  normal: { duration: MOTION_DURATION.normal, ease: EASE_GRAFIT },
  slow: { duration: MOTION_DURATION.slow, ease: EASE_GRAFIT },
};

export const VIEWPORT_ONCE = { once: true, amount: 0.18 } as const;
