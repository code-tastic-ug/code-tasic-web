import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import ContactForm from "./ContactForm";
import { scrollToElement } from "@/utils/scrollUtils";

const CTASection = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="cta"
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
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-white text-primary hover:bg-gray-50 text-lg px-8 py-6 rounded-full shadow-lg border-2 border-white/20 hover:shadow-xl transition-all duration-300">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  {t("contactForm.title")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <ContactForm onClose={() => setIsModalOpen(false)} />
              </DialogContent>
            </Dialog>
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
