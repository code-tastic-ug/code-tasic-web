
import { CheckCircle, Users, Target, Zap } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Skilled developers and consultants with years of industry experience"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Focused on delivering measurable outcomes and business value"
    },
    {
      icon: Zap,
      title: "Agile Approach",
      description: "Fast, iterative development process with continuous client collaboration"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose <span className="text-primary">Code Tasic</span>?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're not just developers - we're your technology partners. Our team combines technical expertise with business acumen to deliver solutions that drive real results.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "Custom software development tailored to your needs",
                "End-to-end project management and support",
                "Modern technology stack and best practices",
                "Transparent communication and regular updates"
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
