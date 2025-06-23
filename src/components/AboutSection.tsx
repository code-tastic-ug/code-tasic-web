
import { CheckCircle, Users, Target, Zap } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Expertenteam",
      description: "Erfahrene Entwickler und Berater mit jahrelanger Branchenerfahrung"
    },
    {
      icon: Target,
      title: "Ergebnisorientiert", 
      description: "Fokussiert auf messbare Ergebnisse und Unternehmenswert"
    },
    {
      icon: Zap,
      title: "Agiler Ansatz",
      description: "Schneller, iterativer Entwicklungsprozess mit kontinuierlicher Zusammenarbeit"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Warum <span className="text-primary">Code Tastic</span> wählen?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Wir sind nicht nur Entwickler - wir sind Ihre Technologie-Partner. Unser Team verbindet technische Expertise mit Geschäftssinn, um Lösungen zu liefern, die echte Ergebnisse erzielen.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "Maßgeschneiderte Softwareentwicklung nach Ihren Bedürfnissen",
                "Vollständiges Projektmanagement und Support",
                "Moderne Technologien und bewährte Praktiken", 
                "Transparente Kommunikation und regelmäßige Updates"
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
              <div key={index} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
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
