import { useTranslation } from "react-i18next";
import { Eyebrow, Section, SectionTitle } from "@/components/site/Section";

const SMALL = ["zattoo", "iti"] as const;
const TAGS = ["tag1", "tag2", "tag3"] as const;

const cardClass = "flex flex-col gap-2.5 rounded-2xl border border-[#334155] bg-[#1E293B] p-6 md:p-7";

export default function References() {
  const { t } = useTranslation();

  return (
    <Section id="referenzen" tone="dark">
      <div className="flex flex-col gap-8 md:gap-11">
        <div className="flex max-w-[640px] flex-col gap-3.5">
          <Eyebrow tone="dark">{t("references.eyebrow")}</Eyebrow>
          <SectionTitle className="text-white">{t("references.title")}</SectionTitle>
        </div>

        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <article className={`${cardClass} gap-4 md:p-9`}>
            <span className="text-[13px] font-semibold text-brand-green">{t("references.taleio.kicker")}</span>
            <h3 className="text-2xl font-bold leading-snug text-white md:text-[28px]">
              {t("references.taleio.title")}
            </h3>
            <p className="text-base leading-relaxed text-[#CBD5E1]">{t("references.taleio.text")}</p>
            <ul className="mt-auto flex flex-wrap gap-2.5 pt-2">
              {TAGS.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#475569] px-3 py-1.5 text-[13px] text-[#CBD5E1]"
                >
                  {t(`references.taleio.${tag}`)}
                </li>
              ))}
            </ul>
          </article>

          <div className="flex flex-col gap-6">
            {SMALL.map((key) => (
              <article key={key} className={`${cardClass} flex-1`}>
                <span className="text-[13px] font-semibold text-brand-green">{t(`references.${key}.kicker`)}</span>
                <h3 className="text-xl font-semibold leading-snug text-white">{t(`references.${key}.title`)}</h3>
                <p className="text-[15px] leading-relaxed text-[#CBD5E1]">{t(`references.${key}.text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
