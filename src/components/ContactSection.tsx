
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-medium mb-6">Ready to Transform Your Business?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Let's discuss how we can help you achieve your digital goals with our expertise in software development and consulting.
        </p>
        <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6">
          Contact Us
        </Button>
      </div>
    </section>
  );
};

export default ContactSection;
