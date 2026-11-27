import { ArrowUpRight, Wrench } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { services as baseServices, type Service } from "@/data/services";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const installation: Service = {
  title: "Замер и установка",
  description: "Выезд на замер и монтаж изделий на объекте. В Астане — бесплатно.",
  icon: Wrench,
};

// Installation is published only after the company confirms it.
const services = siteConfig.features.installation ? [...baseServices, installation] : baseServices;

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 md:py-36">
      <div className="container-wide grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
            <Eyebrow index="03">Услуги</Eyebrow>
            <h2 id="services-title" className="mt-6 text-headline font-light text-balance">
              Полный цикл работы со&nbsp;стеклом
            </h2>
            <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-muted">
              От раскроя листа до готового изделия — каждая операция выполняется под конкретный заказ.
            </p>
          </div>
        </Reveal>

        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {services.map((service, i) => (
            <li key={service.title}>
              <Reveal delay={i * 0.05}>
                <Link
                  href="#contact"
                  className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-6 border-b border-line py-8 transition-colors duration-500 md:gap-x-10 md:py-10"
                >
                  <span
                    aria-hidden
                    className="absolute bottom-[-1px] left-0 h-0.5 w-full origin-left scale-x-0 bg-sun transition-transform duration-700 ease-architect group-hover:scale-x-100"
                  />
                  <span className="flex size-12 items-center justify-center border border-line text-ink transition-colors duration-500 group-hover:border-navy group-hover:text-navy">
                    <service.icon className="size-5" strokeWidth={1.25} aria-hidden />
                  </span>
                  <span>
                    <span className="flex items-baseline gap-4">
                      <span className="text-eyebrow text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-xl font-light tracking-tight md:text-2xl">{service.title}</span>
                    </span>
                    <span className="mt-3 block max-w-lg text-[15px] leading-relaxed text-muted">{service.description}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-5 text-muted transition-all duration-500 ease-architect group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-navy"
                    strokeWidth={1.25}
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
