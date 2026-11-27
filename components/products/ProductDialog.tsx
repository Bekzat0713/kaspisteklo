"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { ProductCategory } from "@/data/products";
import { useRequestQuote } from "@/hooks/useRequestQuote";
import { useOpenCalculator } from "@/hooks/useConfigurator";
import { useGalleryStore } from "@/store/galleryStore";
import { Media } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";

type Props = {
  product: ProductCategory | null;
  onClose: () => void;
};

/** Product details in a native modal <dialog> — focus trap, Esc and inert background for free. */
export function ProductDialog({ product, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const requestQuote = useRequestQuote();
  const openCalculator = useOpenCalculator();
  const setFilter = useGalleryStore((s) => s.setFilter);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  const closeThen = (action: () => void) => {
    onClose();
    // Let the dialog close (and restore scroll) before scrolling elsewhere.
    window.setTimeout(action, 50);
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="product-dialog-title"
      className="m-auto max-h-[calc(100svh-2rem)] w-[min(64rem,calc(100%-2rem))] max-w-none overflow-y-auto bg-canvas p-0 text-ink backdrop:bg-ink/40 backdrop:backdrop-blur-sm open:animate-[dialog-in_0.6s_var(--ease-architect)]"
    >
      {product && (
        <div className="grid md:grid-cols-2">
          <Media
            image={product.image}
            sizes="(min-width: 768px) 32rem, 100vw"
            className="aspect-[4/3] md:aspect-auto md:min-h-[32rem]"
            reeded={false}
          />

          <div className="relative flex flex-col p-8 md:p-12">
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute top-4 right-4 inline-flex size-11 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              <X className="size-5" strokeWidth={1.25} />
            </button>

            <p className="text-eyebrow font-medium text-navy uppercase">Продукция</p>
            <h2 id="product-dialog-title" className="mt-5 pr-10 text-3xl leading-tight font-light tracking-tight md:text-4xl">
              {product.title}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{product.description}</p>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              {product.details.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-[15px]">
                  <span aria-hidden className="mt-[0.6em] h-1 w-4 shrink-0 bg-sun" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
              <Button onClick={() => closeThen(() => openCalculator(product.id))}>Рассчитать стоимость</Button>
              <Button variant="secondary" onClick={() => closeThen(() => requestQuote(product.title))}>
                Оставить заявку
              </Button>
            </div>
            {product.projectCategory && (
              <button
                type="button"
                onClick={() =>
                  closeThen(() => {
                    setFilter(product.projectCategory!);
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  })
                }
                className="mt-5 self-start text-[13px] font-medium tracking-[0.06em] text-navy uppercase underline decoration-sun decoration-2 underline-offset-[6px] transition-colors hover:text-ink"
              >
                Смотреть проекты
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
