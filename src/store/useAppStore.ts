import { create } from "zustand";

export type CursorVariant = "default" | "hover" | "text" | "drag" | "hidden";

export interface AppState {
  // Preloader state
  loaderProgress: number; // 0 to 100
  isLoaded: boolean;

  // Global Navigation & UI
  isMenuOpen: boolean;

  // Custom Cursor
  cursorVariant: CursorVariant;
  cursorText: string;

  // Theme
  theme: "dark" | "light";

  // Actions
  setLoaderProgress: (progress: number) => void;
  setLoaded: (loaded: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  setCursorVariant: (variant: CursorVariant, text?: string) => void;
  setTheme: (theme: "dark" | "light") => void;
}

export const useAppStore = create<AppState>((set) => ({
  loaderProgress: 0,
  isLoaded: false,
  isMenuOpen: false,
  cursorVariant: "default",
  cursorText: "",
  theme: "dark",

  setLoaderProgress: (progress) =>
    set(() => ({
      loaderProgress: Math.min(100, Math.max(0, progress)),
    })),

  setLoaded: (loaded) => set(() => ({ isLoaded: loaded })),

  setMenuOpen: (open) => set(() => ({ isMenuOpen: open })),

  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),

  setCursorVariant: (variant, text = "") =>
    set(() => ({
      cursorVariant: variant,
      cursorText: text,
    })),

  setTheme: (theme) => set(() => ({ theme })),
}));

