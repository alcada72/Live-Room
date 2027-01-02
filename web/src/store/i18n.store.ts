import type { Langs } from "@/shared/i18n";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface LanguageState {
  lang: Langs;
  setLanguage: (lang: Langs) => void;
  switchLanguage: () => void;
}

const secureStorage = {
  getItem: (name: string) => {
    return localStorage.getItem(name);
  },

  setItem: (name: string, value: string) => {
    localStorage.setItem(name, value);
  },

  removeItem: (name: string) => {
    localStorage.removeItem(name);
  },
};

const languages: Langs[] = ["pt", "en", "fr"];

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: "en",

      setLanguage: (lang) => {
        set({ lang });
      },

      switchLanguage: () => {
        set((state) => {
          const currentIndex = languages.indexOf(state.lang);
          const nextIndex = (currentIndex + 1) % languages.length;

          return {
            lang: languages[nextIndex],
          };
        });
      },
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => secureStorage),
    },
  ),
);
