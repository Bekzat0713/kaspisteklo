"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HeroVideo } from "@/components/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Plate } from "@/components/ui/Plate";

const ease = [0.22, 1, 0.36, 1] as const;
const headline = ["Пространство", "начинается", "со стекла"];

export function Hero() {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-(--hero-video-bg) pt-(--header-height)"
    >
      {/* Soft hand-off from the hero ground to the page canvas */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-canvas" />

      <div className="container-wide relative grid min-h-[calc(100svh-var(--header-height))] grid-cols-1 content-center gap-y-8 py-10 lg:grid-cols-12 lg:gap-x-8 lg:py-16">
        {/* Heading */}
        <div className="lg:col-span-6 lg:row-start-1 lg:self-end">
          <motion.p {...rise(0.1)}>
            <Plate>Стеклянные решения для современных пространств</Plate>
          </motion.p>

          <h1 id="hero-title" className="mt-8 text-display font-light text-ink">
            {headline.map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.3, delay: 0.2 + i * 0.12, ease }}
                >
                  {i === 2 ? (
                    <>
                      со{" "}
                      <em className="relative isolate font-light text-navy not-italic">
                        <span aria-hidden className="absolute inset-x-[-0.06em] bottom-[0.1em] -z-10 h-[0.36em] bg-sun" />
                        стекла
                      </em>
                    </>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Video — right column on desktop, between headline and CTA on mobile */}
        <motion.div
          className="-mx-5 aspect-video md:-mx-10 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:-mr-10 lg:aspect-auto lg:h-[min(76svh,860px)] xl:-mr-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.4, ease }}
        >
          <HeroVideo className="h-full w-full" />
        </motion.div>

        {/* Body & CTAs */}
        <div className="lg:col-span-6 lg:row-start-2 lg:self-start">
          <motion.p {...rise(0.6)} className="max-w-md text-[17px] leading-relaxed text-muted">
            Изготовление и обработка стеклянных изделий по&nbsp;индивидуальным размерам. Современные решения для дома и&nbsp;бизнеса.
          </motion.p>

          <motion.div {...rise(0.75)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#calculator">
              Рассчитать стоимость
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink href="#projects" variant="secondary">
              Наши проекты
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#products"
        aria-label="Прокрутить к продукции"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] tracking-[0.3em] text-muted uppercase transition-colors hover:text-ink lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <ArrowDown className="size-4 animate-bounce [animation-duration:2.4s] motion-reduce:animate-none" strokeWidth={1} />
      </motion.a>
    </section>
  );
}
