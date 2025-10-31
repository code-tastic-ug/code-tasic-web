
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import ContactForm from "./ContactForm";
import { MessageSquare } from "lucide-react";

const ContactSection = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-medium mb-6">
          {t("contact.title")}
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          {t("contact.description")}
        </p>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
              <MessageSquare className="mr-2 h-5 w-5" />
              {t("contact.button")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <ContactForm onClose={() => setIsModalOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default ContactSection;
