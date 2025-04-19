
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useTranslation } from "react-i18next";

const PortfolioSection = () => {
  const { t } = useTranslation();
  
  const projects = ["ecommerce", "healthcare", "finance"];
  const images = [
    "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-12">
          {t('portfolio.title')}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={project} className="group hover:shadow-lg transition-shadow overflow-hidden">
              <AspectRatio ratio={16 / 9}>
                <img 
                  src={images[index]} 
                  alt={t(`portfolio.projects.${project}.title`)}
                  className="object-cover w-full h-full transition-transform group-hover:scale-105"
                />
              </AspectRatio>
              <CardContent className="p-6">
                <h3 className="text-xl font-medium mb-2">
                  {t(`portfolio.projects.${project}.title`)}
                </h3>
                <p className="text-gray-600 mb-4">
                  {t(`portfolio.projects.${project}.description`)}
                </p>
                <div className="text-sm text-primary">
                  {t(`portfolio.projects.${project}.tech`)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
