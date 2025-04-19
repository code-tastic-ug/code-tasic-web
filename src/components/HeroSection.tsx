
import { Computer, Code, LineChart } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import HeroSlide from "./hero/HeroSlide";

const HeroSection = () => {
  const [emblaRef, emblaApi] = useCarousel({ 
    loop: true,
    plugins: [Autoplay({ delay: 5000, stopOnInteraction: false })]
  });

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
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
        >
          <CarouselContent>
            <CarouselItem>
              <HeroSlide
                title="State of the Art"
                highlightedTitle="Software Solutions"
                description="We craft exceptional web applications and provide expert consulting services to transform your digital presence."
                primaryButtonText="Start Project"
                secondaryButtonText="Learn More"
                Icon={Computer}
              />
            </CarouselItem>

            <CarouselItem>
              <HeroSlide
                title="Modern Development"
                highlightedTitle="Best Practices"
                description="Using cutting-edge technologies and agile methodologies to deliver robust and scalable solutions."
                primaryButtonText="Our Process"
                secondaryButtonText="Technologies"
                Icon={Code}
              />
            </CarouselItem>

            <CarouselItem>
              <HeroSlide
                title="Data-Driven"
                highlightedTitle="Solutions"
                description="Transform your business with intelligent analytics and data-driven decision making."
                primaryButtonText="Analytics"
                secondaryButtonText="Case Studies"
                Icon={LineChart}
              />
            </CarouselItem>
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default HeroSection;
