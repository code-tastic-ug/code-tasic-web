
import { CheckCircle, Users, Target, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

const AboutSection = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Users,
      titleKey: "expertTeam",
      descriptionKey: "expertTeamDesc",
    },
    {
      icon: Target,
      titleKey: "resultOriented",
      descriptionKey: "resultOrientedDesc",
    },
    {
      icon: Zap,
      titleKey: "agileApproach",
      descriptionKey: "agileApproachDesc",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              dangerouslySetInnerHTML={{ __html: t("about.title") }}
            ></h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {t("about.description")}
            </p>

            <div className="space-y-4 mb-8">
              {[
                t("about.benefits.customDevelopment"),
                t("about.benefits.projectManagement"),
                t("about.benefits.modernTech"),
                t("about.benefits.communication"),
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {t(`about.features.${feature.titleKey}`)}
                    </h3>
                    <p className="text-gray-600">
                      {t(`about.features.${feature.descriptionKey}`)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
