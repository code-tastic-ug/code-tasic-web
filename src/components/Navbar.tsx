
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-medium text-primary"><img src="/logo.jpg" alt="Logo" style={{ height: '60px', objectFit: 'contain' }} /></Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="hover:text-primary transition-colors">{t('nav.services')}</a>
            <a href="#portfolio" className="hover:text-primary transition-colors">{t('nav.portfolio')}</a>
            <a href="#contact" className="hover:text-primary transition-colors">{t('nav.contact')}</a>
            <Link to="/imprint" className="hover:text-primary transition-colors">{t('nav.imprint')}</Link>
            <LanguageSwitcher />
            <Button className="bg-primary hover:bg-primary-dark text-white">{t('nav.getStarted')}</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
