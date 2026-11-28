import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";
import LanguageToggle from "./LanguageToggle";
import Wordmark from "./Wordmark";

export default function Footer() {
  const { t } = useTranslation();
  const linkClass = "text-brand-text hover:text-brand-ink";

  return (
    <footer className="border-t border-brand-line bg-white px-5 py-8 md:px-20 md:py-10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 text-sm text-brand-muted md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <Wordmark size="sm" />
          <span className="text-brand-text">{t("nav.tagline")}</span>
          <span>{t("footer.address")}</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/imprint" className={linkClass}>
            {t("footer.imprint")}
          </Link>
          <Link href="/datenschutz" className={linkClass}>
            {t("footer.privacy")}
          </Link>
          {SITE.linkedin && (
            <a href={SITE.linkedin} rel="noopener" className={linkClass}>
              {t("footer.linkedin")}
            </a>
          )}
          <LanguageToggle />
        </div>
      </div>
    </footer>
  );
}
