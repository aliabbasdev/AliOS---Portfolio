import { create } from 'zustand'

type TaskbarState = {
    isMenuOpen: boolean
    toggleMenu: () => void
    closeMenu: () => void
}

export const useTaskbarStore = create<TaskbarState>((set) => ({
    isMenuOpen: false,
    toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
    closeMenu: () => set({ isMenuOpen: false }),
}))
