import type { NextApiRequest, NextApiResponse } from "next";
import { formSecret, issueToken } from "@/lib/form-token";

export default function handler(req: NextApiRequest, res: NextApiResponse<{ token?: string; error?: string }>) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  const secret = formSecret();
  if (!secret) {
    console.error("CONTACT_FORM_SECRET / SENDGRID_API_KEY is not set");
    return res.status(500).json({ error: "Server configuration error" });
  }
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ token: issueToken(secret) });
}
