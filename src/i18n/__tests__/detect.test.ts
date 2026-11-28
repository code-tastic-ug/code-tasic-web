import { vi } from "vitest";
import i18n from "..";
import { detectLanguage } from "../detect";

it("initialises with German so server and client render the same markup", () => {
  expect(i18n.options.lng).toBe("de");
});

it("detects English from the browser when nothing is stored", () => {
  localStorage.removeItem("i18nextLng");
  vi.spyOn(navigator, "language", "get").mockReturnValue("en-US");
  expect(detectLanguage()).toBe("en");
  vi.restoreAllMocks();
});

it("prefers a stored choice over the browser language", () => {
  localStorage.setItem("i18nextLng", "de");
  vi.spyOn(navigator, "language", "get").mockReturnValue("en-US");
  expect(detectLanguage()).toBe("de");
  localStorage.removeItem("i18nextLng");
  vi.restoreAllMocks();
});

it("falls back to German for other languages", () => {
  localStorage.removeItem("i18nextLng");
  vi.spyOn(navigator, "language", "get").mockReturnValue("fr-FR");
  expect(detectLanguage()).toBe("de");
  vi.restoreAllMocks();
});
