import type { NextApiRequest, NextApiResponse } from "next";
import sgMail from "@sendgrid/mail";
import { buildMails, type ContactRequest } from "@/lib/contact-mail";

type ResponseData = { success?: boolean; error?: string };

const isNonEmptyString = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const body = (req.body ?? {}) as Partial<ContactRequest>;
  if (!isNonEmptyString(body.name) || !isNonEmptyString(body.contact) || !isNonEmptyString(body.message)) {
    return res.status(400).json({ error: "Missing required fields" });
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

  try {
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

    await sgMail.send(notification);
    if (autoReply) {
      await sgMail.send(autoReply);
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    const detail =
      error && typeof error === "object" && "response" in error
        ? (error as { response?: { body?: unknown } }).response?.body
        : undefined;
    console.error("Contact form send failed", detail ?? (error instanceof Error ? error.message : error));
    return res.status(500).json({ error: "Failed to send message" });
  }
}
