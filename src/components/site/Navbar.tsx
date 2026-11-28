import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import Wordmark from "./Wordmark";

const LINKS = [
  ["leistungen", "/#leistungen"],
  ["vorgehen", "/#vorgehen"],
  ["referenzen", "/#referenzen"],
  ["ueber", "/#ueber"],
] as const;

const ctaClass =
  "inline-flex items-center justify-center rounded-[10px] bg-brand-green font-semibold text-brand-ink hover:bg-primary-dark";

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white">
      <nav
        aria-label="Hauptnavigation"
        className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-3 px-5 lg:h-[76px] lg:gap-8 lg:px-20"
      >
        <Link href="/" className="flex min-w-0 items-baseline gap-2.5 no-underline">
          <Wordmark />
          <span className="hidden whitespace-nowrap text-[13px] text-brand-muted xl:inline">
            {t("nav.tagline")}
          </span>
        </Link>

        <div className="hidden shrink-0 items-center gap-6 whitespace-nowrap text-[15px] font-medium lg:flex xl:gap-8">
          {LINKS.map(([key, href]) => (
            <Link key={key} href={href} className="text-brand-ink hover:text-brand-deep">
              {t(`nav.${key}`)}
            </Link>
          ))}
          <LanguageToggle />
          <Link href="/#kontakt" className={`${ctaClass} h-12 px-5`}>
            {t("nav.cta")}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link href="/#kontakt" className={`${ctaClass} hidden h-11 px-3 text-sm min-[340px]:inline-flex`}>
            {t("nav.ctaShort")}
          </Link>
          <button
            type="button"
            aria-label={open ? t("nav.menuClose") : t("nav.menuOpen")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-brand-line bg-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-brand-line bg-white lg:hidden">
          <div className="mx-auto flex max-w-[1120px] flex-col px-5 py-3">
            {LINKS.map(([key, href]) => (
              <Link
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center text-base font-medium text-brand-ink"
              >
                {t(`nav.${key}`)}
              </Link>
            ))}
            <div className="flex items-center justify-between border-t border-brand-line pt-3">
              <Link
                href="/#kontakt"
                onClick={() => setOpen(false)}
                className={`${ctaClass} h-12 flex-1 px-5`}
              >
                {t("nav.cta")}
              </Link>
              <LanguageToggle className="ml-3" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
