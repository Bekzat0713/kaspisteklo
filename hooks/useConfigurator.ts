"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useConfiguratorStore } from "@/store/configuratorStore";

export const CALCULATOR_ID = "calculator";

/** Configurator state (shared store). */
export function useConfigurator() {
  const config = useConfiguratorStore((s) => s.config);
  const update = useConfiguratorStore((s) => s.update);
  return { config, update };
}

/** Opens the calculator, optionally with a product preselected. */
export function useOpenCalculator() {
  const update = useConfiguratorStore((s) => s.update);
  return useCallback(
    (productId?: string) => {
      if (productId) update("productId", productId);
      document.getElementById(CALCULATOR_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [update],
  );
}

/**
 * Smoothly tweens a pair of numbers toward a target (for the live drawing).
 * Snaps instantly with prefers-reduced-motion.
 */
export function useTweened(target: { width: number; height: number }, duration = 420) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  const current = useRef(target);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      current.current = target;
      setValue(target);
      return;
    }
    from.current = current.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const e = 1 - (1 - t) ** 3;
      const next = {
        width: from.current.width + (target.width - from.current.width) * e,
        height: from.current.height + (target.height - from.current.height) * e,
      };
      current.current = next;
      setValue(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target.width, target.height, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  return value;
}
