export type ContactRequest = {
  name: string;
  company?: string;
  contact: string;
  message: string;
  language?: "de" | "en" | string;
};

export type MailData = {
  to: string | { email: string; name: string };
  from: { email: string; name: string };
  replyTo?: { email: string; name: string };
  subject: string;
  html: string;
};

export type MailEnv = { from: string; to: string };

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Strict enough that SendGrid accepts the value as replyTo/to; anything with
// brackets, separators or paths is treated as "not an email" (phone path).
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export function isEmail(s: string): boolean {
  return EMAIL.test(s.trim());
}

const COPY = {
  de: {
    subject: "Vielen Dank für Ihre Anfrage",
    greeting: "Hallo",
    body: "vielen Dank für Ihre Nachricht. Ich melde mich innerhalb eines Werktags bei Ihnen, damit wir einen Termin für das Erstgespräch finden.",
    yourMessage: "Ihre Nachricht",
    closing: "Viele Grüße",
  },
  en: {
    subject: "Thank you for your request",
    greeting: "Hello",
    body: "thank you for your message. I will get back to you within one business day so we can find a time for the first call.",
    yourMessage: "Your message",
    closing: "Best regards",
  },
} as const;

const wrap = (inner: string) =>
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0F172A; line-height: 1.5;">${inner}</div>`;

const box = (inner: string) =>
  `<div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 16px; margin: 16px 0;">${inner}</div>`;

export function buildMails(
  data: ContactRequest,
  env: MailEnv
): { notification: MailData; autoReply: MailData | null } {
  const name = escapeHtml(data.name.trim());
  const company = data.company ? escapeHtml(data.company.trim()) : "";
  const contact = escapeHtml(data.contact.trim());
  const message = escapeHtml(data.message.trim());
  const contactIsEmail = isEmail(data.contact);
  const lang = data.language === "en" ? "en" : "de";
  const c = COPY[lang];

  const notification: MailData = {
    to: env.to,
    from: { email: env.from, name: "Codetastic Website" },
    ...(contactIsEmail ? { replyTo: { email: data.contact.trim(), name: data.name.trim() } } : {}),
    subject: `Erstgespräch-Anfrage: ${data.name.trim()}${company ? ` (${data.company!.trim()})` : ""}`,
    html: wrap(
      `<h2 style="margin: 0 0 12px;">Neue Anfrage über codetastic.io</h2>` +
        box(
          `<p style="margin: 0 0 6px;"><strong>Name:</strong> ${name}</p>` +
            (company ? `<p style="margin: 0 0 6px;"><strong>Unternehmen:</strong> ${company}</p>` : "") +
            `<p style="margin: 0 0 6px;"><strong>Kontakt:</strong> ${contact}</p>` +
            `<p style="margin: 0;"><strong>Sprache:</strong> ${lang}</p>`
        ) +
        `<p style="margin: 0 0 6px;"><strong>Was kostet gerade am meisten Zeit?</strong></p>` +
        `<p style="white-space: pre-wrap; margin: 0;">${message}</p>`
    ),
  };

  const autoReply: MailData | null = contactIsEmail
    ? {
        to: { email: data.contact.trim(), name: data.name.trim() },
        from: { email: env.from, name: "Florian Klotz, Codetastic" },
        subject: c.subject,
        html: wrap(
          `<p>${c.greeting} ${name},</p>` +
            `<p>${c.body}</p>` +
            box(`<p style="margin: 0 0 6px;"><strong>${c.yourMessage}:</strong></p><p style="white-space: pre-wrap; margin: 0;">${message}</p>`) +
            `<p>${c.closing}<br>Florian Klotz<br>Codetastic GmbH · Kelkheim<br><a href="mailto:${env.to}" style="color: #1F7A4D;">${env.to}</a></p>`
        ),
      }
    : null;

  return { notification, autoReply };
}
