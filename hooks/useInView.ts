"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  /** Grow/shrink the viewport box, e.g. "300px 0px" to trigger early. */
  rootMargin?: string;
  /** Stop observing after the first time the element enters. */
  once?: boolean;
};

/** Tracks whether an element is within (or near) the viewport. */
export function useInView<T extends Element>({ rootMargin = "0px", once = false }: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = !!entry?.isIntersecting;
        setInView(visible);
        if (visible && once) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return [ref, inView] as const;
}
