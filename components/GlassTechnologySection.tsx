"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { Plate } from "@/components/ui/Plate";
import { ROTATION_END, type FrameInfo } from "./Glass3D";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Tempered glass thicknesses published by the company ("КАЛЁНОЕ СТЕКЛО 8-10мм"). */
const THICKNESS_OPTIONS = [8, 10] as const;
type Thickness = (typeof THICKNESS_OPTIONS)[number];

/** Stage colour — pure white studio. The scene clears to exactly this. */
const STAGE = "#ffffff";
/** Leader lines and anchors. */
const LINE_COLOR = "#1C2270";

/**
 * Order matches `ANCHORS` in Glass3D. `dx`/`dy` give the leader direction
 * on screen (+1 = right / down).
 */
const CALLOUTS = [
  { label: "Толщина стекла", text: "Точная геометрия материала", dx: 1, dy: 1, drop: 64 },
  { label: "Обработка кромки", text: "Аккуратная обработка торцов", dx: -1, dy: 1, drop: 64 },
  // Long rise: the label sits in the whitespace above the sheet, clear of its back edge.
  { label: "Прозрачность", text: "Свет и визуальная лёгкость", dx: 1, dy: -1, drop: 190 },
] as const;

/** Scroll distance of the pinned scene, in viewport heights (rotation ≈ 3vh + detail hold). */
const SCROLL_LENGTH = 4;

/** Leader-line geometry (px): diagonal from the anchor (`drop` per callout), then a horizontal run. */
const LEADER = { run: 96 };
/** Labels stay below the fixed header and inside the viewport (px). */
const SAFE = { top: 100, bottom: 120, side: 28 };

/**
 * Phones: labels sit in two bands — one above the sheet (callout 03) and two
 * columns below it (02 left, 01 right). Leaders run vertically from the anchor
 * and finish as a hairline baseline under/over the label, like a technical drawing.
 */
const MOBILE = { maxWidth: 767, topBase: 156, bottomGap: 200, side: 20, gutter: 16 };

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Callouts appear one by one once the sheet is flat. */
function calloutOpacity(i: number, p: number) {
  const start = ROTATION_END + 0.03 + i * 0.055;
  return smooth(start, start + 0.045, p);
}

const Glass3D = dynamic(() => import("./Glass3D"), { ssr: false, loading: () => <GlassFallback /> });

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Fullscreen, scroll-pinned glass presentation: the sheet stands upright,
 * tilts backward as you scroll until it lies flat, then technical callouts
 * appear. Scroll position is the only driver — scrolling up reverses it.
 */
export function GlassTechnologySection() {
  const reduced = usePrefersReducedMotion();
  const [thickness, setThickness] = useState<Thickness>(8);
  const progress = useRef({ value: 0 });

  const pinRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(SVGPolylineElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Load the 3D chunk shortly before the block is reached; render only while visible.
  const [mountRef, nearView] = useInView<HTMLDivElement>({ rootMargin: "600px 0px", once: true });
  const [activeRef, inView] = useInView<HTMLDivElement>({ rootMargin: "100px 0px" });

  // Pin + scrub. The tween drives a plain number; the WebGL loop reads it.
  useGSAP(
    () => {
      if (reduced) {
        progress.current.value = 1; // static: horizontal product detail with callouts
        return;
      }
      progress.current.value = 0;
      gsap.to(progress.current, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * SCROLL_LENGTH}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  // Mobile browser bars resizing the viewport must not re-measure mid-scroll.
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
  }, []);

  /** Per-frame DOM update — direct style writes, no React re-renders. */
  const onFrame = useCallback(
    ({ progress: p, anchors, width, height }: FrameInfo) => {
      const headline = headlineRef.current;
      if (headline) {
        // Visible while upright; fades as the sheet starts to tilt (rotation starts at 20 %).
        const o = reduced ? 0 : 1 - smooth(0.09, 0.2, p);
        headline.style.opacity = String(o);
        headline.style.transform = `translate3d(0, ${(1 - o) * -20}px, 0)`;
        headline.style.visibility = o < 0.01 ? "hidden" : "visible";
      }
      const hint = hintRef.current;
      if (hint) hint.style.opacity = String(reduced ? 0 : 1 - smooth(0.01, 0.06, p));

      anchors.forEach((a, i) => {
        const o = reduced ? 1 : calloutOpacity(i, p);
        const shown = a.visible && o > 0.001;
        const { dx, dy, drop } = CALLOUTS[i]!;
        const mobile = width <= MOBILE.maxWidth;

        const dot = dotRefs.current[i];
        if (dot) {
          dot.style.opacity = String(shown ? o : 0);
          dot.style.transform = `translate3d(${a.x}px, ${a.y}px, 0) translate(-50%, -50%) scale(${0.6 + 0.4 * o})`;
        }

        const label = labelRefs.current[i];
        const line = lineRefs.current[i];

        if (mobile) {
          const colW = (width - MOBILE.side * 2 - MOBILE.gutter) / 2;
          const top = i === 2;
          // Band positions; the bottom band never rides above the anchors it serves.
          const baseY = top
            ? Math.min(MOBILE.topBase, a.y - 24)
            : Math.min(height - 150, Math.max(height - MOBILE.bottomGap, a.y + 32));
          const colX = top || i === 1 ? MOBILE.side : MOBILE.side + colW + MOBILE.gutter;
          const runTo = top ? MOBILE.side : colX;

          if (line) {
            line.setAttribute("points", `${a.x},${a.y} ${a.x},${baseY} ${runTo},${baseY}`);
            const length = Math.abs(baseY - a.y) + Math.abs(a.x - runTo);
            line.style.strokeDasharray = `${length}`;
            line.style.strokeDashoffset = `${length * (1 - o)}`;
            line.style.opacity = shown ? "1" : "0";
          }
          if (label) {
            label.style.textAlign = "left";
            label.style.maxWidth = `${top ? width - MOBILE.side * 2 : colW}px`;
            label.style.opacity = String(shown ? smooth(0.4, 1, o) : 0);
            const lift = (1 - o) * 8;
            label.style.transform = top
              ? `translate3d(${colX}px, ${baseY - 8 + lift}px, 0) translateY(-100%)`
              : `translate3d(${colX}px, ${baseY + 10 + lift}px, 0)`;
          }
          return;
        }

        if (label) {
          label.style.textAlign = "";
          label.style.maxWidth = "";
        }

        // Leader: anchor → diagonal → horizontal run, label at the end. Kept on screen.
        const labelW = label?.offsetWidth ?? 220;
        const ey = Math.min(height - SAFE.bottom, Math.max(SAFE.top, a.y + dy * drop));
        const ex = a.x + dx * Math.abs(ey - a.y) * 0.55;
        const rawEnd = ex + dx * LEADER.run;
        const endX = dx > 0 ? Math.min(width - SAFE.side - labelW - 14, rawEnd) : Math.max(SAFE.side + labelW + 14, rawEnd);

        if (line) {
          line.setAttribute("points", `${a.x},${a.y} ${ex},${ey} ${endX},${ey}`);
          const length = Math.hypot(ex - a.x, ey - a.y) + Math.abs(endX - ex);
          line.style.strokeDasharray = `${length}`;
          line.style.strokeDashoffset = `${length * (1 - o)}`;
          line.style.opacity = shown ? "1" : "0";
        }

        if (label) {
          label.style.opacity = String(shown ? smooth(0.4, 1, o) : 0);
          const shift = (1 - o) * 8 * dx;
          label.style.transform =
            dx > 0
              ? `translate3d(${endX + 14 + shift}px, ${ey}px, 0) translateY(-50%)`
              : `translate3d(${endX - 14 + shift}px, ${ey}px, 0) translate(-100%, -50%)`;
        }
      });
    },
    [reduced],
  );

  return (
    <div ref={mountRef}>
      {/* Soft hand-off from the page colour into the white stage (outside the pin). */}
      <div aria-hidden className="h-[14vh] bg-linear-to-b from-canvas to-white" />

      <div
        ref={(el) => {
          pinRef.current = el;
          activeRef.current = el;
        }}
        className="relative h-svh min-h-[34rem] overflow-hidden bg-white"
        aria-labelledby="glass-tech-title"
        role="region"
      >
        {/* 3D scene */}
        {nearView ? (
          <Glass3D
            thicknessMm={thickness}
            progress={progress}
            onFrame={onFrame}
            active={inView}
            background={STAGE}
            fallback={<GlassFallback />}
            className="absolute inset-0"
          />
        ) : (
          <GlassFallback />
        )}

        {/* Leader lines */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
          {CALLOUTS.map((c, i) => (
            <polyline
              key={c.label}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              fill="none"
              stroke={LINE_COLOR}
              strokeWidth={0.75}
              style={{ opacity: 0 }}
            />
          ))}
        </svg>

        {/* Anchor points */}
        {CALLOUTS.map((c, i) => (
          <div
            key={c.label}
            aria-hidden
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            style={{ borderColor: LINE_COLOR }}
            className="pointer-events-none absolute top-0 left-0 flex size-3 items-center justify-center rounded-full border bg-white/85 opacity-0 md:size-2.5"
          >
            <span className="size-1.5 rounded-full bg-sun" />
          </div>
        ))}

        {/* Labels (positioned per frame for desktop and phone layouts) */}
        {CALLOUTS.map((c, i) => (
          <div
            key={c.label}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className={cn(
              "pointer-events-none absolute top-0 left-0 w-max max-w-[15rem] opacity-0",
              c.dx < 0 && "text-right",
            )}
          >
            <p className="text-[10px] font-medium tracking-[0.24em] text-navy uppercase">
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span> — {c.label}
            </p>
            <p className="mt-1.5 text-[15px] leading-snug font-light tracking-tight text-ink md:text-base">{c.text}</p>
          </div>
        ))}

        {/* Headline — while the sheet stands upright */}
        <div
          ref={headlineRef}
          className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-height)+2rem)] container-wide md:top-1/2 md:-translate-y-1/2"
        >
          <div className="max-w-md md:max-w-[34%]">
            <p className="flex items-center gap-4 text-eyebrow font-medium text-navy uppercase">
              <Plate>Технологии стекла</Plate>
            </p>
            <h3 id="glass-tech-title" className="mt-5 text-headline font-light text-balance">
              Точность в каждой детали
            </h3>
            <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-[17px]">Совершенство стекла начинается с точности обработки.</p>
          </div>
        </div>

        {/* Bottom bar: scroll hint, thickness selector */}
        <div className="absolute inset-x-0 bottom-0 container-wide pb-5 md:pb-8">

          <div className="flex items-end justify-between gap-4">
            <div ref={hintRef} aria-hidden className="hidden items-center gap-2 text-[12px] tracking-[0.18em] text-muted uppercase sm:flex">
              <ArrowDown className="size-3.5 animate-bounce text-navy [animation-duration:2.4s] motion-reduce:animate-none" strokeWidth={1.25} />
              Прокрутите
            </div>

            <div className="ml-auto text-right">
              <div role="group" aria-label="Толщина стекла в 3D-модели" className="inline-flex gap-1.5">
                {THICKNESS_OPTIONS.map((mm) => {
                  const active = mm === thickness;
                  return (
                    <button
                      key={mm}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setThickness(mm)}
                      className={cn(
                        "h-9 min-w-14 border px-3 text-[12px] tracking-[0.04em] tabular-nums transition-colors duration-500",
                        active ? "border-navy bg-navy text-white" : "border-line bg-white/80 text-muted hover:border-ink/40 hover:text-ink",
                      )}
                    >
                      {mm} мм
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-muted">Калёное стекло 8–10 мм.</p>
            </div>
          </div>
        </div>
      </div>

      {/* …and back to the page colour after the stage. */}
      <div aria-hidden className="h-[14vh] bg-linear-to-b from-white to-canvas" />
    </div>
  );
}

/** Lightweight static stand-in (loading or no WebGL): an upright sheet, slightly turned. */
function GlassFallback() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center [perspective:1400px]">
      <div
        className="h-[78%] w-auto translate-x-[12%] [aspect-ratio:1.9/2.6] [transform:rotateY(-12deg)]"
        style={{
          background: "linear-gradient(115deg, rgba(220,236,232,0.45), rgba(255,255,255,0.1) 45%, rgba(210,228,224,0.35))",
          boxShadow: "inset 0 0 0 1px rgba(120,170,160,0.55)",
        }}
      />
    </div>
  );
}
