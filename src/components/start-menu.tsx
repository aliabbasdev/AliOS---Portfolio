"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { Search } from "lucide-react"
import { files, type DesktopEntry } from "@/data/files"
import { useTaskbarStore } from "@/store/useTaskBarStore"

interface Props {
    openEntry: (entry: DesktopEntry) => void
}

export default function StartMenu({ openEntry }: Props) {
    const isMenuOpen = useTaskbarStore(state => state.isMenuOpen)
    const closeMenu = useTaskbarStore(state => state.closeMenu)
    const menuRef = useRef<HTMLDivElement>(null)
    const [query, setQuery] = useState("")
    const availableEntries = useMemo(
        () => files.filter(entry => entry.type !== "file"),
        []
    )
    const results = availableEntries.filter(entry =>
        entry.title.toLowerCase().includes(query.trim().toLowerCase())
    )

    useEffect(() => {
        if (!isMenuOpen) return

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target
            if (
                target instanceof Element &&
                !menuRef.current?.contains(target) &&
                !target.closest("#data-start-button")
            ) {
                closeMenu()
            }
        }

        document.addEventListener("pointerdown", handlePointerDown)
        return () => document.removeEventListener("pointerdown", handlePointerDown)
    }, [isMenuOpen, closeMenu])

    if (!isMenuOpen) return null

    return (
        <div
            ref={menuRef}
            className="start-menu fixed bottom-[4.5rem] left-1/2 z-[90] flex max-h-[min(34rem,calc(100dvh-6rem))] w-[min(30rem,calc(100vw-1.5rem))] -translate-x-1/2 flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-950/90 p-5 text-white shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-7"
        >
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3 focus-within:border-blue-300/70">
                <Search size={18} className="shrink-0 text-slate-300" aria-hidden="true" />
                <input
                    type="search"
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
                    placeholder="Search apps and folders"
                    aria-label="Search apps and folders"
                />
            </div>

            <div className="mt-6 flex items-center justify-between">
                <h2 className="text-sm font-semibold tracking-wide text-slate-200">
                    {query ? "Search results" : "Pinned"}
                </h2>
                <span className="text-xs text-slate-400">{results.length} items</span>
            </div>

            <div className="mt-3 grid min-h-0 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
                {results.map(entry => (
                    <button
                        key={entry.id}
                        type="button"
                        onClick={() => openEntry(entry)}
                        className="flex min-w-0 items-center gap-3 rounded-xl p-3 text-left transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-300"
                    >
                        <Image src={entry.icon} alt="" className="h-9 w-9 shrink-0 object-contain" />
                        <span className="truncate text-sm">{entry.title}</span>
                    </button>
                ))}
                {results.length === 0 && (
                    <p className="col-span-full px-3 py-8 text-center text-sm text-slate-400">
                        No apps or folders found.
                    </p>
                )}
            </div>
        </div>
    )
}
