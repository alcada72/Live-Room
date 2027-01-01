import en from "./langs/en";
import fr from "./langs/fr";
import pt from "./langs/pt";

type Dictionary = Record<string, string>;

export type Langs = "en" | "pt" | "fr";

type Translation = Record<Langs, Partial<Dictionary>>;

const translations = {
  en,
  pt,
  fr,
} satisfies Translation;

export type TranslationKey = keyof typeof en;

export function t(key: TranslationKey, lang: Langs): string {
  const dictionary = translations[lang] ?? translations.en;

  return dictionary[key] ?? translations.en[key] ?? key;
}
