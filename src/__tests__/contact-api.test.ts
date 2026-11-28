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

import { issueToken } from "@/lib/form-token";

beforeEach(() => {
  process.env.SENDGRID_API_KEY = "test";
  process.env.CONTACT_FORM_SECRET = "test-secret";
  vi.clearAllMocks();
});

const aged = () => issueToken("test-secret", Date.now() - 10_000);

it("rejects non-POST", async () => {
  expect((await call("GET")).status).toHaveBeenCalledWith(405);
});

it("rejects missing fields", async () => {
  expect((await call("POST", { name: "A" })).status).toHaveBeenCalledWith(400);
});

it("sends one mail for phone contacts and two for email contacts", async () => {
  await call("POST", { name: "A", contact: "0151", message: "hallo hallo", language: "de", token: aged() });
  expect(sgMail.send).toHaveBeenCalledTimes(1);
  await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", token: aged() });
  expect(sgMail.send).toHaveBeenCalledTimes(3);
});

it("still returns 200 when only the auto-reply fails", async () => {
  (sgMail.send as ReturnType<typeof vi.fn>)
    .mockResolvedValueOnce([{}])
    .mockRejectedValueOnce(new Error("auto reply rejected"));
  const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", token: aged() });
  expect(res.status).toHaveBeenCalledWith(200);
  expect(sgMail.send).toHaveBeenCalledTimes(2);
});

it("rejects messages over 5000 characters", async () => {
  const res = await call("POST", { name: "A", contact: "a@b.de", message: "x".repeat(5001), language: "de", token: aged() });
  expect(res.status).toHaveBeenCalledWith(400);
  expect(sgMail.send).not.toHaveBeenCalled();
});

it("silently drops submissions with the honeypot filled", async () => {
  const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", website: "http://spam" });
  expect(res.status).toHaveBeenCalledWith(200);
  expect(sgMail.send).not.toHaveBeenCalled();
});

describe("form token", () => {
  beforeEach(() => {
    process.env.CONTACT_FORM_SECRET = "test-secret";
  });

  it("rejects a submission without a valid token", async () => {
    const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", token: "nope" });
    expect(res.status).toHaveBeenCalledWith(400);
    expect(sgMail.send).not.toHaveBeenCalled();
  });

  it("silently drops a submission that was filled in under three seconds", async () => {
    const { issueToken } = await import("@/lib/form-token");
    const token = issueToken("test-secret", Date.now() - 500);
    const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", token });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(sgMail.send).not.toHaveBeenCalled();
  });

  it("accepts a submission with a valid, aged token", async () => {
    const { issueToken } = await import("@/lib/form-token");
    const token = issueToken("test-secret", Date.now() - 10_000);
    const res = await call("POST", { name: "A", contact: "a@b.de", message: "hallo hallo", language: "de", token });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(sgMail.send).toHaveBeenCalledTimes(2);
  });
});
