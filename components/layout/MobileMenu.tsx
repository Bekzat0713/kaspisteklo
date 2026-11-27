"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          className="fixed inset-0 z-50 flex flex-col bg-canvas xl:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="container-wide flex h-(--header-height) shrink-0 items-center justify-between">
            <Logo onClick={onClose} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Закрыть меню"
              className="-mr-2 inline-flex size-11 items-center justify-center text-ink transition-colors hover:text-navy"
            >
              <X className="size-5" strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Мобильная навигация" className="container-wide flex flex-1 flex-col justify-center overflow-y-auto py-10">
            <ul className="space-y-1">
              {siteConfig.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.05, ease }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-5 py-2 text-[clamp(1.75rem,7vw,3rem)] leading-tight font-light tracking-tight text-ink transition-colors hover:text-navy"
                  >
                    <span className="text-eyebrow text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {item.highlight ? <span className="bg-sun px-2 text-navy">{item.label}</span> : item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="container-wide flex shrink-0 flex-col gap-6 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {siteConfig.contacts.instagram.map((acc) => (
                <a
                  key={acc.handle}
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  <InstagramIcon className="size-4" />@{acc.handle}
                </a>
              ))}
            </div>
            <ButtonLink href="#contact" onClick={onClose}>
              Оставить заявку
            </ButtonLink>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
