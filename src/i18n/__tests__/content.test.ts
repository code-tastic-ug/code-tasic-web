import de from "../locales/de.json";

it("carries the spec's prices", () => {
  expect(de.services.items.analysis.price).toBe("4.900 € netto");
  expect(de.services.items.assistants.price).toBe("ab 9.900 € netto");
  expect(de.services.items.software.price).toBe("Angebot nach Analyse");
  expect(de.services.items.operations.price).toBe("ab 490 € / Monat");
});

it("uses the spec's headline and founding year", () => {
  expect(de.hero.titleHighlight).toBe("wirklich ankommt.");
  expect(de.about.text).toContain("seit 2011");
  expect(de.contact.email).toBe("florian@codetastic.io");
});

it("contains no unbacked claims", () => {
  const all = JSON.stringify(de);
  for (const banned of ["50+", "99%", "99 %", "24/7", "100%", "Martina", "martina@"]) {
    expect(all).not.toContain(banned);
  }
});
