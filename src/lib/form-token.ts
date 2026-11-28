import { createHmac, timingSafeEqual } from "node:crypto";

export const MIN_FILL_MS = 3_000;
export const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export type TokenVerdict = "ok" | "too_fast" | "expired" | "invalid";

const sign = (ts: string, secret: string) =>
  createHmac("sha256", secret).update(ts).digest("base64url");

/** Issued when the visitor starts filling the form; carries the issue time, signed. */
export function issueToken(secret: string, now: number = Date.now()): string {
  const ts = String(now);
  return `${ts}.${sign(ts, secret)}`;
}

/** Checks signature and age. A bot that posts straight to the API has no valid token. */
export function verifyToken(token: string, secret: string, now: number = Date.now()): TokenVerdict {
  const [ts, sig] = (token ?? "").split(".");
  if (!ts || !sig || !/^\d+$/.test(ts)) return "invalid";
  const expected = sign(ts, secret);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return "invalid";
  const age = now - Number(ts);
  if (age < MIN_FILL_MS) return "too_fast";
  if (age > MAX_AGE_MS) return "expired";
  return "ok";
}

/** Secret for signing; falls back to the SendGrid key so no extra config is required. */
export function formSecret(): string | undefined {
  return process.env.CONTACT_FORM_SECRET || process.env.SENDGRID_API_KEY;
}
