import { create } from 'zustand'

/**
 * Zustand store for UI state (modals, theme).
 * Kept separate from canvasStore to avoid unnecessary re-renders.
 */
export const useUIStore = create((set) => ({
  theme:      'light',
  showExport: false,
  showTpl:    true,

  setTheme:      (theme)      => set({ theme }),
  toggleTheme:   ()           => set(s => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
  setShowExport: (v)          => set({ showExport: v }),
  setShowTpl:    (v)          => set({ showTpl: v }),
  closeAll:      ()           => set({ showExport: false, showTpl: false }),
}))
