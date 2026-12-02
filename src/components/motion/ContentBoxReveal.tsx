"use client";

import { motion } from "framer-motion";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "@/lib/motion";

interface ContentBoxRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "architectural" | "elevate" | "editorial";
}

/**
 * Refined container & content-box entrance combining restrained displacement,
 * opacity, and subtle architectural framing without bouncy scaling.
 */
export function ContentBoxReveal({
  children,
  className = "",
  delay = 0,
  variant = "architectural",
}: ContentBoxRevealProps) {
  const initial =
    variant === "editorial"
      ? { opacity: 0, y: 12 }
      : variant === "elevate"
      ? { opacity: 0, y: 20, scale: 0.985 }
      : { opacity: 0, y: 16 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.56,
        delay,
        ease: EASE_CINEMATIC,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
