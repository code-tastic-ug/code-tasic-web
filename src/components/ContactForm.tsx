import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";
import { Mail, Phone, User, MessageSquare, Send, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
// Remove the utility import since we'll use the API route

const createContactFormSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(2, t("contactForm.validation.nameMin")),
    email: z.string().email(t("contactForm.validation.emailInvalid")),
    phone: z.string().optional(),
    subject: z.string().min(5, t("contactForm.validation.subjectMin")),
    message: z.string().min(10, t("contactForm.validation.messageMin")),
  });

type ContactFormData = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

interface ContactFormProps {
  onClose?: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onClose }) => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactFormSchema = createContactFormSchema(t);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // Add current language to the form data
      const formDataWithLanguage = {
        ...data,
        language: i18n.language || 'de'
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formDataWithLanguage),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to send message");
      }

      toast({
        title: t("contactForm.success.title"),
        description: t("contactForm.success.message"),
      });

      reset();
      onClose?.();
    } catch (error) {
      console.error("Contact form error:", error);
      toast({
        title: "Error",
        description:
          "Failed to send message. Please try again or contact us directly at martina@codetastic.io",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          {t("contactForm.title")}
        </h3>
        <p className="text-gray-600">{t("contactForm.description")}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label
            htmlFor="name"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
          >
            <User className="h-4 w-4" />
            {t("contactForm.fields.name")}
          </Label>
          <Input
            id="name"
            {...register("name")}
            placeholder={t("contactForm.placeholders.name")}
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label
            htmlFor="email"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
          >
            <Mail className="h-4 w-4" />
            {t("contactForm.fields.email")}
          </Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder={t("contactForm.placeholders.email")}
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label
            htmlFor="phone"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
          >
            <Phone className="h-4 w-4" />
            {t("contactForm.fields.phone")} (Optional)
          </Label>
          <Input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder={t("contactForm.placeholders.phone")}
          />
        </div>

        <div>
          <Label
            htmlFor="subject"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
          >
            <MessageSquare className="h-4 w-4" />
            {t("contactForm.fields.subject")}
          </Label>
          <Input
            id="subject"
            {...register("subject")}
            placeholder={t("contactForm.placeholders.subject")}
            className={errors.subject ? "border-red-500" : ""}
          />
          {errors.subject && (
            <p className="text-red-500 text-sm mt-1">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <Label
            htmlFor="message"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
          >
            <MessageSquare className="h-4 w-4" />
            {t("contactForm.fields.message")}
          </Label>
          <Textarea
            id="message"
            {...register("message")}
            placeholder={t("contactForm.placeholders.message")}
            rows={4}
            className={errors.message ? "border-red-500" : ""}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          {onClose && (
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              {t("contactForm.buttons.cancel")}
            </Button>
          )}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-primary hover:bg-primary-dark"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("contactForm.buttons.submitting")}
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {t("contactForm.buttons.submit")}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
