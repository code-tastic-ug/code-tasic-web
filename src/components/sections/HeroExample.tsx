import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";

const ROWS = ["item", "stock", "delivery", "offer"] as const;

export default function HeroExample() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-3.5 rounded-2xl border border-brand-line bg-white p-5 shadow-[0_12px_32px_rgba(15,23,42,0.06)] md:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-muted">
            {t("hero.example.label")}
          </span>
          <span className="rounded-full bg-brand-tint px-2.5 py-1 text-xs font-semibold text-brand-deep">
            {t("hero.example.badge")}
          </span>
        </div>

        <div className="rounded-[10px] border border-brand-line bg-brand-bg p-3.5 text-sm leading-relaxed text-brand-text">
          <div className="mb-1 font-semibold text-brand-ink">{t("hero.example.mailFrom")}</div>
          {t("hero.example.mailBody")}
        </div>

        <div className="flex items-center gap-2.5 text-[13px] text-brand-muted">
          <Sparkles className="h-[18px] w-[18px] shrink-0 text-brand-purple" aria-hidden="true" />
          {t("hero.example.step")}
        </div>

        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-[10px] border border-brand-tintLine bg-brand-tint p-3.5 text-sm">
          {ROWS.map((row) => (
            <div key={row} className="contents">
              <dt className="text-brand-muted">{t(`hero.example.rows.${row}.k`)}</dt>
              <dd className="m-0 font-semibold text-brand-ink">{t(`hero.example.rows.${row}.v`)}</dd>
            </div>
          ))}
        </dl>

        <div className="flex gap-2.5">
          <button
            type="button"
            aria-disabled="true"
            className="h-11 flex-1 rounded-lg bg-brand-ink text-sm font-semibold text-white"
          >
            {t("hero.example.approve")}
          </button>
          <button
            type="button"
            aria-disabled="true"
            className="h-11 rounded-lg border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-brand-ink"
          >
            {t("hero.example.edit")}
          </button>
        </div>
      </div>
      <p className="text-center text-[13px] text-brand-muted">{t("hero.example.note")}</p>
    </div>
  );
}
