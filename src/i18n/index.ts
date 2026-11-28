import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import de from "./locales/de.json";

// Deterministic start language: the server and the first client render must
// produce identical markup. Browser detection happens after hydration in
// pages/_app.tsx via detectLanguage().
if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      de: { translation: de },
    },
    lng: "de",
    fallbackLng: "de",
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
} else {
  // Dev server hot reload re-evaluates this module with fresh JSON while the
  // i18next singleton (and the server render) keeps the old resources. Replacing
  // the bundles keeps server and client markup identical after a locale edit.
  i18n.addResourceBundle("de", "translation", de, true, true);
  i18n.addResourceBundle("en", "translation", en, true, true);
}

export default i18n;
