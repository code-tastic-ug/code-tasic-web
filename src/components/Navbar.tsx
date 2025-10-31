
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { scrollToElement } from "@/utils/scrollUtils";

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (sectionId: string) => {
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
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
