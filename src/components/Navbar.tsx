
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { scrollToElement } from "@/utils/scrollUtils";

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigation = (sectionId: string) => {
    // Close mobile menu when navigating
    setIsMobileMenuOpen(false);
    
    if (location.pathname === '/') {
      // Already on homepage, just scroll
      scrollToElement(sectionId);
    } else {
      // Navigate to homepage first, then scroll
      navigate('/');
      // Use setTimeout to ensure the page has loaded before scrolling
      setTimeout(() => {
        scrollToElement(sectionId);
      }, 100);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-medium text-primary">
            <img
              src="/logo.jpg"
              alt="Logo"
              style={{ height: "60px", objectFit: "contain" }}
            />
          </Link>
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavigation("services")}
              className="hover:text-primary transition-colors"
            >
              {t("nav.services")}
            </button>
            <button
              onClick={() => handleNavigation("portfolio")}
              className="hover:text-primary transition-colors"
            >
              {t("nav.portfolio")}
            </button>
            <button
              onClick={() => handleNavigation("contact")}
              className="hover:text-primary transition-colors"
            >
              {t("nav.contact")}
            </button>
            <Link
              to="/imprint"
              className="hover:text-primary transition-colors"
            >
              {t("nav.imprint")}
            </Link>
            <LanguageSwitcher />
            <a href="mailto:martina@codetastic.io" className="inline-block">
              <Button className="bg-primary hover:bg-primary-dark text-white">
                {t("nav.getStarted")}
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => handleNavigation("services")}
                  className="text-left py-3 px-4 rounded-lg hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  {t("nav.services")}
                </button>
                <button
                  onClick={() => handleNavigation("portfolio")}
                  className="text-left py-3 px-4 rounded-lg hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  {t("nav.portfolio")}
                </button>
                <button
                  onClick={() => handleNavigation("contact")}
                  className="text-left py-3 px-4 rounded-lg hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  {t("nav.contact")}
                </button>
                <Link
                  to="/imprint"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-left py-3 px-4 rounded-lg hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  {t("nav.imprint")}
                </Link>
                
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex flex-col space-y-4">
                    <div className="px-4">
                      <LanguageSwitcher />
                    </div>
                    <a 
                      href="mailto:martina@codetastic.io" 
                      className="inline-block px-4"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Button className="w-full bg-primary hover:bg-primary-dark text-white">
                        {t("nav.getStarted")}
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
