import type { Langs } from "@/shared/i18n";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface LanguageState {
  lang: Langs;
  setLanguage: (lang: Langs) => void;
  switchLanguage: () => void;
}

const secureStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return await localStorage.getItemAsync(name);
  },

  setItem: async (name: string, value: string): Promise<void> => {
    await localStorage.setItemAsync(name, value);
  },

  removeItem: async (name: string): Promise<void> => {
    await localStorage.removeItemAsync(name);
  },
};

const languages: Langs[] = ["pt", "en", "fr"];

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: "pt",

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
