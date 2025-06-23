
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-primary to-primary-dark">
      <div className="container mx-auto px-4">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bereit, Ihr Projekt zu starten?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Lassen Sie uns besprechen, wie wir Ihnen helfen können, Ihre Ideen in leistungsstarke Software-Lösungen zu verwandeln.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6 rounded-full"
              onClick={() => window.location.href = 'mailto:florian@codetastic.de'}
            >
              <Mail className="mr-2 h-5 w-5" />
              Heute starten
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-full"
              onClick={() => window.location.href = 'tel:+4915125940453'}
            >
              <Phone className="mr-2 h-5 w-5" />
              Gespräch vereinbaren
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">Kostenlos</div>
              <div className="opacity-90">Erstberatung</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">48h</div>
              <div className="opacity-90">Antwortzeit</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="opacity-90">Zufriedenheitsgarantie</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
