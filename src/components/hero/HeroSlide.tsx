
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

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
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
      <div className="flex-1 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-medium mb-6">
          {title}
          <span className="text-primary block mt-2">{highlightedTitle}</span>
        </h1>
        <p className="text-gray-600 text-lg mb-8 max-w-xl">
          {description}
        </p>
        <div className="flex gap-4">
          <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6">
            {primaryButtonText}
          </Button>
          <Button variant="outline" className="text-lg px-8 py-6">
            {secondaryButtonText}
          </Button>
        </div>
      </div>
      <div className="flex-1 flex justify-center animate-fade-in">
        <Icon className="w-64 h-64 text-primary" />
      </div>
    </div>
  );
};

export default HeroSlide;
