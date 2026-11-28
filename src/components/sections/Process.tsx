import { useTranslation } from "react-i18next";
import { Eyebrow, Section, SectionTitle } from "@/components/site/Section";

const STEPS = ["talk", "analysis", "pilot", "rollout"] as const;

export default function Process() {
  const { t } = useTranslation();

  return (
    <Section id="vorgehen">
      <div className="flex flex-col gap-8 md:gap-11">
        <div className="flex max-w-[640px] flex-col gap-3.5">
          <Eyebrow>{t("process.eyebrow")}</Eyebrow>
          <SectionTitle>{t("process.title")}</SectionTitle>
        </div>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((key) => (
            <li key={key} className="flex flex-col gap-3 border-t-[3px] border-brand-green pt-5">
              <span className="font-heading text-sm font-semibold text-brand-muted">
                {t(`process.steps.${key}.label`)}
              </span>
              <h3 className="text-xl font-semibold">{t(`process.steps.${key}.title`)}</h3>
              <p className="text-[15px] leading-relaxed text-brand-text">{t(`process.steps.${key}.text`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
