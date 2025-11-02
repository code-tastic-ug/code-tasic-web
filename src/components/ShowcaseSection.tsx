import React from "react";
import { useTranslation } from "react-i18next";

const ShowcaseSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-gradient-to-br from-white to-white">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("showcase.title")}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("showcase.description")}
          </p>
        </div>

        {/* Mockup Display */}
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Subtle background with soft shadow */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-gray-100/30 rounded-2xl blur-3xl transform scale-110"></div>
            
            {/* Main image container */}
            <div className="relative bg-gradient-to-br from-white/80 to-gray-50/40 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-lg border border-gray-100/50">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                <img
                  src="/responsive-mockup.webp"
                  alt={t("showcase.mockup.alt")}
                  className="w-full h-full object-contain filter drop-shadow-lg"
                />
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/5 rounded-full blur-xl"></div>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t("showcase.features.responsive.title")}
              </h3>
              <p className="text-gray-600">
                {t("showcase.features.responsive.description")}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t("showcase.features.mobile.title")}
              </h3>
              <p className="text-gray-600">
                {t("showcase.features.mobile.description")}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t("showcase.features.performance.title")}
              </h3>
              <p className="text-gray-600">
                {t("showcase.features.performance.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
