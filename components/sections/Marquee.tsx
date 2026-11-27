import { products } from "@/data/products";
import { Plate } from "@/components/ui/Plate";

/** Running band of yellow plates — the energy of the brand's Instagram highlights. */
const ITEMS = [...products.map((p) => p.title), "Замер и установка", "Калёное стекло 8–10 мм", "Собственное производство"];

function Row() {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-10">
          <Plate className="whitespace-nowrap">{item}</Plate>
          <span aria-hidden className="size-1.5 rotate-45 bg-white/40" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    // Decorative: every item also appears in the catalogue and services.
    <div aria-hidden className="marquee overflow-hidden bg-navy py-5">
      <div className="marquee-track flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
