import { joinRu, siteConfig } from "@/config/site";
import { images } from "@/config/media";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

/** Facts published on the company's Instagram profiles — nothing invented. */
const facts = [
  { label: "На рынке", value: `С ${siteConfig.company.since} года` },
  { label: "Производство", value: "Собственное" },
  { label: "Города", value: joinRu(siteConfig.company.cities) },
  { label: "Стекло", value: "Калёное 8–10 мм, триплекс" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-stone py-24 md:py-36">
      <div className="container-wide grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="group lg:col-span-6">
          <Media
            image={images.about.main}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/5] lg:aspect-[5/6]"
          />
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <Reveal>
            <Eyebrow index="02">О компании</Eyebrow>
            <h2 id="about-title" className="mt-6 text-headline font-light text-balance">
              Стекло как часть архитектуры
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 space-y-5 text-[17px] leading-relaxed text-muted">
            <p>
              <span className="text-ink">KASPI СТЕКЛО</span> — торгово-производственная компания с собственным производством. Работаем
              в {siteConfig.company.citiesIn} с {siteConfig.company.since} года.
            </p>
            <p>
              Изготавливаем по индивидуальным размерам стеклянные перегородки для офиса и дома, душевые, перила и ограждения, витражные
              окна и изделия из триплекса.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-14 grid grid-cols-2 border-t border-line">
              {facts.map((fact, i) => (
                <div key={fact.label} className={`border-b border-line py-6 ${i % 2 === 0 ? "pr-6" : "border-l pl-6"}`}>
                  <dt className="flex items-baseline gap-3 text-eyebrow text-muted uppercase">
                    <span className="text-navy tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {fact.label}
                  </dt>
                  <dd className="mt-3 text-xl font-light tracking-tight text-ink md:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
