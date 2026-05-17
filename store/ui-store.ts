import { create } from "zustand";

type UiState = {
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
};

export const useUiStore = create<UiState>((set) => ({
  theme: "system",
  setTheme: (theme) => set({ theme }),
}));
