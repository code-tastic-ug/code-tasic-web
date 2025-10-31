import React from "react";
import { Computer, Code, LineChart, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { scrollToElement } from "@/utils/scrollUtils";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center bg-gradient-to-br from-white via-gray-50 to-green-50 pt-24 lg:pt-16 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 items-center min-h-[75vh]">
            {/* Left Side - Profile Image - Desktop Only */}
            <div className="hidden lg:flex relative justify-center items-end h-full">
              {/* Decorative Background Shape */}
              <div className="absolute inset-0 flex items-end justify-center pb-0">
                <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-primary/20 to-primary-light/30 rounded-full blur-3xl"></div>
                <div className="absolute w-96 h-96 lg:w-96 lg:h-96 bg-brand-accent-purple/40 rounded-full transform -translate-x-8 -translate-y-8"></div>
              </div>

              {/* Profile Image */}
              <div className="relative z-10 flex items-end">
                <img
                  src="/martinakarbe-profile.png"
                  alt={t("hero.profile.imageAlt")}
                  className="w-80 h-auto lg:w-96 lg:h-auto max-h-[75vh] object-contain object-bottom"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-10 right-10 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute bottom-20 left-10 w-6 h-6 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="absolute top-1/3 right-0 w-3 h-3 bg-primary-light rounded-full"></div>
            </div>

            {/* Right Side - Content */}
            <div className="text-center lg:text-left lg:col-span-1 col-span-2">
              <div className="mb-6">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                  <span className="text-gray-900">
                    {t("hero.slide1.title")}
                  </span>
                  <br />
                  <span className="text-primary bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                    {t("hero.slide1.highlightedTitle")}
                  </span>
                </h1>

                <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl lg:max-w-none">
                  {t("hero.slide1.description")}
                </p>
              </div>

              {/* Profile Introduction - Mobile: Show after image, Desktop: Show here */}
              <div className="hidden lg:block mb-8 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t("hero.profile.introduction")}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => scrollToElement("contact")}
                >
                  {t("hero.slide1.primaryButton")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-full border-2 border-gray-300 hover:border-primary hover:text-primary transition-all duration-300"
                  onClick={() => scrollToElement("portfolio")}
                >
                  {t("hero.slide1.secondaryButton")}
                </Button>
              </div>

              {/* Profile Image - Mobile: Show between buttons and introduction */}
              <div className="lg:hidden mt-8 mb-8 relative flex justify-center">
                {/* Mobile Decorative Background Shape */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 bg-gradient-to-br from-primary/20 to-primary-light/30 rounded-full blur-2xl"></div>
                  <div className="absolute w-56 h-56 bg-brand-accent-purple/40 rounded-full transform rotate-12 -translate-x-4 -translate-y-4"></div>
                </div>

                {/* Mobile Profile Image */}
                <div className="relative z-10">
                  <img
                    src="/martinakarbe-profile.png"
                    alt={t("hero.profile.imageAlt")}
                    className="w-64 h-auto max-h-80 object-contain"
                  />
                </div>

                {/* Mobile Decorative Elements */}
                <div className="absolute top-4 right-8 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <div className="absolute bottom-8 left-8 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="absolute top-1/3 right-4 w-2 h-2 bg-primary-light rounded-full"></div>
              </div>

              {/* Profile Introduction - Mobile: Show after image */}
              <div className="lg:hidden p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t("hero.profile.introduction")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
