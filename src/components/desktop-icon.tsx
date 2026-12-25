"use client"

import Image from "next/image"
import type { DesktopEntry } from "@/data/files"

interface Props {
    entry: DesktopEntry
    onOpen: (entry: DesktopEntry) => void
}

export default function DesktopIcon({ entry, onOpen }: Props) {
    return (
        <button
            type="button"
            onClick={() => onOpen(entry)}
            aria-label={`Open ${entry.title}`}
            className="flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-xl px-2 py-3 text-center text-sm text-white transition-colors hover:bg-white/15 focus-visible:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:bg-white/20"
        >
            <Image
                src={entry.icon}
                alt=""
                draggable={false}
                loading={entry.id === "folder:images" ? "eager" : "lazy"}
                className="h-12 w-12 object-contain drop-shadow-md"
            />
            <span className="max-w-full text-sm wrap-break-word leading-tight drop-shadow-md">
                {entry.title}
            </span>
        </button>
    )
}
