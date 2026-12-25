"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { WindowsIcon } from "@/images"
import { getDesktopEntry } from "@/data/files"
import { useTaskbarStore } from "@/store/useTaskBarStore"
import { useWindowManagerStore } from "@/store/useWindowManagerStore"

function TaskbarClock() {
    const [now, setNow] = useState<Date | null>(null)

    useEffect(() => {
        const updateClock = () => setNow(new Date())
        updateClock()
        const interval = window.setInterval(updateClock, 30_000)
        return () => window.clearInterval(interval)
    }, [])

    const time = now
        ? new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(now)
        : "--:--"
    const date = now
        ? new Intl.DateTimeFormat(undefined, {
            year: "numeric",
            month: "numeric",
            day: "numeric",
        }).format(now)
        : "--/--/----"

    return (
        <time
            dateTime={now?.toISOString()}
            aria-label={now ? `${time}, ${date}` : "Local date and time"}
            className="absolute right-3 flex min-w-16 flex-col items-center justify-center rounded-lg px-1 py-1 text-center leading-tight text-white hover:bg-white/10"
        >
            <span className="text-xs font-medium">{time}</span>
            <span className="mt-0.5 text-[0.65rem] text-slate-300">{date}</span>
        </time>
    )
}

export default function TaskBar() {
    const toggleMenu = useTaskbarStore(state => state.toggleMenu)
    const toggleMinimized = useWindowManagerStore(state => state.toggleMinimized)
    const windowsOpen = useWindowManagerStore(state => state.windowsOpen)

    return (
        <div className="taskbar relative z-100 flex h-14 shrink-0 items-center border-t border-white/10 bg-slate-950/75 px-2 text-white shadow-[0_-8px_32px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <div className="taskbar-launchers absolute left-1/2 flex min-w-0 -translate-x-1/2 items-center gap-1 overflow-x-auto">
                <button
                    type="button"
                    id="data-start-button"
                    onClick={toggleMenu}
                    aria-label="Open Start menu"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-300"
                >
                    <Image src={WindowsIcon} alt="" className="h-8 w-8 object-contain" />
                </button>

                {windowsOpen.length > 0 && (
                    <>
                        <span className="mx-1 h-7 w-px shrink-0 bg-white/20" aria-hidden="true" />
                        {windowsOpen.map(window => {
                            const entry = getDesktopEntry(window.id)
                            if (!entry) return null

                            return (
                                <button
                                    key={window.id}
                                    type="button"
                                    onClick={() => toggleMinimized(window.id)}
                                    aria-label={`${window.isMinimized ? "Restore" : "Minimize"} ${entry.title}`}
                                    aria-pressed={!window.isMinimized}
                                    title={entry.title}
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-blue-300 ${window.isMinimized ? "opacity-60 hover:bg-white/10" : "bg-white/10 hover:bg-white/15"
                                        }`}
                                >
                                    <Image src={entry.icon} alt="" className="h-8 w-8 object-contain" />
                                </button>
                            )
                        })}
                    </>
                )}
            </div>
            <TaskbarClock />
        </div>
    )
}
