import Image from "next/image"
import type { DesktopEntry } from "@/data/files"

interface Props {
    entry: DesktopEntry
    openEntry: (entry: DesktopEntry) => void
}

export default function File({ entry, openEntry }: Props) {
    return (
        <button
            type="button"
            onClick={() => openEntry(entry)}
            aria-label={`Open ${entry.title}`}
            className="flex min-h-24 min-w-0 flex-col items-center justify-center gap-2 rounded-xl p-3 text-center text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
            <Image
                src={entry.icon}
                alt=""
                draggable={false}
                className="h-12 w-12 object-contain"
            />
            <span className="max-w-full wrap-break-word leading-tight">{entry.title}</span>
        </button>
    )
}