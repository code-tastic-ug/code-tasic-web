import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import de from "./locales/de.json";

// Only initialize if not already initialized (prevents double initialization)
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        de: { translation: de },
      },
      fallbackLng: "de", // German as default fallback
      // Remove lng to enable browser language detection
      detection: {
        // Configure language detection options
        order: ["localStorage", "navigator", "htmlTag"],
        lookupLocalStorage: "i18nextLng",
        caches: ["localStorage"],
        excludeCacheFor: ["cimode"], // Don't cache in development mode
      },
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false, // Disable suspense to prevent hydration issues
      },
    });
}

export default i18n;
