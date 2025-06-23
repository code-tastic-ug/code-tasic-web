
import { Code, Briefcase, Smartphone, Cloud, Database, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

const ServicesSection = () => {
  const { t } = useTranslation();

  const services = [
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
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications that engage users across all devices.",
      icon: Smartphone,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for modern businesses.",
      icon: Cloud,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50"
    },
    {
      title: "Database Design",
      description: "Robust database architecture and optimization for high-performance applications.",
      icon: Database,
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      title: "Security Solutions",
      description: "Comprehensive security audits and implementation of best practices.",
      icon: Shield,
      color: "text-red-500",
      bgColor: "bg-red-50"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to deployment, we provide comprehensive software development and consulting services tailored to your business needs.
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
                  {service.translationKey ? t(`services.${service.translationKey}.title`) : service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {service.translationKey ? t(`services.${service.translationKey}.description`) : service.description}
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
