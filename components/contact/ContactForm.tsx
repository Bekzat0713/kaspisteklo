"use client";

import { ArrowRight, ChevronDown, Loader2 } from "lucide-react";
import { productTitles } from "@/data/products";
import { siteConfig, whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { COMMENT_MAX } from "@/lib/leads";
import { useLeadForm, type FormStatus } from "@/hooks/useLeadForm";
import { Button } from "@/components/ui/Button";
import { FormField } from "./FormField";

const productOptions = [...productTitles, "Другое"];

export function ContactForm() {
  const { values, errors, status, setField, blurField, handleSubmit } = useLeadForm();
  const submitting = status === "submitting";

  return (
    <form noValidate onSubmit={handleSubmit} aria-describedby="form-status" className="relative grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <FormField label="Имя" required error={errors.name}>
        {(props) => (
          <input
            {...props}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            onBlur={() => blurField("name")}
          />
        )}
      </FormField>

      <FormField label="Номер телефона" required error={errors.phone}>
        {(props) => (
          <input
            {...props}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 ___ ___ __ __"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value.replace(/[^\d+()\-\s]/g, ""))}
            onBlur={() => blurField("phone")}
          />
        )}
      </FormField>

      <fieldset className="sm:col-span-2" aria-describedby={errors.city ? "city-error" : undefined}>
        <legend className="text-eyebrow font-medium text-muted uppercase">
          Город
          <span aria-hidden className="ml-1 text-navy">
            *
          </span>
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {siteConfig.branches.map((b) => {
            const checked = values.city === b.id;
            return (
              <label
                key={b.id}
                className={cn(
                  "flex h-12 cursor-pointer items-center justify-center border text-[14px] tracking-[0.04em] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                  checked ? "border-navy bg-navy text-white" : "border-line bg-canvas text-ink hover:border-navy/50",
                )}
              >
                <input
                  type="radio"
                  name="city"
                  value={b.id}
                  checked={checked}
                  onChange={() => setField("city", b.id)}
                  onBlur={() => blurField("city")}
                  className="sr-only"
                />
                {b.city}
              </label>
            );
          })}
        </div>
        <p className="mt-2 min-h-5 text-[13px]">
          {errors.city && (
            <span id="city-error" role="alert" className="text-danger">
              {errors.city}
            </span>
          )}
        </p>
      </fieldset>

      <FormField label="Тип изделия" required error={errors.productType} className="sm:col-span-2">
        {({ className, ...props }) => (
          <div className="relative">
            <select
              {...props}
              name="productType"
              value={values.productType}
              onChange={(e) => setField("productType", e.target.value)}
              onBlur={() => blurField("productType")}
              className={`${className} cursor-pointer pr-8 ${values.productType ? "" : "text-muted/70"}`}
            >
              <option value="" disabled>
                Выберите изделие
              </option>
              {productOptions.map((title) => (
                <option key={title} value={title} className="text-ink">
                  {title}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          </div>
        )}
      </FormField>

      <FormField
        label="Комментарий"
        error={errors.comment}
        className="sm:col-span-2"
        hint={`${values.comment.length} / ${COMMENT_MAX}`}
      >
        {({ className, ...props }) => (
          <textarea
            {...props}
            name="comment"
            rows={3}
            maxLength={COMMENT_MAX + 100}
            placeholder="Размеры, пожелания, сроки"
            value={values.comment}
            onChange={(e) => setField("comment", e.target.value)}
            onBlur={() => blurField("comment")}
            className={`${className} resize-none`}
          />
        )}
      </FormField>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Сайт
          <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => setField("website", e.target.value)} />
        </label>
      </div>

      <div className="flex flex-col gap-6 pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[13px] leading-relaxed text-muted">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
        </p>
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? <Loader2 className="size-4 animate-spin" strokeWidth={1.5} /> : null}
          Отправить заявку
          {!submitting && <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />}
        </Button>
      </div>

      <div id="form-status" aria-live="polite" className="sm:col-span-2">
        <StatusMessage status={status} city={values.city} />
      </div>
    </form>
  );
}

function StatusMessage({ status, city }: { status: FormStatus; city: string }) {
  if (status === "idle" || status === "submitting") return null;

  // Offer the chosen city's WhatsApp, or both if no city was picked.
  // The chosen city's WhatsApp if it has one, otherwise every number we have.
  const withWa = siteConfig.branches.filter((b): b is typeof b & { whatsapp: string } => !!b.whatsapp);
  const chosen = withWa.filter((b) => b.id === city);
  const branches = chosen.length ? chosen : withWa;
  const alternative = (
    <>
      {" "}
      Напишите нам в WhatsApp:{" "}
      {branches.map((b, i) => (
        <span key={b.id}>
          {i > 0 && ", "}
          <a
            href={whatsappLink(b.whatsapp, "Здравствуйте! Хочу обсудить проект.")}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            {b.city} {b.phone}
          </a>
        </span>
      ))}
      .
    </>
  );

  const messages: Record<Exclude<FormStatus, "idle" | "submitting">, { tone: "ok" | "info" | "error"; text: React.ReactNode }> = {
    success: { tone: "ok", text: "Заявка отправлена. Мы свяжемся с вами в ближайшее время." },
    "not-configured": {
      tone: "info",
      text: <>Онлайн-отправка заявок пока не подключена — ваши данные не были отправлены.{alternative}</>,
    },
    network: { tone: "error", text: <>Не удалось отправить заявку: проверьте подключение к интернету и попробуйте снова.{alternative}</> },
    server: { tone: "error", text: <>Не удалось отправить заявку. Попробуйте ещё раз немного позже.{alternative}</> },
  };

  const { tone, text } = messages[status];
  const toneClass = {
    ok: "border-ink text-ink",
    info: "border-navy text-ink",
    error: "border-danger text-danger",
  }[tone];

  return <p className={`border-l-2 py-1 pl-4 text-[15px] leading-relaxed ${toneClass}`}>{text}</p>;
}
