"use client"

import DesktopIcon from "@/components/desktop-icon"
import StartMenu from "@/components/start-menu"
import TaskBar from "@/components/taskbar"
import WindowManager from "@/components/window-manager"
import { files, type DesktopEntry } from "@/data/files"
import { useTaskbarStore } from "@/store/useTaskBarStore"
import { useWindowManagerStore } from "@/store/useWindowManagerStore"

export default function Home() {
  const openWindow = useWindowManagerStore(state => state.openWindow)
  const closeMenu = useTaskbarStore(state => state.closeMenu)
  const openEntry = (entry: DesktopEntry) => {
    if (entry.type === "file") return
    openWindow(entry.id)
    closeMenu()
  }

  return (
    <div className="desktop-shell flex h-dvh w-full flex-col overflow-hidden bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat">
      <main className="desktop-workspace relative min-h-0 flex-1 overflow-hidden p-3 sm:p-5">
        <div className="desktop-icons relative z-10 grid content-start gap-1">
          {files.map(entry => (
            <DesktopIcon
              key={entry.id}
              entry={entry}
              onOpen={openEntry}
            />
          ))}
        </div>
        <WindowManager />
        <StartMenu openEntry={openEntry} />
      </main>
      <TaskBar />
    </div>
  )
}
