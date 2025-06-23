
import { Code, Briefcase, Smartphone, Cloud, Database, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { LucideIcon } from "lucide-react";

type ServiceItem = {
  translationKey: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
};

const ServicesSection = () => {
  const { t } = useTranslation();

  const services: ServiceItem[] = [
    {
      translationKey: "webDev",
      icon: Code,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      translationKey: "consulting",
      icon: Briefcase,
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      translationKey: "mobileDev",
      icon: Smartphone,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      translationKey: "cloudSolutions",
      icon: Cloud,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50"
    },
    {
      translationKey: "databaseDesign",
      icon: Database,
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      translationKey: "securitySolutions",
      icon: Shield,
      color: "text-red-500",
      bgColor: "bg-red-50"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" 
              dangerouslySetInnerHTML={{ __html: t('services.sectionTitle') }}>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.sectionDescription')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={service.translationKey || index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md hover:-translate-y-2">
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 rounded-2xl ${service.bgColor} flex items-center justify-center mb-4`}>
                  <service.icon className={`w-8 h-8 ${service.color}`} />
                </div>
                <CardTitle className="text-xl font-bold">
                  {t(`services.${service.translationKey}.title`)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {t(`services.${service.translationKey}.description`)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
