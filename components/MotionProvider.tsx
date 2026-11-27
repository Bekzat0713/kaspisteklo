"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Honours prefers-reduced-motion globally: transform/layout animations are
 * skipped, gentle opacity fades remain. Keeps server and client markup identical.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
