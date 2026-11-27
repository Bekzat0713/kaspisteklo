import { images, type MediaImage } from "@/config/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { Plate } from "@/components/ui/Plate";
import { GlassTechnologySection } from "@/components/GlassTechnologySection";

/**
 * Production capabilities. "Технологии" lists only operations already
 * published in the Services section. The equipment list stays empty until the
 * company provides verified information — fill it in here.
 */
const capabilities = [
  {
    title: "Технологии обработки",
    items: ["Резка стекла по размерам", "Закалка стекла", "Шлифовка и полировка кромки", "Сверление отверстий и вырезы под фурнитуру"],
  },
];

function Photo({ image, caption, className, sizes }: { image: MediaImage; caption: string; className?: string; sizes: string }) {
  return (
    <figure className={`group relative ${className ?? ""}`}>
      <Media image={image} sizes={sizes} className="h-full w-full" />
      <figcaption className="pointer-events-none absolute bottom-3 left-3 bg-canvas/85 px-3 py-1.5 text-eyebrow text-ink uppercase backdrop-blur-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

const workflow = [
  { title: "Заявка", text: "Вы оставляете заявку в WhatsApp или на сайте." },
  { title: "Замер", text: "Выезжаем на объект и снимаем точные размеры." },
  { title: "Расчёт", text: "Подбираем стекло и фурнитуру, согласуем стоимость." },
  { title: "Изготовление", text: "Изделие проходит раскрой и обработку на нашем производстве." },
  { title: "Установка", text: "Монтируем изделие на объекте." },
];

export function Manufacturing() {
  return (
    <section id="manufacturing" aria-labelledby="manufacturing-title" className="border-t border-line py-24 md:py-36">
      <div className="container-wide">
        <SectionHeading
          id="manufacturing-title"
          index="04"
          eyebrow="Производство"
          title="Точность, которую видно в каждой кромке"
          intro="Собственная обработка стекла позволяет контролировать качество на каждом этапе — от раскроя до финишной полировки."
        />
      </div>

      {/* Fullscreen, scroll-pinned 3D glass reveal — full bleed, outside the container */}
      <div className="mt-12 md:mt-16">
        <GlassTechnologySection />
      </div>

      <div className="container-wide">
        <Reveal className="mt-16 md:mt-24">
          <div className="grid gap-4 md:grid-cols-12">
            <Photo
              image={images.manufacturing.cutting}
              caption="Резка стекла"
              sizes="(min-width: 768px) 60vw, 100vw"
              className="aspect-[16/10] md:col-span-8 md:aspect-auto md:min-h-[30rem]"
            />
            <div className="grid gap-4 md:col-span-4">
              <Photo image={images.manufacturing.equipment} caption="Оборудование" sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[16/10] md:aspect-auto" />
              <Photo image={images.manufacturing.sheets} caption="Листовое стекло" sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[16/10] md:aspect-auto" />
            </div>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-12 md:grid-cols-2 lg:mt-28">
          {capabilities.map((block, i) => (
            <Reveal key={block.title} delay={i * 0.08} className="border-t border-ink/80 pt-6">
              <h3 className="text-xl font-light tracking-tight">{block.title}</h3>
              <ul className="mt-6 space-y-3 text-[15px] text-muted">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 lg:mt-28">
          <Reveal>
            <h3>
              <Plate>Порядок работы</Plate>
            </h3>
          </Reveal>
          <ol className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, i) => (
              <li key={step.title} className="bg-canvas">
                <Reveal delay={i * 0.06} className="flex h-full flex-col p-6 lg:min-h-56">
                  <span className="text-[2.5rem] leading-none font-extralight text-navy tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-auto pt-10 text-lg font-light tracking-tight">{step.title}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{step.text}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
