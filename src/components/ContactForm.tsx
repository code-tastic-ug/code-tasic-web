import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type FormValues = {
  name: string;
  company: string;
  contact: string;
  message: string;
  website: string; // honeypot, stays empty for humans
};

const buildSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(2, t("contact.form.validation.name")).max(200),
    company: z.string().max(200).optional().default(""),
    contact: z.string().min(5, t("contact.form.validation.contact")).max(200),
    message: z.string().min(10, t("contact.form.validation.message")).max(5000),
    website: z.string().optional().default(""),
  });

const fieldClass =
  "h-[46px] rounded-lg border-[#CBD5E1] bg-white px-3.5 text-[15px] focus-visible:ring-brand-deep";

export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  // Signed timing token, fetched once when the visitor starts filling the form.
  const tokenRequest = useRef<Promise<string> | null>(null);

  const requestToken = () => {
    if (!tokenRequest.current) {
      tokenRequest.current = fetch("/api/contact-token")
        .then((r) => (r.ok ? r.json() : {}))
        .then((data: { token?: string }) => data.token ?? "")
        .catch(() => "");
    }
    return tokenRequest.current;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(buildSchema(t)),
    defaultValues: { name: "", company: "", contact: "", message: "", website: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setState("submitting");
    try {
      const token = await requestToken();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          language: i18n.language?.startsWith("en") ? "en" : "de",
          token,
        }),
      });
      if (response.ok) {
        setState("success");
      } else {
        // Expected failure path (mail service down, misconfigured): the form shows the
        // phone/e-mail fallback. No console.error here, Next's dev overlay would surface it.
        console.warn("Contact form: server responded with status", response.status);
        setState("error");
      }
    } catch (error) {
      console.warn("Contact form: request failed", error instanceof Error ? error.message : error);
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-brand-tintLine bg-brand-tint p-8">
        <p role="status" className="text-lg font-semibold text-brand-ink">
          {t("contact.form.success")}
        </p>
      </div>
    );
  }

  const submitting = state === "submitting";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={requestToken}
      noValidate
      className="relative flex flex-col gap-4 rounded-2xl border border-brand-line bg-brand-bg p-6 md:p-8"
    >
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cf-name" className="text-sm font-semibold">
          {t("contact.form.name")}
        </Label>
        <Input id="cf-name" autoComplete="name" className={fieldClass} {...register("name")} />
        {errors.name && <p className="text-sm text-red-700">{errors.name.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cf-company" className="text-sm font-semibold">
          {t("contact.form.company")}
        </Label>
        <Input id="cf-company" autoComplete="organization" className={fieldClass} {...register("company")} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cf-contact" className="text-sm font-semibold">
          {t("contact.form.contact")}
        </Label>
        <Input id="cf-contact" className={fieldClass} {...register("contact")} />
        {errors.contact && <p className="text-sm text-red-700">{errors.contact.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cf-message" className="text-sm font-semibold">
          {t("contact.form.message")}
        </Label>
        <Textarea
          id="cf-message"
          rows={4}
          placeholder={t("contact.form.messagePlaceholder")}
          className="rounded-lg border-[#CBD5E1] bg-white px-3.5 py-3 text-[15px] focus-visible:ring-brand-deep"
          {...register("message")}
        />
        {errors.message && <p className="text-sm text-red-700">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand-green text-base font-semibold text-brand-ink hover:bg-primary-dark disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? t("contact.form.submitting") : t("contact.form.submit")}
      </button>

      {state === "error" && (
        <p role="alert" className="text-sm leading-relaxed text-red-700">
          {t("contact.form.error")}
        </p>
      )}

      <p className="text-[13px] leading-relaxed text-brand-muted">{t("contact.form.note")}</p>
    </form>
  );
}
