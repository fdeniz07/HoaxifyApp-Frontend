
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./translations/en.json";
import tr from "./translations/tr.json";
import de from "./translations/de.json";

const browserLanguage = navigator.language?.split("-")[0] || "en";

const savedLanguage = localStorage.getItem("lang");

const supportedLanguages = ["en", "tr", "de"];

const initialLanguage = supportedLanguages.includes(savedLanguage)
  ? savedLanguage
  : supportedLanguages.includes(browserLanguage)
    ? browserLanguage
    : "en";

export const i18nInstance = i18n.use(initReactI18next);

i18nInstance.init({
  resources: {
    en: { translation: en },
    tr: { translation: tr },
    de: { translation: de },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});
