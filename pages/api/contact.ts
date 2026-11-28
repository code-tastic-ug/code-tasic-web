import type { NextApiRequest, NextApiResponse } from "next";
import sgMail from "@sendgrid/mail";
import { buildMails, type ContactRequest } from "@/lib/contact-mail";
import { formSecret, verifyToken } from "@/lib/form-token";

type ResponseData = { success?: boolean; error?: string };

export const MESSAGE_MAX_LENGTH = 5000;
const FIELD_MAX_LENGTH = 200;

const isFilled = (v: unknown, max: number): v is string =>
  typeof v === "string" && v.trim().length > 0 && v.length <= max;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const body = (req.body ?? {}) as Partial<ContactRequest> & { website?: unknown; token?: unknown };

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.status(200).json({ success: true });
  }

  // Signed timing token: issued when the visitor starts typing (see /api/contact-token).
  const secret = formSecret();
  if (!secret) {
    console.error("CONTACT_FORM_SECRET / SENDGRID_API_KEY is not set");
    return res.status(500).json({ error: "Server configuration error" });
  }
  const verdict = verifyToken(typeof body.token === "string" ? body.token : "", secret);
  if (verdict === "too_fast") {
    // Filled in under three seconds: a bot. Pretend success so it learns nothing.
    return res.status(200).json({ success: true });
  }
  if (verdict !== "ok") {
    // Missing, forged or stale token: tell the client, the form shows the phone/e-mail fallback.
    return res.status(400).json({ error: "Invalid form token" });
  }

  if (
    !isFilled(body.name, FIELD_MAX_LENGTH) ||
    !isFilled(body.contact, FIELD_MAX_LENGTH) ||
    !isFilled(body.message, MESSAGE_MAX_LENGTH) ||
    (body.company !== undefined && typeof body.company === "string" && body.company.length > FIELD_MAX_LENGTH)
  ) {
    return res.status(400).json({ error: "Missing or too long fields" });
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    console.error("SENDGRID_API_KEY is not set");
    return res.status(500).json({ error: "Server configuration error" });
  }

  const env = {
    from: process.env.FROM_EMAIL || "noreply@codetastic.io",
    to: process.env.TO_EMAIL || "florian@codetastic.io",
  };

  sgMail.setApiKey(apiKey);
  const { notification, autoReply } = buildMails(
    {
      name: body.name,
      company: typeof body.company === "string" ? body.company : undefined,
      contact: body.contact,
      message: body.message,
      language: body.language === "en" ? "en" : "de",
    },
    env
  );

  try {
    await sgMail.send(notification);
  } catch (error) {
    console.error("Contact notification failed", describe(error));
    return res.status(500).json({ error: "Failed to send message" });
  }

  // The enquiry has reached Florian; a failing courtesy reply must not make
  // the visitor think the request was lost and resubmit.
  if (autoReply) {
    try {
      await sgMail.send(autoReply);
    } catch (error) {
      console.error("Contact auto-reply failed", describe(error));
    }
  }

  return res.status(200).json({ success: true });
}

function describe(error: unknown): unknown {
  if (error && typeof error === "object" && "response" in error) {
    return (error as { response?: { body?: unknown } }).response?.body;
  }
  return error instanceof Error ? error.message : error;
}
