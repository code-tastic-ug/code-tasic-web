import { useTranslation } from "react-i18next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Eyebrow, Section, SectionTitle } from "@/components/site/Section";
import { SITE } from "@/lib/site";

export default function Contact() {
  const { t } = useTranslation();
  const rowClass = "flex items-center gap-2.5 text-[15px] text-brand-ink";
  const iconClass = "h-[18px] w-[18px] shrink-0 text-brand-deep";

  return (
    <Section id="kontakt">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>{t("contact.eyebrow")}</Eyebrow>
          <SectionTitle>{t("contact.title")}</SectionTitle>
          <p className="text-[17px] leading-relaxed text-brand-text">{t("contact.text")}</p>
          <ul className="flex flex-col gap-2.5">
            <li className={rowClass}>
              <Phone className={iconClass} aria-hidden="true" />
              <a href={SITE.phoneHref} className="text-brand-ink hover:text-brand-deep">
                {t("contact.phone")}
              </a>
            </li>
            <li className={rowClass}>
              <Mail className={iconClass} aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className="text-brand-ink hover:text-brand-deep">
                {t("contact.email")}
              </a>
            </li>
            <li className={rowClass}>
              <MapPin className={iconClass} aria-hidden="true" />
              <span>{t("contact.location")}</span>
            </li>
          </ul>
          <a
            href={SITE.phoneHref}
            className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white text-base font-semibold text-brand-ink md:hidden"
          >
            {t("contact.callButton")}
          </a>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
