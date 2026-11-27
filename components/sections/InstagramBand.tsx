import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Navy band linking both city accounts — the brand lives on Instagram
 * (projects, production, reviews), so the site sends people there.
 */
export function InstagramBand() {
  return (
    <section aria-labelledby="instagram-title" className="bg-navy text-white">
      <div className="container-wide grid gap-10 py-20 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-8">
        <Reveal className="lg:col-span-6">
          <Plate>Instagram</Plate>
          <h2 id="instagram-title" className="mt-6 text-headline font-light text-balance">
            Новые проекты и производство — каждый день
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/70">
            Готовые объекты, процесс изготовления, отзывы и порядок работы — в наших аккаунтах.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
          {siteConfig.branches.flatMap((branch) => (branch.instagram ? [{ ...branch, instagram: branch.instagram }] : [])).map((branch) => (
            <a
              key={branch.id}
              href={branch.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border border-white/20 p-6 transition-colors duration-500 hover:border-sun hover:bg-white/5"
            >
              <span>
                <span className="block text-eyebrow text-white/60 uppercase">{branch.city}</span>
                <span className="mt-2 flex items-center gap-2 text-lg font-light">
                  <InstagramIcon className="size-5 text-sun" />@{branch.instagram.handle}
                </span>
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center bg-sun text-navy transition-transform duration-500 ease-architect group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
