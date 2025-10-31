import React from "react";
import { useTranslation } from "react-i18next";
import { scrollToElement } from "@/utils/scrollUtils";

const PortfolioSection = () => {
  const { t } = useTranslation();

  const projects = [
    "sporttotal",
    "taleio",
    "zattoo",
    "iti",
    "pianorooms",
    "placeholder",
  ];

  // Mock screenshot data - replace with actual screenshots
  const projectImages = [
    "/sporttotal.png",
    "/taleio.png",
    "/zattoo.svg",
    "/iti.svg",
    "/piano-rooms.png",
    "https://via.placeholder.com/400x400?text=Coming+Soon",
  ];

  // Different grey backgrounds for each grid item - checkerboard pattern
  const getBackgroundColor = (index) => {
    // For a 3-column grid, ensure no adjacent items (horizontal or vertical) have same color
    const row = Math.floor(index / 3);
    const col = index % 3;

    // Create a pattern where adjacent items always differ
    const patterns = [
      ["bg-gray-100", "bg-gray-200", "bg-gray-300"], // Row 0
      ["bg-gray-200", "bg-gray-300", "bg-gray-100"], // Row 1
    ];

    return patterns[row % 2][col];
  };

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("portfolio.title")}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("portfolio.description")}
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 mb-16">
          {projects.map((project, index) => (
            <div
              key={project}
              className={`group relative aspect-square overflow-hidden ${getBackgroundColor(
                index
              )}`}
              style={{
                cursor:
                  "url(\"data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><g fill='none' stroke='%23000' stroke-width='2'><path d='M16 0v32M0 16h32'/></g></svg>\") 16 16, crosshair",
              }}
            >
              {/* Background Image - Smaller and Centered */}
              <div className="absolute inset-0 flex items-center justify-center p-16">
                <div
                  className="w-32 h-32 md:w-40 md:h-40 bg-contain bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${projectImages[index]})` }}
                />
              </div>

              {/* Color Overlay */}
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4">
                {/* Project Title - slides in from top */}
                <h3 className="text-2xl md:text-3xl font-bold mb-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 text-center">
                  {t(`portfolio.projects.${project}.title`)}
                </h3>

                {/* Project Description - slides in from bottom */}
                <p className="text-sm md:text-base text-center leading-relaxed transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200 mb-6">
                  {t(`portfolio.projects.${project}.description`)}
                </p>

                {/* Screenshots for all projects (optional) */}
                {(() => {
                  // Define screenshot mappings for each project
                  const screenshots = {
                    taleio: {
                      web: "/taleio-web.png",
                      mobile: "/taleio-app.png",
                      text: "App",
                    },
                    zattoo: {
                      web: "/zattoo-web.png",
                      mobile: "/zattoo-mobile.png",
                      text: "Mobile",
                    },
                    iti: {
                      web: "/iti-web.png",
                      mobile: "/iti-mobile.png",
                      text: "Mobile",
                    },
                    pianorooms: {
                      web: "/pianorooms-web.png",
                      mobile: "/pianorooms-mobile.png",
                      text: "Mobile",
                    },
                    // placeholder project has no screenshots
                  };

                  const projectScreenshots = screenshots[project];

                  // Only show screenshots if they exist for this project
                  if (projectScreenshots) {
                    return (
                      <div className="flex gap-3 items-stretch justify-center w-full transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-300">
                        {/* Desktop/Web Screenshot */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 flex-1 max-w-[75%] flex flex-col">
                          <div className="aspect-[16/10] w-full flex-1">
                            <img
                              src={projectScreenshots.web}
                              alt={`${t(
                                `portfolio.projects.${project}.title`
                              )} Desktop`}
                              className="w-full h-full object-contain rounded"
                            />
                          </div>
                          <p className="text-xs text-center mt-2 font-medium">
                            Web
                          </p>
                        </div>

                        {/* Mobile/App Screenshot */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 flex-1 max-w-[25%] flex flex-col">
                          <div className="flex-1 flex items-center justify-center">
                            <img
                              src={projectScreenshots.mobile}
                              alt={`${t(
                                `portfolio.projects.${project}.title`
                              )} Mobile`}
                              className="max-w-full max-h-full object-contain rounded"
                            />
                          </div>
                          <p className="text-xs text-center mt-2 font-medium">
                            {projectScreenshots.text}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  // Return null if no screenshots are defined for this project
                  return null;
                })()}
              </div>

              {/* Subtle border on hover */}
              <div className="absolute inset-0 border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">{t("portfolio.cta.description")}</p>
          <button 
            onClick={() => scrollToElement("contact")}
            className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 hover:from-primary-dark hover:to-primary"
          >
            {t("portfolio.cta.button")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
