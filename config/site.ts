/**
 * Central site configuration.
 *
 * Facts below come from the company's public Instagram profiles
 * (instagram.com/kaspi_steklo, instagram.com/kaspi_steklo_ast), checked 2026-11-20,
 * plus Almaty, which the client asked to add on 2026-11-21.
 * Every value marked `null` is still UNCONFIRMED — the UI renders a clearly
 * marked placeholder (or hides the action) instead of inventing data.
 */

export type NavItem = {
  label: string;
  href: `#${string}`;
  /** Rendered as a yellow plate so it stands out in the menu. */
  highlight?: boolean;
};

export type Branch = {
  id: "aktau" | "astana" | "almaty";
  city: string;
  /** City in the prepositional case, for running text: «в Алматы». */
  cityIn: string;
  /** Display format. `null` until confirmed. */
  phone: string | null;
  /** Digits only with country code — used for wa.me links. `null` until confirmed. */
  whatsapp: string | null;
  instagram: { handle: string; url: string } | null;
  address: string | null;
  /** Short line published by the branch itself, if any. */
  note: string | null;
};

const branches: Branch[] = [
  {
    id: "aktau",
    city: "Актау",
    cityIn: "Актау",
    phone: "+7 701 090 99 19",
    whatsapp: "77010909919",
    instagram: { handle: "kaspi_steklo", url: "https://www.instagram.com/kaspi_steklo/" },
    address: null,
    note: null,
  },
  {
    id: "astana",
    city: "Астана",
    cityIn: "Астане",
    phone: "+7 701 818 08 22",
    whatsapp: "77018180822",
    instagram: { handle: "kaspi_steklo_ast", url: "https://www.instagram.com/kaspi_steklo_ast/" },
    address: null,
    // From the Astana profile bio.
    note: "Бесплатный замер и установка",
  },
  {
    // Added at the client's request. Contacts not provided yet — fill in when confirmed.
    id: "almaty",
    city: "Алматы",
    cityIn: "Алматы",
    phone: null,
    whatsapp: null,
    instagram: null,
    address: null,
    note: null,
  },
];

/** «Актау, Астана и Алматы» */
export function joinRu(items: readonly string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} и ${items[items.length - 1]}`;
}

export const siteConfig = {
  name: "KASPI СТЕКЛО",
  description: `Торгово-производственная компания с собственным производством. Стеклянные перегородки, душевые, перила, витражи и триплекс в ${joinRu(branches.map((b) => b.cityIn))}.`,
  url: "https://example.com", // TODO: production domain

  nav: [
    { label: "Главная", href: "#top" },
    { label: "Продукция", href: "#products" },
    { label: "Калькулятор", href: "#calculator", highlight: true },
    { label: "Услуги", href: "#services" },
    { label: "Производство", href: "#manufacturing" },
    { label: "Проекты", href: "#projects" },
    { label: "О компании", href: "#about" },
    { label: "Контакты", href: "#contact" },
  ] satisfies NavItem[] as NavItem[],

  company: {
    since: "2019",
    ownProduction: true,
    cities: branches.map((b) => b.city),
    /** For running text: «в Актау, Астане и Алматы». */
    citiesIn: joinRu(branches.map((b) => b.cityIn)),
  },

  branches,

  contacts: {
    email: null as string | null,
    workingHours: null as string | null,
    instagram: branches.flatMap((b) => (b.instagram ? [b.instagram] : [])),
  },

  features: {
    /** Measurement & installation — confirmed on the Astana profile ("Бесплатный замер и установка"). */
    installation: true,
  },
} as const;

export function whatsappLink(number: string, message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

export function phoneLink(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
