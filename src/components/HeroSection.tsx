
import React from "react";
import { Computer, Code, LineChart, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { scrollToElement } from "@/utils/scrollUtils";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center bg-gradient-to-br from-white via-gray-50 to-green-50 pt-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-gray-900">{t('hero.slide1.title')}</span>
              <br />
              <span className="text-primary">{t('hero.slide1.highlightedTitle')}</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              {t('hero.slide1.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6 rounded-full"
                onClick={() => scrollToElement('contact')}
              >
                {t('hero.slide1.primaryButton')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                className="text-lg px-8 py-6 rounded-full border-2"
                onClick={() => scrollToElement('contact')}
              >
                {t('hero.slide1.secondaryButton')}
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">Projekte Abgeschlossen</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">99%</div>
              <div className="text-gray-600">Kundenzufriedenheit</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Support Verfügbar</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
