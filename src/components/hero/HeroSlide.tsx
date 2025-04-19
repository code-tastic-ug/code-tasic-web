
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface HeroSlideProps {
  title: string;
  highlightedTitle: string;
  description: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  Icon: LucideIcon;
}

const HeroSlide = ({
  title,
  highlightedTitle,
  description,
  primaryButtonText,
  secondaryButtonText,
  Icon,
}: HeroSlideProps) => {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 px-2 md:px-0">
      <div className="flex-1 animate-fade-in text-center md:text-left">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium mb-4 md:mb-6">
          {title}
          <span className="text-primary block mt-2">{highlightedTitle}</span>
        </h1>
        <p className="text-gray-600 text-base md:text-lg mb-6 md:mb-8 max-w-xl mx-auto md:mx-0">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Button className="bg-primary hover:bg-primary-dark text-white text-base md:text-lg px-6 md:px-8 py-5 md:py-6 w-full sm:w-auto">
            {primaryButtonText}
          </Button>
          <Button variant="outline" className="text-base md:text-lg px-6 md:px-8 py-5 md:py-6 w-full sm:w-auto">
            {secondaryButtonText}
          </Button>
        </div>
      </div>
      <div className="flex-1 flex justify-center animate-fade-in mt-8 md:mt-0">
        <Icon 
          className="w-32 h-32 md:w-64 md:h-64 text-primary" 
          size={isMobile ? 96 : 192} 
        />
      </div>
    </div>
  );
};

export default HeroSlide;
