"use client"

import { getDesktopEntry, type DesktopEntry } from "@/data/files"
import { useWindowManagerStore } from "@/store/useWindowManagerStore"
import Window from "./window"

export default function WindowManager() {
    const windowsOpen = useWindowManagerStore(state => state.windowsOpen)
    const openWindow = useWindowManagerStore(state => state.openWindow)
    const closeWindow = useWindowManagerStore(state => state.closeWindow)

    const openEntry = (entry: DesktopEntry) => {
        openWindow(entry.id)
    }

    return (
        <>
            {windowsOpen.map((window, index) => {
                const entry = getDesktopEntry(window.id)
                if (!entry) return null

                return (
                    <Window
                        key={window.id}
                        entry={entry}
                        closeWindow={closeWindow}
                        openEntry={openEntry}
                        zIndex={40 + index}
                    />
                )
            })}
        </>
    )
}
