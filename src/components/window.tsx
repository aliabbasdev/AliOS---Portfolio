"use client"

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import Image from "next/image"
import { Maximize2, Minus, X } from "lucide-react"
import { useWindowManagerStore } from "@/store/useWindowManagerStore"
import type { DesktopEntry } from "@/data/files"
import File from "./file"
import FileViewer from "./file-viewer"

interface Props {
    entry: DesktopEntry
    closeWindow: (id: string) => void
    zIndex: number
    openEntry: (entry: DesktopEntry) => void
}

export default function Window({ entry, closeWindow, zIndex, openEntry }: Props) {
    const bringToFront = useWindowManagerStore(state => state.bringToFront)
    const toggleMinimized = useWindowManagerStore(state => state.toggleMinimized)
    const isMinimized = useWindowManagerStore(
        state => state.windowsOpen.find(window => window.id === entry.id)?.isMinimized ?? false
    )
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isDragging, setIsDragging] = useState(false)
    const [isMaximized, setIsMaximized] = useState(false)
    const dragOffset = useRef({ x: 0, y: 0 })
    const frameRef = useRef<HTMLDivElement>(null)

    const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if ((event.target as HTMLElement).closest("button") || window.innerWidth < 640) return

        const frame = frameRef.current
        if (!frame || isMaximized) return

        const rect = frame.getBoundingClientRect()
        const baseLeft = (window.innerWidth - rect.width) / 2
        const baseTop = (window.innerHeight - 56 - rect.height) / 2

        event.currentTarget.setPointerCapture(event.pointerId)
        setIsDragging(true)
        bringToFront(entry.id)

        dragOffset.current = {
            x: event.clientX - rect.left + baseLeft,
            y: event.clientY - rect.top + baseTop,
        }
    }

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!isDragging || !frameRef.current) return

        const rect = frameRef.current.getBoundingClientRect()
        const baseLeft = (window.innerWidth - rect.width) / 2
        const baseTop = (window.innerHeight - 56 - rect.height) / 2
        const minX = 12 - baseLeft
        const maxX = window.innerWidth - rect.width - 12 - baseLeft
        const minY = 12 - baseTop
        const maxY = window.innerHeight - 68 - rect.height - baseTop
        const nextX = event.clientX - dragOffset.current.x
        const nextY = event.clientY - dragOffset.current.y

        setPosition({
            x: Math.max(minX, Math.min(maxX, nextX)),
            y: Math.max(minY, Math.min(maxY, nextY)),
        })
    }

    const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!isDragging) return
        setIsDragging(false)
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }
    }

    const frameStyle = isMaximized
        ? {
            left: "0",
            top: "0",
            width: "100vw",
            height: "calc(100dvh - 56px)",
            transform: "none",
        }
        : {
            left: "50%",
            top: "calc((100dvh - 56px) / 2)",
            width: "min(900px, calc(100vw - 32px))",
            height: "min(680px, calc(100dvh - 104px))",
            transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
        }

    return (
        <div
            ref={frameRef}
            role="dialog"
            aria-modal="false"
            aria-labelledby={`window-title-${entry.id}`}
            aria-hidden={isMinimized}
            onPointerDown={() => bringToFront(entry.id)}
            style={{ ...frameStyle, zIndex }}
            className={`window-frame fixed flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-950/95 text-white shadow-2xl shadow-black/40 backdrop-blur-xl ${isMinimized ? "invisible pointer-events-none" : "visible pointer-events-auto"
                }`}
        >
            <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`flex h-12 shrink-0 items-center justify-between border-b border-white/10 bg-white/5 px-3 select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"
                    }`}
            >
                <div className="flex min-w-0 items-center gap-2">
                    <Image src={entry.icon} alt="" className="h-5 w-5 object-contain" />
                    <p id={`window-title-${entry.id}`} className="truncate text-sm font-medium">
                        {entry.title}
                    </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                    <button
                        type="button"
                        aria-label={`Minimize ${entry.title}`}
                        onClick={() => toggleMinimized(entry.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
                    >
                        <Minus size={17} />
                    </button>
                    <button
                        type="button"
                        aria-label={isMaximized ? "Restore window" : "Maximize window"}
                        onClick={() => setIsMaximized(maximized => !maximized)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
                    >
                        <Maximize2 size={15} />
                    </button>
                    <button
                        type="button"
                        aria-label={`Close ${entry.title}`}
                        onClick={() => closeWindow(entry.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-rose-500 hover:text-white focus-visible:outline-2 focus-visible:outline-rose-300"
                    >
                        <X size={17} />
                    </button>
                </div>
            </div>

            <div className="min-h-0 flex-1 overflow-auto">
                {entry.type === "folder" ? (
                    entry.children.length > 0 ? (
                        <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-1 p-4 sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))]">
                            {entry.children.map(child => (
                                <File key={child.id} entry={child} openEntry={openEntry} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-slate-400">
                            <Image src={entry.icon} alt="" className="h-12 w-12 object-contain opacity-70" />
                            <p className="text-sm">This folder is empty.</p>
                        </div>
                    )
                ) : entry.type === "application" ? (
                    <div className="h-full overflow-auto p-4 sm:p-6">
                        <entry.component />
                    </div>
                ) : (
                    <div className="h-full p-4 sm:p-6">
                        <FileViewer entry={entry} />
                    </div>
                )}
            </div>
        </div>
    )
}
