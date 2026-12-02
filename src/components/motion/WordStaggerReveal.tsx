"use client";

import { motion } from "framer-motion";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "@/lib/motion";

interface WordStaggerRevealProps {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "div";
  delay?: number;
  immediate?: boolean;
}

/**
 * Accessible word-by-word editorial stagger.
 * Exposes full semantic string via aria-label while animating individual word masks.
 */
export function WordStaggerReveal({
  text,
  className = "",
  as = "p",
  delay = 0,
  immediate = false,
}: WordStaggerRevealProps) {
  const Tag = as;
  const words = text.split(/\s+/);

  return (
    <Tag aria-label={text} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} aria-hidden="true" className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: "100%", opacity: 0.05 }}
            animate={immediate ? { y: "0%", opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
            viewport={immediate ? undefined : VIEWPORT_ONCE}
            transition={{
              duration: 0.52,
              delay: delay + Math.min(idx * 0.028, 0.42),
              ease: EASE_CINEMATIC,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
