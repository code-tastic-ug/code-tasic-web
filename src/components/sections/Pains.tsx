import { useTranslation } from "react-i18next";
import { BookOpen, Clock, FileText, type LucideIcon } from "lucide-react";
import { Section, SectionTitle } from "@/components/site/Section";

const ITEMS: { key: "manual" | "knowledge" | "ai"; Icon: LucideIcon }[] = [
  { key: "manual", Icon: FileText },
  { key: "knowledge", Icon: BookOpen },
  { key: "ai", Icon: Clock },
];

export default function Pains() {
  const { t } = useTranslation();

  return (
    <Section>
      <div className="flex flex-col gap-8 md:gap-10">
        <div className="flex max-w-[680px] flex-col gap-3.5">
          <SectionTitle>{t("pains.title")}</SectionTitle>
          <p className="text-[17px] leading-relaxed text-brand-text">{t("pains.intro")}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {ITEMS.map(({ key, Icon }) => (
            <div key={key} className="flex flex-col gap-3 rounded-[14px] border border-brand-line p-7">
              <Icon className="h-7 w-7 text-brand-deep" aria-hidden="true" />
              <h3 className="text-[19px] font-semibold leading-snug">{t(`pains.items.${key}.title`)}</h3>
              <p className="text-[15px] leading-relaxed text-brand-text">{t(`pains.items.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
