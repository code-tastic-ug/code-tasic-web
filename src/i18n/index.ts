
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import de from './locales/de.json';

// Only initialize if not already initialized (prevents double initialization)
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        de: { translation: de }
      },
      fallbackLng: 'en',
      lng: 'en', // Set default language to prevent hydration issues
      interpolation: {
        escapeValue: false
      },
      react: {
        useSuspense: false // Disable suspense to prevent hydration issues
      }
    });
}

export default i18n;
