"use client";

import { useEffect, useRef } from "react";

/**
 * Reeded-glass layer for a photo frame (place inside a `relative` container).
 *
 * - Reveal: photos that enter the viewport start behind fluted glass, which
 *   slides away. Photos already on screen at load are left alone (no flash).
 * - Lens (mouse only): a narrow fluted strip follows the pointer across the
 *   photo, distorting it like a real reeded partition.
 * - prefers-reduced-motion: no reveal; the lens still follows the pointer.
 */
export function ReededGlass({ lens = true }: { lens?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  // Reveal on first entry.
  useEffect(() => {
    const root = rootRef.current;
    const cover = coverRef.current;
    if (!root || !cover) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rect = root.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
    if (reduced || onScreen) return; // stays revealed (default state)

    // Arm the cover instantly (no slide-in), then let it slide away on entry.
    cover.style.transition = "none";
    cover.dataset.state = "covered";
    void cover.offsetWidth;
    cover.style.transition = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        cover.dataset.state = "revealed";
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Pointer-following lens on the photo frame.
  useEffect(() => {
    const host = rootRef.current?.parentElement;
    const strip = lensRef.current;
    if (!lens || !host || !strip) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      const x = e.clientX - box.left - strip.offsetWidth / 2;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        strip.style.transform = `translate3d(${x}px, 0, 0)`;
      });
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      move(e);
      strip.dataset.active = "true";
    };
    const leave = () => {
      strip.dataset.active = "false";
    };

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [lens]);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={coverRef} data-state="revealed" className="reeded reeded-cover absolute inset-0" />
      {lens && <div ref={lensRef} data-active="false" className="reeded reeded-lens absolute inset-y-0 left-0 w-[26%] min-w-24" />}
    </div>
  );
}
