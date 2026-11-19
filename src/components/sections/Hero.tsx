import { useTranslation } from "react-i18next";
import { ArrowRight, Check } from "lucide-react";
import HeroExample from "./HeroExample";

const CHECKS = ["fixedPrice", "gdpr", "region"] as const;

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="bg-brand-bg px-5 pb-10 pt-10 text-brand-ink md:px-20 md:pb-[72px] md:pt-[88px]">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="flex flex-col gap-5 md:gap-6">
          <div className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-deep">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
            {t("hero.eyebrow")}
          </div>

          <h1 className="text-[40px] font-bold leading-[1.08] md:text-[58px] md:leading-[1.05]">
            {t("hero.titleStart")}{" "}
            <span className="text-brand-deep">{t("hero.titleHighlight")}</span>
          </h1>

          <p className="max-w-[560px] text-[17px] leading-relaxed text-brand-text md:text-[19px]">
            {t("hero.text")}
          </p>

          <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#kontakt"
              className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-brand-green px-6 text-base font-semibold text-brand-ink hover:bg-primary-dark"
            >
              {t("hero.primary")}
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href="#vorgehen"
              className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white px-6 text-base font-semibold text-brand-ink hover:border-brand-ink"
            >
              {t("hero.secondary")}
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-brand-text">
            {CHECKS.map((key) => (
              <li key={key} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brand-deep" strokeWidth={2.5} aria-hidden="true" />
                {t(`hero.checks.${key}`)}
              </li>
            ))}
          </ul>
        </div>

        <HeroExample />
      </div>
    </section>
  );
}
