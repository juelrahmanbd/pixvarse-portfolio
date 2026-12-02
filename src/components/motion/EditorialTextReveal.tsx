"use client";

import { motion } from "framer-motion";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "@/lib/motion";

interface EditorialTextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  immediate?: boolean;
}

/**
 * Masked architectural line/block reveal matching editorial motion pacing.
 * Preserves semantic heading tags while avoiding layout shifts.
 */
export function EditorialTextReveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  immediate = false,
}: EditorialTextRevealProps) {
  const Tag = motion[as];

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: immediate ? "24%" : "70%", opacity: immediate ? 0.15 : 0.01 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : VIEWPORT_ONCE}
        transition={{
          duration: immediate ? 0.45 : 0.7,
          delay,
          ease: EASE_CINEMATIC,
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
