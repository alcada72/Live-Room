import { useLanguageStore } from "@/store/i18n.store";
import { t, type TranslationKey } from "./i18n";

function tr(key: TranslationKey): string {
  const lang = useLanguageStore.getState().lang;

  return t(key, lang);
}

export default tr;
