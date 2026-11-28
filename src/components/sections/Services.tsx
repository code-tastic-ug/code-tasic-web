import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { Eyebrow, Section, SectionTitle } from "@/components/site/Section";

const PACKAGES = [
  { key: "analysis", href: "#kontakt" },
  { key: "assistants", href: "#referenzen" },
  { key: "software", href: "#referenzen" },
  { key: "operations", href: "#kontakt" },
] as const;

const POINTS = ["p1", "p2", "p3"] as const;

export default function Services() {
  const { t } = useTranslation();

  return (
    <Section id="leistungen" tone="light">
      <div className="flex flex-col gap-8 md:gap-11">
        <div className="flex max-w-[640px] flex-col gap-3.5">
          <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          <SectionTitle>{t("services.title")}</SectionTitle>
          <p className="text-[17px] leading-relaxed text-brand-text">{t("services.intro")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PACKAGES.map(({ key, href }) => (
            <article
              key={key}
              className="flex flex-col gap-4 rounded-2xl border border-brand-line bg-white p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-brand-tint px-3 py-1 text-[13px] font-semibold text-brand-deep">
                  {t(`services.items.${key}.badge`)}
                </span>
                <span className="text-[13px] text-brand-muted">{t(`services.items.${key}.duration`)}</span>
              </div>
              <h3 className="text-[22px] font-bold leading-snug md:text-2xl">{t(`services.items.${key}.title`)}</h3>
              <p className="text-[15px] leading-relaxed text-brand-text">{t(`services.items.${key}.text`)}</p>
              <ul className="flex flex-col gap-2 text-[15px] text-brand-ink">
                {POINTS.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" strokeWidth={2.5} aria-hidden="true" />
                    <span>{t(`services.items.${key}.${p}`)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                <span className="text-[15px] font-semibold">{t(`services.items.${key}.price`)}</span>
                <a href={href} className="text-[15px] font-semibold text-brand-deep hover:text-brand-ink">
                  {t(`services.items.${key}.link`)}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
