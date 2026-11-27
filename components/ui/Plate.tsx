import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Yellow label plate with navy text — the signature element of the
 * KASPI СТЕКЛО brand (logo bar and Instagram highlight covers).
 */
export function Plate({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline bg-sun px-2.5 py-1 text-eyebrow leading-[2.1] font-semibold text-navy uppercase [box-decoration-break:clone]",
        className,
      )}
    >
      {children}
    </span>
  );
}
