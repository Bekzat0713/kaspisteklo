"use client";

import { useState } from "react";
import { products, type ProductCategory } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDialog } from "@/components/products/ProductDialog";

export function Products() {
  const [selected, setSelected] = useState<ProductCategory | null>(null);

  return (
    <section id="products" aria-labelledby="products-title" className="py-24 md:py-36">
      <div className="container-wide">
        <SectionHeading
          id="products-title"
          index="01"
          eyebrow="Продукция"
          title="Стекло, созданное под ваше пространство"
          intro="Восемь направлений, объединённых одним принципом: каждое изделие изготавливается на нашем производстве по индивидуальным размерам."
        />

        <ul className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2 xl:grid-cols-4 xl:gap-y-24">
          {products.map((product, i) => (
            <li key={product.id} className={i % 2 === 1 ? "md:mt-20" : undefined}>
              <Reveal delay={(i % 4) * 0.07}>
                <ProductCard product={product} index={i + 1} onDetails={() => setSelected(product)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
