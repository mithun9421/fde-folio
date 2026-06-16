import { create } from "zustand";

interface AppState {
  loaderDone: boolean;
  terminalOpen: boolean;
  setLoaderDone: () => void;
  setTerminalOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  loaderDone: false,
  terminalOpen: false,
  setLoaderDone: () => set({ loaderDone: true }),
  setTerminalOpen: (terminalOpen) => set({ terminalOpen }),
}));
