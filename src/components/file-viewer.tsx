import Image from "next/image"
import type { FileEntry } from "@/data/files"

interface Props {
    entry: FileEntry
}

export default function FileViewer({ entry }: Props) {
    if (entry.fileType === "text") {
        const lineCount = entry.content.split("\n").length

        return (
            <section
                aria-label={`Read-only text editor for ${entry.title}`}
                className="flex h-full min-h-64 flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-950"
            >
                <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/10 px-4 text-xs text-slate-400">
                    <span>Plain text</span>
                    <span className="rounded-full bg-white/5 px-2 py-1 uppercase tracking-wider">
                        Read only
                    </span>
                </div>
                <div className="grid min-h-0 flex-1 grid-cols-[2.5rem_minmax(0,1fr)] overflow-auto py-4 font-mono text-sm leading-6">
                    <div className="select-none pr-3 text-right text-slate-600" aria-hidden="true">
                        {Array.from({ length: lineCount }, (_, index) => (
                            <div key={index}>{index + 1}</div>
                        ))}
                    </div>
                    <pre className="min-w-0 whitespace-pre-wrap wrap-break-word pr-4 text-slate-200">
                        <code>{entry.content}</code>
                    </pre>
                </div>
            </section>
        )
    }

    return (
        <section
            aria-label={`Read-only image viewer for ${entry.title}`}
            className="flex h-full min-h-64 flex-col overflow-hidden rounded-xl border border-white/10 bg-black/30"
        >
            <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/10 px-4 text-xs text-slate-400">
                <span>Image preview</span>
                <span className="rounded-full bg-white/5 px-2 py-1 uppercase tracking-wider">
                    Read only
                </span>
            </div>
            <div className="relative min-h-0 flex-1">
                <Image
                    src={entry.source}
                    alt={entry.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 900px"
                    className="object-contain p-4"
                />
            </div>
            <div className="flex h-10 shrink-0 items-center border-t border-white/10 px-4 text-xs text-slate-300">
                {entry.title}
            </div>
        </section>
    )
}
