import { buildMails, escapeHtml, isEmail } from "../contact-mail";

const env = { from: "noreply@codetastic.io", to: "florian@codetastic.io" };

it("escapes html in every user field", () => {
  const { notification } = buildMails(
    { name: "<b>x</b>", contact: "a@b.de", message: "<img src=x onerror=alert(1)>", language: "de" },
    env
  );
  expect(notification.html).not.toContain("<img");
  expect(notification.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
  expect(notification.html).toContain("&lt;b&gt;x&lt;/b&gt;");
});

it("sends an auto reply only for email contacts", () => {
  expect(
    buildMails({ name: "A", contact: "a@b.de", message: "hallo hallo", language: "de" }, env).autoReply
  ).not.toBeNull();
  expect(
    buildMails({ name: "A", contact: "0151 2594 0453", message: "hallo hallo", language: "de" }, env)
      .autoReply
  ).toBeNull();
});

it("addresses Florian and signs as Florian", () => {
  const { notification, autoReply } = buildMails(
    { name: "A", company: "Müller GmbH", contact: "a@b.de", message: "hallo hallo", language: "de" },
    env
  );
  expect(notification.to).toBe("florian@codetastic.io");
  expect(notification.subject).toBe("Erstgespräch-Anfrage: A (Müller GmbH)");
  expect(autoReply!.html).toContain("Florian Klotz");
  expect(autoReply!.html).toContain("innerhalb eines Werktags");
  expect(JSON.stringify(autoReply)).not.toContain("Martina");
});

it("helpers", () => {
  expect(escapeHtml(`a&b<c>"d'`)).toBe("a&amp;b&lt;c&gt;&quot;d&#39;");
  expect(isEmail("x@y.de")).toBe(true);
  expect(isEmail("+49 151")).toBe(false);
});

it("rejects contact values that only look like email addresses", () => {
  for (const bad of ["<max@firma.de>", "max@firma.de;", "max@firma.de,", "max@firma.de/0151123", "max@firma", "@firma.de"]) {
    expect(isEmail(bad), bad).toBe(false);
  }
  for (const good of ["max.mustermann@firma-gmbh.de", "max+x@sub.firma.co.uk", " Max@Firma.DE "]) {
    expect(isEmail(good), good).toBe(true);
  }
});

it("does not set replyTo for non-email contacts", () => {
  const { notification } = buildMails({ name: "A", contact: "<max@firma.de>", message: "hallo hallo", language: "de" }, env);
  expect(notification.replyTo).toBeUndefined();
});

it("does not echo the visitor's message in the auto reply (no backscatter)", () => {
  const { autoReply } = buildMails(
    { name: "A", contact: "a@b.de", message: "UNIQUE-MESSAGE-TEXT-123", language: "de" },
    env
  );
  expect(autoReply!.html).not.toContain("UNIQUE-MESSAGE-TEXT-123");
});
