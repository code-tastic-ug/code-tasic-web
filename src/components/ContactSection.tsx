
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-medium mb-6">
          {t("contact.title")}
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          {t("contact.description")}
        </p>
        <a href="mailto:martina@codetastic.io" className="inline-block">
          <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6">
            {t("contact.button")}
          </Button>
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
