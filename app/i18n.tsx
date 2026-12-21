"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import english from "./translations/en.json";

export type Language = "de" | "en";
const storageKey = "performancelifter-language";
let currentLanguage: Language = "de";
const listeners = new Set<() => void>();
function getLanguage(): Language {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === "en" || stored === "de" ? stored : currentLanguage;
  } catch {
    return currentLanguage;
  }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "de", setLanguage: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    () => "de" as Language,
  );
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  function setLanguage(value: Language) {
    currentLanguage = value;
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      /* Keep the selection for this visit. */
    }
    listeners.forEach((listener) => listener());
  }
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
export function useTranslator() {
  const { language } = useLanguage();
  const translations: Record<string, string> = english;
  return (text: string) =>
    language === "en" ? (translations[text] ?? text) : text;
}
