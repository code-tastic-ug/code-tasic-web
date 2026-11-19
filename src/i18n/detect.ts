export type Lang = "de" | "en";

const STORAGE_KEY = "i18nextLng";

const normalise = (value: string | null | undefined): Lang | null => {
  if (!value) return null;
  const lower = value.toLowerCase();
  if (lower.startsWith("en")) return "en";
  if (lower.startsWith("de")) return "de";
  return null;
};

/**
 * Runs in the browser after hydration. Server and first client render always
 * use German (see i18n/index.ts); this decides whether to switch afterwards.
 */
export function detectLanguage(): Lang {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    stored = null;
  }
  return normalise(stored) ?? normalise(navigator.language) ?? "de";
}

export function rememberLanguage(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Speicher nicht verfügbar (z. B. privater Modus): dann eben nicht merken.
  }
}
