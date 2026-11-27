import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";
import { Plate } from "./Plate";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
};

/** Editorial section header: numbered eyebrow, large title, optional intro aside. */
export function SectionHeading({ index, eyebrow, title, intro, id, className }: Props) {
  return (
    <Reveal className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 id={id} className="mt-6 text-headline font-light text-balance">
          {title}
        </h2>
      </div>
      {intro && <p className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">{intro}</p>}
    </Reveal>
  );
}

export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-eyebrow font-medium text-navy uppercase", className)}>
      {index && <span className="tabular-nums">{index}</span>}
      <Plate>{children}</Plate>
    </p>
  );
}
