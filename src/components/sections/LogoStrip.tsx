import { useTranslation } from "react-i18next";

const LOGOS = [
  { src: "/zattoo.svg", alt: "Zattoo" },
  { src: "/sporttotal.png", alt: "sporttotal.tv" },
  { src: "/iti.svg", alt: "ITI Solutions" },
  { src: "/taleio.png", alt: "Taleio" },
  { src: "/piano-rooms.png", alt: "Piano Rooms" },
];

export default function LogoStrip() {
  const { t } = useTranslation();

  return (
    <section className="border-b border-brand-line bg-white px-5 py-6 md:px-20 md:py-9">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10">
        <span className="shrink-0 text-[13px] text-brand-muted">{t("logos.title")}</span>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 md:gap-x-10">
          {LOGOS.map((logo) => (
            <li key={logo.src} className="flex items-center">
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="h-6 w-auto max-w-[120px] object-contain opacity-70 grayscale md:h-7"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
