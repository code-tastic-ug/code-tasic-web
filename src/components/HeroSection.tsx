
import { Button } from "@/components/ui/button";
import { Computer, Code, LineChart } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const HeroSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ]);

  return (
    <div className="min-h-screen flex items-center bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="container mx-auto px-4">
        <Carousel 
          ref={emblaRef}
          className="w-full"
          opts={{
            align: "center",
            loop: true,
          }}
        >
          <CarouselContent>
            {/* First Slide */}
            <CarouselItem>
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
            </CarouselItem>

            {/* Second Slide */}
            <CarouselItem>
              <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex-1 animate-fade-in">
                  <h1 className="text-4xl md:text-6xl font-medium mb-6">
                    Modern Development
                    <span className="text-primary block mt-2">Best Practices</span>
                  </h1>
                  <p className="text-gray-600 text-lg mb-8 max-w-xl">
                    Using cutting-edge technologies and agile methodologies to deliver robust and scalable solutions.
                  </p>
                  <div className="flex gap-4">
                    <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6">
                      Our Process
                    </Button>
                    <Button variant="outline" className="text-lg px-8 py-6">
                      Technologies
                    </Button>
                  </div>
                </div>
                <div className="flex-1 flex justify-center animate-fade-in">
                  <Code className="w-64 h-64 text-primary" />
                </div>
              </div>
            </CarouselItem>

            {/* Third Slide */}
            <CarouselItem>
              <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex-1 animate-fade-in">
                  <h1 className="text-4xl md:text-6xl font-medium mb-6">
                    Data-Driven
                    <span className="text-primary block mt-2">Solutions</span>
                  </h1>
                  <p className="text-gray-600 text-lg mb-8 max-w-xl">
                    Transform your business with intelligent analytics and data-driven decision making.
                  </p>
                  <div className="flex gap-4">
                    <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6">
                      Analytics
                    </Button>
                    <Button variant="outline" className="text-lg px-8 py-6">
                      Case Studies
                    </Button>
                  </div>
                </div>
                <div className="flex-1 flex justify-center animate-fade-in">
                  <LineChart className="w-64 h-64 text-primary" />
                </div>
              </div>
            </CarouselItem>
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default HeroSection;
