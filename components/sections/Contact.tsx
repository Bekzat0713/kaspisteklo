import { MapPin, Phone } from "lucide-react";
import { phoneLink, siteConfig, whatsappLink, type Branch } from "@/config/site";
import { CONTACT_SECTION_ID } from "@/hooks/useRequestQuote";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Fact } from "@/components/ui/Placeholder";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id={CONTACT_SECTION_ID} aria-labelledby="contact-title" className="py-24 md:py-36">
      <div className="container-wide grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow index="06">Контакты</Eyebrow>
            <h2 id="contact-title" className="mt-6 text-display font-light">
              Обсудим ваш проект?
            </h2>
            <p className="mt-8 max-w-sm text-[17px] leading-relaxed text-muted">
              Расскажите о задаче — мы подберём решение и рассчитаем стоимость изделия по вашим размерам.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-14 border-t border-line">
              {siteConfig.branches.map((branch) => (
                <BranchRow key={branch.id} branch={branch} />
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <div className="border-t-4 border-sun bg-stone p-6 sm:p-10 md:p-14">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** One city per row: plate, phone + address, quick actions. Missing data shows as «уточняется». */
function BranchRow({ branch }: { branch: Branch }) {
  return (
    <li className="grid gap-4 border-b border-line py-6 sm:grid-cols-[6.5rem_1fr_auto] sm:items-start">
      <h3>
        <Plate>{branch.city}</Plate>
      </h3>

      <div>
        {branch.phone ? (
          <a
            href={phoneLink(branch.phone)}
            className="inline-flex items-center gap-2 text-xl font-light tracking-tight text-ink tabular-nums transition-colors hover:text-navy"
          >
            <Phone className="size-4 text-navy" strokeWidth={1.5} aria-hidden />
            {branch.phone}
          </a>
        ) : (
          <p className="flex items-center gap-2 text-[15px]">
            <Phone className="size-4 text-navy" strokeWidth={1.5} aria-hidden />
            <Fact value={null} hint="Телефон уточняется" />
          </p>
        )}
        <p className="mt-2 flex items-start gap-2 text-[14px] text-muted">
          <MapPin className="mt-0.5 size-4 shrink-0 text-navy" strokeWidth={1.5} aria-hidden />
          <Fact value={branch.address} hint="Адрес уточняется" />
        </p>
        {branch.note && <p className="mt-2 text-[14px] font-medium text-navy">{branch.note}</p>}
      </div>

      <div className="flex gap-2">
        {branch.whatsapp && (
          <a
            href={whatsappLink(branch.whatsapp, "Здравствуйте! Хочу обсудить проект.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${branch.city}`}
            className="inline-flex h-11 items-center gap-2 bg-navy px-4 text-[12px] font-medium tracking-[0.08em] text-white uppercase transition-colors duration-500 hover:bg-navy-deep"
          >
            <WhatsAppIcon className="size-4" />
            <span className="sm:hidden xl:inline">WhatsApp</span>
          </a>
        )}
        {branch.instagram && (
          <a
            href={branch.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram @${branch.instagram.handle}`}
            className="inline-flex size-11 items-center justify-center border border-line text-navy transition-colors hover:border-navy"
          >
            <InstagramIcon className="size-5" />
          </a>
        )}
      </div>
    </li>
  );
}
