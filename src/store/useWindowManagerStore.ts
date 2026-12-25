import { create } from 'zustand'

interface WindowItem {
    id: string
    isMinimized: boolean
}

interface WindowManagerState {
    windowsOpen: WindowItem[]
    openWindow: (id: string) => void
    closeWindow: (id: string) => void
    bringToFront: (id: string) => void
    toggleMinimized: (id: string) => void
}

export const useWindowManagerStore = create<WindowManagerState>((set) => ({
    windowsOpen: [],

    openWindow: (id: string) =>
        set((state) => {
            const existing = state.windowsOpen.find((win) => win.id === id)
            const windows = state.windowsOpen.filter((win) => win.id !== id)

            return {
                windowsOpen: [
                    ...windows,
                    existing ? { ...existing, isMinimized: false } : { id, isMinimized: false },
                ],
            }
        }),

    closeWindow: (id: string) =>
        set((state) => ({
            windowsOpen: state.windowsOpen.filter((win) => win.id !== id),
        })),

    bringToFront: (id: string) =>
        set((state) => {
            const target = state.windowsOpen.find((win) => win.id === id)
            if (!target) return state

            return {
                windowsOpen: [
                    ...state.windowsOpen.filter((win) => win.id !== id),
                    { ...target, isMinimized: false },
                ],
            }
        }),

    toggleMinimized: (id: string) =>
        set((state) => ({
            windowsOpen: state.windowsOpen.map((win) =>
                win.id === id ? { ...win, isMinimized: !win.isMinimized } : win
            ),
        })),
}))
