import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const CTASection = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-r from-primary to-primary-dark"
    >
      <div className="container mx-auto px-4">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("cta.title")}
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            {t("cta.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="mailto:martina@codetastic.io" className="inline-block">
              <Button className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6 rounded-full">
                <Mail className="mr-2 h-5 w-5" />
                {t("cta.buttons.startToday")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">
                {t("cta.features.consultation.value")}
              </div>
              <div className="opacity-90">
                {t("cta.features.consultation.label")}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">
                {t("cta.features.response.value")}
              </div>
              <div className="opacity-90">
                {t("cta.features.response.label")}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">
                {t("cta.features.guarantee.value")}
              </div>
              <div className="opacity-90">
                {t("cta.features.guarantee.label")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
