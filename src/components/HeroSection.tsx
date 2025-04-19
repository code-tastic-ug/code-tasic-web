
import React from "react";
import { Computer, Code, LineChart } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import HeroSlide from "./hero/HeroSlide";

const HeroSection = () => {
  const { t } = useTranslation();
  const autoplayRef = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  );

  return (
    <div className="min-h-screen flex items-center bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="container mx-auto px-4">
        <Carousel 
          className="w-full"
          opts={{
            align: "center",
            loop: true,
          }}
          plugins={[autoplayRef.current]}
        >
          <CarouselContent className="px-2 md:px-4">
            <CarouselItem className="pl-0 md:pl-4">
              <HeroSlide
                title={t('hero.slide1.title')}
                highlightedTitle={t('hero.slide1.highlightedTitle')}
                description={t('hero.slide1.description')}
                primaryButtonText={t('hero.slide1.primaryButton')}
                secondaryButtonText={t('hero.slide1.secondaryButton')}
                Icon={Computer}
              />
            </CarouselItem>

            <CarouselItem className="pl-0 md:pl-4">
              <HeroSlide
                title={t('hero.slide2.title')}
                highlightedTitle={t('hero.slide2.highlightedTitle')}
                description={t('hero.slide2.description')}
                primaryButtonText={t('hero.slide2.primaryButton')}
                secondaryButtonText={t('hero.slide2.secondaryButton')}
                Icon={Code}
              />
            </CarouselItem>

            <CarouselItem className="pl-0 md:pl-4">
              <HeroSlide
                title={t('hero.slide3.title')}
                highlightedTitle={t('hero.slide3.highlightedTitle')}
                description={t('hero.slide3.description')}
                primaryButtonText={t('hero.slide3.primaryButton')}
                secondaryButtonText={t('hero.slide3.secondaryButton')}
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
