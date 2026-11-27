/**
 * Product configurator — options, defaults and the request message.
 *
 * No prices: the company hasn't provided a price list, so the configurator
 * collects the parameters and hands them to a manager (WhatsApp or the form).
 */

import { products } from "@/data/products";
import type { Branch } from "@/config/site";

export const GLASS_TYPES = [
  { id: "clear", label: "Прозрачное" },
  { id: "matte", label: "Матовое" },
  { id: "reeded", label: "Рифлёное" },
  { id: "tinted", label: "Тонированное" },
] as const;
export type GlassType = (typeof GLASS_TYPES)[number]["id"];

/** Published by the company: "КАЛЁНОЕ СТЕКЛО 8-10мм". */
export const THICKNESSES = [8, 10] as const;
export type Thickness = (typeof THICKNESSES)[number];

export const SIZE_LIMITS = { min: 200, max: 6000, step: 10 } as const;

/** Sensible starting sizes (mm) per product, so the drawing looks right at once. */
const DEFAULT_SIZES: Record<string, { width: number; height: number }> = {
  showers: { width: 1200, height: 2000 },
  partitions: { width: 3000, height: 2700 },
  doors: { width: 900, height: 2100 },
  railings: { width: 3000, height: 1000 },
  mirrors: { width: 800, height: 1200 },
  storefront: { width: 2400, height: 2600 },
  triplex: { width: 1500, height: 1000 },
  custom: { width: 1000, height: 600 },
};

export type Config = {
  productId: string;
  width: number;
  height: number;
  glass: GlassType;
  thickness: Thickness;
  city: Branch["id"];
};

export const PRODUCT_OPTIONS = products.map((p) => ({ id: p.id, title: p.title }));

export function defaultsFor(productId: string) {
  return DEFAULT_SIZES[productId] ?? { width: 1000, height: 1000 };
}

export const initialConfig: Config = {
  productId: "showers",
  ...DEFAULT_SIZES.showers!,
  glass: "clear",
  thickness: 8,
  city: "aktau",
};

export function clampSize(value: number) {
  if (!Number.isFinite(value)) return SIZE_LIMITS.min;
  return Math.min(SIZE_LIMITS.max, Math.max(SIZE_LIMITS.min, Math.round(value)));
}

/** Area in m², rounded to 2 decimals. */
export function areaM2(c: Pick<Config, "width" | "height">) {
  return Math.round((c.width * c.height) / 10_000) / 100;
}

const formatNumber = (n: number) => new Intl.NumberFormat("ru-RU").format(n);

export function describe(c: Config) {
  const product = PRODUCT_OPTIONS.find((p) => p.id === c.productId)?.title ?? "Изделие";
  const glass = GLASS_TYPES.find((g) => g.id === c.glass)?.label ?? "";
  return {
    product,
    size: `${formatNumber(c.width)} × ${formatNumber(c.height)} мм`,
    area: `${formatNumber(areaM2(c))} м²`,
    glass: `${glass}, ${c.thickness} мм`,
  };
}

/** Plain-text summary for the request form's comment field. */
export function summaryText(c: Config) {
  const d = describe(c);
  return `Конфигуратор: ${d.product}, ${d.size} (${d.area}), стекло ${d.glass.toLowerCase()}.`;
}

/** WhatsApp message for the chosen city. */
export function whatsappMessage(c: Config, city: string) {
  const d = describe(c);
  return [
    "Здравствуйте! Хочу рассчитать стоимость:",
    `• Изделие: ${d.product}`,
    `• Размер: ${d.size} (${d.area})`,
    `• Стекло: ${d.glass.toLowerCase()}`,
    `• Город: ${city}`,
  ].join("\n");
}
