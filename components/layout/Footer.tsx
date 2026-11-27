import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { phoneLink, siteConfig, whatsappLink } from "@/config/site";
import { products } from "@/data/products";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Fact } from "@/components/ui/Placeholder";
import { Plate } from "@/components/ui/Plate";
import { Logo } from "./Logo";

/** Navy footer — mirrors the brand's highlight covers (navy ground, yellow plates). */
export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-wide pt-20 pb-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo tone="light" />
            <p className="mt-7 max-w-xs text-[15px] leading-relaxed text-white/70">
              Торгово-производственная компания. На рынке с {siteConfig.company.since} года, собственное производство.
            </p>
          </div>

          <FooterColumn title="Навигация" className="lg:col-span-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Продукция" className="lg:col-span-2">
            {products.map((p) => (
              <li key={p.id}>
                <FooterLink href="#products">{p.title}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
            {siteConfig.branches.map((branch) => (
              <FooterColumn key={branch.id} title={branch.city}>
                <li>
                  {branch.phone ? (
                    <a href={phoneLink(branch.phone)} className="text-[15px] text-white tabular-nums transition-colors hover:text-sun">
                      {branch.phone}
                    </a>
                  ) : (
                    <Fact value={null} hint="Телефон — уточняется" tone="light" className="text-[15px]" />
                  )}
                </li>
                {branch.whatsapp && (
                  <li>
                    <a
                      href={whatsappLink(branch.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[15px] text-white/80 transition-colors hover:text-sun"
                    >
                      <WhatsAppIcon className="size-4" />
                      WhatsApp
                    </a>
                  </li>
                )}
                {branch.instagram && (
                  <li>
                    <a
                      href={branch.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[14px] whitespace-nowrap text-white/80 transition-colors hover:text-sun"
                    >
                      <InstagramIcon className="size-4 shrink-0" />@{branch.instagram.handle}
                    </a>
                  </li>
                )}
                <li className="text-[15px]">
                  <Fact value={branch.address} hint="Адрес — уточняется" tone="light" />
                </li>
              </FooterColumn>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-white/15 pt-8 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Все права защищены.</p>
          <Link href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-sun">
            Наверх
            <ArrowUp className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3>
        <Plate>{title}</Plate>
      </h3>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-[15px] text-white/80 transition-colors duration-300 hover:text-sun">
      {children}
    </Link>
  );
}
