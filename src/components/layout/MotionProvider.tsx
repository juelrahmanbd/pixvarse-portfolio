"use client";

import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      {children}
    </MotionConfig>
  );
}
