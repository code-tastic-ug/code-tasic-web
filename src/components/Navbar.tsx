
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-medium text-primary">Code Tasic</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            <a href="#imprint" className="hover:text-primary transition-colors">Imprint</a>
            <Button className="bg-primary hover:bg-primary-dark text-white">Get Started</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
