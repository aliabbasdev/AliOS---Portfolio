import Image, { StaticImageData } from "next/image"

type Props = {
    src: StaticImageData
    onClick?: () => void
    id?: string
}

export default function TaskBarIcon({ id, src, onClick }: Props) {
    return (
        <button onClick={onClick} id={id}>
            <Image src={src} alt="taskbar-icon" loading="eager" className="w-9 h-9 p-1 mx-1 hover:cursor-pointer hover:bg-gray-700 hover:rounded" />
        </button>
    )
}