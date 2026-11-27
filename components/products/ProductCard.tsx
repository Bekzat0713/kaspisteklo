"use client";

import { ArrowUpRight, Calculator } from "lucide-react";
import type { ProductCategory } from "@/data/products";
import { useOpenCalculator } from "@/hooks/useConfigurator";
import { Media } from "@/components/ui/Media";

type Props = {
  product: ProductCategory;
  index: number;
  onDetails: () => void;
};

export function ProductCard({ product, index, onDetails }: Props) {
  const openCalculator = useOpenCalculator();

  return (
    <article className="group">
      <button
        type="button"
        onClick={onDetails}
        aria-label={`${product.title} — подробнее`}
        className="block w-full overflow-hidden text-left"
      >
        <Media
          image={product.image}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 100vw"
          className="aspect-[4/5]"
        />
      </button>

      <div className="mt-7 flex items-baseline gap-5 border-t border-line pt-6">
        <span className="text-eyebrow text-muted tabular-nums">{String(index).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-light tracking-tight text-ink">{product.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] font-medium tracking-[0.06em] uppercase">
            <button
              type="button"
              onClick={onDetails}
              className="group/link inline-flex items-center gap-2 text-ink transition-colors duration-300 hover:text-navy"
            >
              Подробнее
              <ArrowUpRight
                className="size-4 transition-transform duration-500 ease-architect group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </button>
            <button
              type="button"
              onClick={() => openCalculator(product.id)}
              aria-label={`Рассчитать: ${product.title}`}
              className="inline-flex items-center gap-2 bg-sun px-3 py-2 text-navy transition-colors duration-300 hover:bg-navy hover:text-white"
            >
              <Calculator className="size-4" strokeWidth={1.75} aria-hidden />
              Рассчитать
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
