import SiteHead from "@/components/site/SiteHead";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Hero from "@/components/sections/Hero";
import LogoStrip from "@/components/sections/LogoStrip";
import Pains from "@/components/sections/Pains";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import References from "@/components/sections/References";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHead />
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Pains />
        <Services />
        <Process />
        <References />
        <About photoSrc="/florian.jpg" />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
