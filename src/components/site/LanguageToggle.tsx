import { useTranslation } from "react-i18next";
import { rememberLanguage } from "@/i18n/detect";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { i18n } = useTranslation();
  const next = i18n.language?.startsWith("de") ? "en" : "de";

  return (
    <button
      type="button"
      onClick={() => {
        rememberLanguage(next);
        i18n.changeLanguage(next);
      }}
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-lg px-2 text-sm font-semibold text-brand-text hover:text-brand-ink ${className}`}
    >
      {next.toUpperCase()}
    </button>
  );
}
