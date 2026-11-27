"use client";

import { useEffect, useState, type ReactNode } from "react";
import { siteConfig, whatsappLink } from "@/config/site";
import {
  GLASS_TYPES,
  PRODUCT_OPTIONS,
  SIZE_LIMITS,
  THICKNESSES,
  describe,
  summaryText,
  whatsappMessage,
  type Config,
} from "@/lib/configurator";
import { CALCULATOR_ID, useConfigurator } from "@/hooks/useConfigurator";
import { CONTACT_SECTION_ID } from "@/hooks/useRequestQuote";
import { useLeadStore } from "@/store/leadStore";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";
import { ConfiguratorPreview } from "./ConfiguratorPreview";


/**
 * "Соберите своё изделие" — pick product, size, glass, thickness and city,
 * see a to-scale drawing, then send the spec to WhatsApp or the request form.
 * No price is shown: the company hasn't published a price list.
 */
export function Configurator() {
  const { config, update } = useConfigurator();
  const setDraft = useLeadStore((s) => s.setDraft);
  const branch = siteConfig.branches.find((b) => b.id === config.city) ?? siteConfig.branches[0]!;
  const d = describe(config);

  const toForm = () => {
    setDraft({ productType: d.product, comment: summaryText(config), city: config.city });
    document.getElementById(CONTACT_SECTION_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id={CALCULATOR_ID} aria-labelledby="calc-title" className="border-t border-line py-24 md:py-36">
      {/*
        Phones: heading → drawing (sticks under the header while you pick options) → options → summary.
        Desktop: options on the left, drawing + summary as one sticky card on the right.
      */}
      <div className="container-wide grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <Reveal className="lg:col-span-5 lg:row-start-1">
          <Plate>Калькулятор</Plate>
          <h2 id="calc-title" className="mt-6 text-headline font-light text-balance">
            Соберите своё изделие
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
            Выберите изделие, размеры и стекло — схема обновится сразу. Отправьте параметры, и мы рассчитаем стоимость.
          </p>
        </Reveal>

        {/* Right card (desktop): drawing + summary, sticky. On phones only the summary shows, after the options. */}
        <div className="order-last lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]">
            <div className="hidden border-t-4 border-sun bg-white px-8 pt-8 lg:block">
              <ConfiguratorPreview config={config} />
            </div>

            <div className="border-t-4 border-sun bg-white p-5 sm:p-8 lg:border-t-0 lg:pt-6">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-4">
                <Summary term="Изделие" value={d.product} />
                <Summary term="Размер" value={d.size} />
                <Summary term="Площадь" value={d.area} />
                <Summary term="Стекло" value={d.glass} />
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {branch.whatsapp ? (
                  <>
                    <a
                      href={whatsappLink(branch.whatsapp, whatsappMessage(config, branch.city))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-13 items-center justify-center gap-2.5 bg-navy px-6 text-[13px] font-medium tracking-[0.08em] whitespace-nowrap text-white uppercase transition-colors duration-500 hover:bg-navy-deep sm:flex-1"
                    >
                      <WhatsAppIcon className="size-4" />
                      Отправить в WhatsApp · {branch.city}
                    </a>
                    <button
                      type="button"
                      onClick={toForm}
                      className="inline-flex h-13 items-center justify-center border border-navy px-6 text-[13px] font-medium tracking-[0.08em] whitespace-nowrap text-navy uppercase transition-colors duration-500 hover:bg-navy hover:text-white"
                    >
                      Оставить заявку
                    </button>
                  </>
                ) : (
                  // No confirmed WhatsApp for this city yet — the request form is the way in.
                  <button
                    type="button"
                    onClick={toForm}
                    className="inline-flex h-13 flex-1 items-center justify-center bg-navy px-6 text-[13px] font-medium tracking-[0.08em] whitespace-nowrap text-white uppercase transition-colors duration-500 hover:bg-navy-deep"
                  >
                    Оставить заявку · {branch.city}
                  </button>
                )}
              </div>
              <p className="mt-4 text-[12px] leading-relaxed text-muted">
                Стоимость зависит от фурнитуры, обработки кромки и монтажа — точный расчёт пришлём после уточнения деталей.
              </p>
            </div>
          </div>
        </div>

        {/* Options. On phones a copy of the drawing sticks above them while you choose. */}
        <div className="lg:contents">
          <div className="sticky top-[calc(var(--header-height)+0.5rem)] z-10 -mx-5 mb-8 border-t-4 border-sun bg-white px-5 py-3 shadow-[0_10px_24px_-18px_rgb(0_0_0/0.35)] md:mx-0 lg:hidden">
            <ConfiguratorPreview config={config} />
          </div>
        <div className="space-y-9 lg:col-span-5 lg:row-start-2 lg:mt-2">
          <Group legend="Изделие">
            <div className="grid grid-cols-2 gap-2">
              {PRODUCT_OPTIONS.map((p) => (
                <Choice key={p.id} active={config.productId === p.id} onClick={() => update("productId", p.id)}>
                  {p.title}
                </Choice>
              ))}
            </div>
          </Group>

          <Group legend="Размеры, мм">
            <div className="grid gap-5 sm:grid-cols-2">
              <SizeField label="Ширина" value={config.width} onChange={(v) => update("width", v)} />
              <SizeField label="Высота" value={config.height} onChange={(v) => update("height", v)} />
            </div>
          </Group>

          <Group legend="Стекло">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GLASS_TYPES.map((g) => (
                <Choice key={g.id} active={config.glass === g.id} onClick={() => update("glass", g.id)}>
                  {g.label}
                </Choice>
              ))}
            </div>
          </Group>

          <Group legend="Толщина">
            <div className="grid grid-cols-2 gap-2 sm:max-w-[50%]">
              {THICKNESSES.map((t) => (
                <Choice key={t} active={config.thickness === t} onClick={() => update("thickness", t)}>
                  {t} мм
                </Choice>
              ))}
            </div>
          </Group>
          <Group legend="Город">
            <div className="grid grid-cols-3 gap-2">
              {siteConfig.branches.map((b) => (
                <Choice key={b.id} active={config.city === b.id} onClick={() => update("city", b.id)}>
                  {b.city}
                </Choice>
              ))}
            </div>
          </Group>
        </div>
        </div>
      </div>
    </section>
  );
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="text-eyebrow font-medium text-muted uppercase">{legend}</legend>
      <div className="mt-3">{children}</div>
    </fieldset>
  );
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-11 border px-3 py-2 text-left text-[14px] leading-snug transition-colors duration-300",
        active ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy/50",
      )}
    >
      {children}
    </button>
  );
}

function SizeField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const id = `size-${label}`;
  // Free typing; the value is committed live when in range, clamped on blur / Enter.
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  const commit = () => {
    const n = Number(text);
    onChange(Number.isFinite(n) && text.trim() !== "" ? n : value);
  };
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[14px] text-ink">
          {label}
        </label>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={SIZE_LIMITS.min}
          max={SIZE_LIMITS.max}
          step={SIZE_LIMITS.step}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const n = Number(e.target.value);
            if (n >= SIZE_LIMITS.min && n <= SIZE_LIMITS.max) onChange(n);
          }}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
          className="w-24 border-b border-line bg-transparent py-1 text-right text-[17px] text-ink tabular-nums focus:border-navy focus:outline-none"
        />
      </div>
      <input
        type="range"
        aria-label={`${label}, мм`}
        min={SIZE_LIMITS.min}
        max={SIZE_LIMITS.max}
        step={SIZE_LIMITS.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-navy"
      />
    </div>
  );
}

function Summary({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-eyebrow text-muted uppercase">{term}</dt>
      <dd className="mt-1.5 text-[15px] leading-snug text-ink">{value}</dd>
    </div>
  );
}

export type { Config };
