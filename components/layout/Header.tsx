"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const sectionIds = siteConfig.nav.map((item) => item.href.slice(1));

export function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 h-(--header-height) transition-[background-color,border-color,backdrop-filter] duration-700 ease-architect",
          scrolled ? "border-b border-line bg-canvas/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-wide flex h-full items-center justify-between gap-8">
          <Logo />

          <nav aria-label="Основная навигация" className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-8">
              {siteConfig.nav.map((item) => {
                const isActive = active === item.href.slice(1);
                if (item.highlight) {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className="inline-flex bg-sun px-3 py-1.5 text-[13px] font-semibold tracking-[0.02em] text-navy transition-colors duration-500 hover:bg-navy hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative py-2 text-[13px] tracking-[0.02em] transition-colors duration-500",
                        "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:bg-sun after:transition-transform after:duration-700 after:ease-architect",
                        isActive ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href="#contact" size="sm">
                Оставить заявку
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="-mr-2 inline-flex size-11 items-center justify-center text-ink transition-colors hover:text-navy xl:hidden"
            >
              <Menu className="size-5" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
