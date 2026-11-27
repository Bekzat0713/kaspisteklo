"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { projectFilters, projects, type Project } from "@/data/projects";
import { useGalleryStore, type GalleryFilter } from "@/store/galleryStore";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

const tileSpan: Record<Project["size"], string> = {
  large: "md:col-span-2 lg:col-span-7 lg:row-span-2",
  tall: "lg:col-span-5 lg:row-span-2",
  wide: "md:col-span-2 lg:col-span-7",
  regular: "lg:col-span-5",
};

const filteredSpan = "lg:col-span-6 lg:row-span-2";

const filterLabel = Object.fromEntries(projectFilters.map((f) => [f.id, f.label])) as Record<GalleryFilter, string>;

export function Projects() {
  const filter = useGalleryStore((s) => s.filter);
  const setFilter = useGalleryStore((s) => s.setFilter);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-stone py-24 md:py-36">
      <div className="container-wide">
        <SectionHeading
          id="projects-title"
          index="05"
          eyebrow="Проекты"
          title="Пространства, в которых работает стекло"
        />

        <Reveal className="mt-14 md:mt-20">
          <div role="group" aria-label="Фильтр проектов" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            <LayoutGroup id="project-filters">
              {projectFilters.map((f) => {
                const active = f.id === filter;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      "relative h-11 shrink-0 px-5 text-[13px] tracking-[0.04em] whitespace-nowrap transition-colors duration-500",
                      active ? "text-canvas" : "text-muted hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 bg-ink"
                        transition={{ duration: 0.6, ease }}
                      />
                    )}
                    {!active && <span aria-hidden className="absolute inset-0 border border-line" />}
                    <span className="relative">{f.label}</span>
                  </button>
                );
              })}
            </LayoutGroup>
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {filterLabel[filter]}: {visible.length}
        </p>

        <motion.ul layout className="mt-10 grid grid-flow-dense auto-rows-[20rem] gap-4 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[18rem]">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease }}
                className={cn("group relative", filter === "all" ? tileSpan[project.size] : filteredSpan)}
              >
                <Media
                  image={project.image}
                  sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
                  className="h-full w-full"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-4 bg-canvas/90 px-5 py-4 backdrop-blur-md transition-[transform,opacity] duration-700 ease-architect lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                  <div>
                    <p className="text-eyebrow text-navy uppercase">
                      {filterLabel[project.category]}
                    </p>
                    <h3 className="mt-1.5 text-lg font-light tracking-tight">{project.title}</h3>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
