import { useTranslation } from "react-i18next";
import { Eyebrow, Section, SectionTitle } from "@/components/site/Section";

const ITEMS = ["data", "cost", "it", "speed"] as const;

export default function Faq() {
  const { t } = useTranslation();

  return (
    <Section tone="light">
      <div className="grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div className="flex flex-col gap-3.5">
          <Eyebrow>{t("faq.eyebrow")}</Eyebrow>
          <SectionTitle className="md:text-[34px]">{t("faq.title")}</SectionTitle>
        </div>
        <div className="flex flex-col border-b border-brand-line">
          {ITEMS.map((key) => (
            <div key={key} className="flex flex-col gap-2 border-t border-brand-line py-5">
              <h3 className="text-lg font-semibold">{t(`faq.items.${key}.q`)}</h3>
              <p className="text-[15px] leading-relaxed text-brand-text">{t(`faq.items.${key}.a`)}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
