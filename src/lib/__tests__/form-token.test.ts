import { issueToken, verifyToken } from "../form-token";

const secret = "test-secret";
const t0 = 1_700_000_000_000;

it("accepts a token used after the minimum fill time", () => {
  const token = issueToken(secret, t0);
  expect(verifyToken(token, secret, t0 + 3_000)).toBe("ok");
  expect(verifyToken(token, secret, t0 + 60_000)).toBe("ok");
});

it("flags a submission faster than three seconds as too fast", () => {
  const token = issueToken(secret, t0);
  expect(verifyToken(token, secret, t0 + 500)).toBe("too_fast");
});

it("rejects tampered, foreign or malformed tokens", () => {
  const token = issueToken(secret, t0);
  const [ts, sig] = token.split(".");
  expect(verifyToken(`${Number(ts) - 100_000}.${sig}`, secret, t0 + 5_000)).toBe("invalid");
  expect(verifyToken(issueToken("other-secret", t0), secret, t0 + 5_000)).toBe("invalid");
  expect(verifyToken("garbage", secret, t0 + 5_000)).toBe("invalid");
  expect(verifyToken("", secret, t0 + 5_000)).toBe("invalid");
});

it("expires tokens after 24 hours", () => {
  const token = issueToken(secret, t0);
  expect(verifyToken(token, secret, t0 + 25 * 60 * 60 * 1000)).toBe("expired");
});
