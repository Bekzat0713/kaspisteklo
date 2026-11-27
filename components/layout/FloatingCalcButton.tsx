"use client";

import { useEffect, useState } from "react";
import { Calculator } from "lucide-react";
import { CALCULATOR_ID, useOpenCalculator } from "@/hooks/useConfigurator";
import { cn } from "@/lib/cn";

/** Sections where the button would be redundant or cover controls. */
const HIDE_IN = [`#${CALCULATOR_ID}`, "#contact", '[aria-labelledby="glass-tech-title"]', "footer"];

/**
 * Floating «Рассчитать» button: appears after the first screen, hides while
 * the calculator, the contact form, the 3D stage (its own controls sit
 * bottom-right) or the footer is on screen.
 */
export function FloatingCalcButton() {
  const open = useOpenCalculator();
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = HIDE_IN.flatMap((sel) => Array.from(document.querySelectorAll(sel)));
    if (!targets.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
        setBlocked(visible.size > 0);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const shown = pastHero && !blocked;

  return (
    <button
      type="button"
      onClick={() => open()}
      aria-label="Рассчитать стоимость в калькуляторе"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-13 items-center gap-2.5 bg-navy pr-5 pl-4 text-[13px] font-medium tracking-[0.08em] text-white uppercase shadow-[0_10px_30px_-10px_rgb(28_34_112/0.6)] transition-[opacity,transform,background-color] duration-500 ease-architect hover:bg-navy-deep md:right-8 md:bottom-8",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span className="flex size-7 items-center justify-center bg-sun text-navy">
        <Calculator className="size-4" strokeWidth={1.75} aria-hidden />
      </span>
      Рассчитать
    </button>
  );
}
