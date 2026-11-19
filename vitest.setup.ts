import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import i18n from "./src/i18n";

i18n.changeLanguage("de");

afterEach(() => {
  cleanup();
  i18n.changeLanguage("de");
});
