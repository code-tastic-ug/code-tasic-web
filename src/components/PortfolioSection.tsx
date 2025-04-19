
import { Card, CardContent } from "@/components/ui/card";

const PortfolioSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Modern online shopping experience",
      tech: "React, Node.js",
    },
    {
      title: "Healthcare Dashboard",
      description: "Patient management system",
      tech: "TypeScript, React",
    },
    {
      title: "Financial Analytics",
      description: "Real-time data visualization",
      tech: "React, Python",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Portfolio
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.title} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="text-sm text-primary">{project.tech}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
