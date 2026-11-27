import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-3 whitespace-nowrap font-medium tracking-[0.08em] uppercase transition-[background-color,color,border-color] duration-500 ease-architect disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-deep",
  secondary: "border border-navy text-navy hover:bg-navy hover:text-white",
  /** Yellow — for use on navy backgrounds. */
  accent: "bg-sun text-navy hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "h-13 px-7 text-[13px]",
  sm: "h-11 px-6 text-[12px]",
};

type CommonProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

/**
 * `className` is for layout only (width, margins, visibility wrappers belong on a parent) —
 * it must not override display, height, padding or colours.
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
