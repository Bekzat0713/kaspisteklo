import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Wordmark recreated from the company's logo: "KASPI" with the yellow
 * "STEKLO" bar. Replace with the official vector file when provided.
 */
export function Logo({
  className,
  onClick,
  tone = "dark",
}: {
  className?: string;
  onClick?: () => void;
  /** `dark` = navy on light backgrounds, `light` = white on navy. */
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href="#top"
      onClick={onClick}
      aria-label="KASPI СТЕКЛО — на главную"
      className={cn("group inline-flex flex-col items-start leading-none", className)}
    >
      <span
        aria-hidden
        className={cn(
          "font-logo text-[24px] font-semibold tracking-[0.12em]",
          tone === "dark" ? "text-navy" : "text-white",
        )}
      >
        KASPI
      </span>
      <span
        aria-hidden
        className="mt-1 ml-[1.15em] bg-sun px-1.5 py-[3px] text-[8px] font-bold tracking-[0.32em] text-navy transition-transform duration-500 ease-architect group-hover:translate-x-0.5"
      >
        STEKLO
      </span>
    </Link>
  );
}
