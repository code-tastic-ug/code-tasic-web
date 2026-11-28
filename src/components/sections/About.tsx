import { useTranslation } from "react-i18next";
import { Eyebrow, Section, SectionTitle } from "@/components/site/Section";

const POINTS = ["contact", "prices", "data", "honest"] as const;

export default function About({ photoSrc }: { photoSrc?: string }) {
  const { t } = useTranslation();

  return (
    <Section id="ueber">
      <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="flex flex-col gap-4">
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={t("about.name")}
              className="aspect-[4/5] w-full rounded-2xl border border-brand-line bg-brand-bg object-cover object-top"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl border border-dashed border-brand-green bg-brand-tint text-sm font-semibold text-brand-deep">
              {t("about.photoPending")}
            </div>
          )}
          <div className="flex flex-col gap-0.5">
            <span className="text-base font-semibold">{t("about.name")}</span>
            <span className="text-sm text-brand-muted">{t("about.role")}</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Eyebrow>{t("about.eyebrow")}</Eyebrow>
          <SectionTitle>{t("about.title")}</SectionTitle>
          <p className="text-[17px] leading-relaxed text-brand-text">{t("about.text")}</p>
          <dl className="grid gap-5 sm:grid-cols-2 sm:gap-x-8">
            {POINTS.map((key) => (
              <div key={key} className="flex flex-col gap-1.5">
                <dt className="text-base font-semibold">{t(`about.points.${key}.title`)}</dt>
                <dd className="m-0 text-[15px] leading-relaxed text-brand-text">
                  {t(`about.points.${key}.text`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
