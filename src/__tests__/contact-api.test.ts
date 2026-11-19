import { vi } from "vitest";

vi.mock("@sendgrid/mail", () => ({
  default: { setApiKey: vi.fn(), send: vi.fn().mockResolvedValue([{}]) },
}));

import sgMail from "@sendgrid/mail";
import handler from "../../pages/api/contact";

const call = async (method: string, body?: unknown) => {
  const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
  await handler({ method, body } as never, res as never);
  return res;
};

beforeEach(() => {
  process.env.SENDGRID_API_KEY = "test";
  vi.clearAllMocks();
});

it("rejects non-POST", async () => {
  expect((await call("GET")).status).toHaveBeenCalledWith(405);
});

it("rejects missing fields", async () => {
  expect((await call("POST", { name: "A" })).status).toHaveBeenCalledWith(400);
});

it("sends one mail for phone contacts and two for email contacts", async () => {
  await call("POST", { name: "A", contact: "0151", message: "hallo hallo", language: "de" });
  expect(sgMail.send).toHaveBeenCalledTimes(1);
  await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de" });
  expect(sgMail.send).toHaveBeenCalledTimes(3);
});

it("still returns 200 when only the auto-reply fails", async () => {
  (sgMail.send as ReturnType<typeof vi.fn>)
    .mockResolvedValueOnce([{}])
    .mockRejectedValueOnce(new Error("auto reply rejected"));
  const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de" });
  expect(res.status).toHaveBeenCalledWith(200);
  expect(sgMail.send).toHaveBeenCalledTimes(2);
});

it("rejects messages over 5000 characters", async () => {
  const res = await call("POST", { name: "A", contact: "a@b.de", message: "x".repeat(5001), language: "de" });
  expect(res.status).toHaveBeenCalledWith(400);
  expect(sgMail.send).not.toHaveBeenCalled();
});

it("silently drops submissions with the honeypot filled", async () => {
  const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", website: "http://spam" });
  expect(res.status).toHaveBeenCalledWith(200);
  expect(sgMail.send).not.toHaveBeenCalled();
});
