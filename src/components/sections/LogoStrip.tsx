import { useTranslation } from "react-i18next";

// Downsized copies in public/logos; width/height keep the aspect ratio at 28 px height.
const LOGOS = [
  { src: "/logos/zattoo.svg", alt: "Zattoo", width: 101, height: 28 },
  { src: "/logos/sporttotal.png", alt: "sporttotal.tv", width: 28, height: 28 },
  { src: "/logos/iti.svg", alt: "ITI Solutions", width: 34, height: 28 },
  { src: "/logos/taleio.png", alt: "Taleio", width: 36, height: 28 },
  { src: "/logos/piano-rooms.png", alt: "Piano Rooms", width: 118, height: 20 },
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
                width={logo.width}
                height={logo.height}
                className="h-auto w-auto max-h-7 opacity-70 grayscale"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
