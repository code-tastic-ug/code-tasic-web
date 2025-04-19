
import { Button } from "@/components/ui/button";
import { Computer } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="min-h-screen flex items-center bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-medium mb-6">
              State of the Art
              <span className="text-primary block mt-2">Software Solutions</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-xl">
              We craft exceptional web applications and provide expert consulting services to transform your digital presence.
            </p>
            <div className="flex gap-4">
              <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6">
                Start Project
              </Button>
              <Button variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center animate-fade-in">
            <Computer className="w-64 h-64 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
