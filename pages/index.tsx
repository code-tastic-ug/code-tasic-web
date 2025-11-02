import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import PortfolioSection from "@/components/PortfolioSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Wait a bit for i18n to initialize
    setTimeout(() => setI18nReady(true), 500);
  }, []);

  if (!isClient || !i18nReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-green-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading Codetastic...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ShowcaseSection />
      <PortfolioSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
