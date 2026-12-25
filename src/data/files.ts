import type { ComponentType } from "react"
import type { StaticImageData } from "next/image"
import {
    FolderIcon,
    PortfolioIcon,
    ProfileIcon,
    TextFileIcon,
} from "@/images"

interface EntryBase {
    id: string
    title: string
    icon: StaticImageData
}

export interface FolderEntry extends EntryBase {
    type: "folder"
    children: DesktopEntry[]
}

export interface ApplicationEntry extends EntryBase {
    type: "application"
    component: ComponentType
}

export interface TextFileEntry extends EntryBase {
    type: "file"
    fileType: "text"
    content: string
}

export interface ImageFileEntry extends EntryBase {
    type: "file"
    fileType: "image"
    source: string | StaticImageData
}

export type FileEntry = TextFileEntry | ImageFileEntry
export type DesktopEntry = FolderEntry | ApplicationEntry | FileEntry

const slugify = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

const applicationComponents = import.meta.glob<ComponentType>(
    "../applications/*.tsx",
    { eager: true, import: "default" }
)

const applicationIcons = import.meta.glob<StaticImageData>(
    [
        "../applications/icons/*.png",
        "../applications/icons/*.jpg",
        "../applications/icons/*.jpeg",
        "../applications/icons/*.webp",
    ],
    { eager: true, import: "default" }
)

const applicationIconsBySlug: Record<string, StaticImageData> = Object.fromEntries(
    Object.entries(applicationIcons).map(([path, icon]) => {
        const fileName = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? ""
        return [slugify(fileName), icon]
    })
)

const applications: ApplicationEntry[] = Object.entries(applicationComponents).map(
    ([path, component]) => {
        const fileName = path.split("/").pop()?.replace(/\.tsx$/, "") ?? "application"
        const slug = slugify(fileName)
        const title = slug
            .split("-")
            .filter(Boolean)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")

        return {
            id: `app:${slug}`,
            title,
            icon: applicationIconsBySlug[slug] ?? PortfolioIcon,
            type: "application",
            component,
        }
    }
)

const folders: FolderEntry[] = [
    {
        id: "folder:images",
        title: "Images",
        icon: FolderIcon,
        type: "folder",
        children: [
            {
                id: "file:profile-image",
                title: "profile.jpeg",
                icon: ProfileIcon,
                type: "file",
                fileType: "image",
                source: ProfileIcon,
            },
        ],
    },
    {
        id: "folder:about-me",
        title: "About Me",
        icon: FolderIcon,
        type: "folder",
        children: [
            {
                id: "file:experiences",
                title: "experiences.txt",
                icon: TextFileIcon,
                type: "file",
                fileType: "text",
                content:
                    "Experience\n==========\n\nI've worked mostly as a freelancer, collaborating on apps, websites, and student projects. I enjoy learning new technologies, sharing ideas with a team, and seeing a project through from its first sketch to a working product.\n\nI'm currently based in Syria and looking for my next opportunity.",
            },
            {
                id: "file:projects",
                title: "projects.txt",
                icon: TextFileIcon,
                type: "file",
                fileType: "text",
                content:
                    "Selected Projects\n=================\n\nWIU Student App\n---------------\nA student companion app for Wadi International University, bringing marks, courses, university services, and announcements together in one place.\nType: University services - Mobile\nStack: Flutter, Dart, Firebase\nHighlight: Used by 1,200+ students\n\nSanabel\n-------\nA mobile app built for a honey products retailer, with a product-focused experience tailored to the Sanabel brand.\nType: Retail - Mobile\nStack: React Native, TypeScript, Supabase\nHighlight: Retail mobile app\n\nFreelancer Hiring Platform\n--------------------------\nA website for a German-Syrian startup focused on connecting businesses with freelancers.\nType: Startup - Web\nStack: React, TypeScript, Web development\nHighlight: German-Syrian startup\n\nUniversity Projects\n-------------------\nA collection of university projects made for students as a freelancer, exploring application development, databases, and software engineering.\nType: Coursework - Full stack\nStack: Python, C#, SQL, React\nHighlight: Learning by building",
            },
            {
                id: "file:tools",
                title: "tools.txt",
                icon: TextFileIcon,
                type: "file",
                fileType: "text",
                content:
                    "Tools & Technologies\n====================\n\nLanguages\n---------\nDart, TypeScript, JavaScript, Python, C#, GDScript, SQL, HTML, CSS, Bash / Shell\n\nFrontend & UI Libraries\n-----------------------\nReact, Next.js, React Native, Flutter, Tailwind CSS, shadcn/ui, Material UI (MUI), Radix UI, Framer Motion, Three.js, React Three Fiber, GSAP, TanStack Query, Zustand, Redux Toolkit, Vite, Responsive design\n\nBackend & APIs\n--------------\nNode.js, Express, NestJS, Flask, FastAPI, .NET / ASP.NET, REST APIs, GraphQL, WebSockets, tRPC, Prisma, TypeORM, SQLAlchemy, Auth (JWT / OAuth2)\n\nData & Infrastructure\n----------------------\nPostgreSQL, MySQL, MongoDB, Redis, Firebase, Supabase, Docker, Docker Compose, Git, GitHub Actions (CI/CD), Linux, Nginx, Vercel, Cloudflare, AWS (Basics)\n\nDesign, AI & Tooling\n--------------------\nFigma, Photoshop, VN, OpenAI, PyTorch, RAG / Vector DBs, Playwright / Vitest, Postman / Swagger, Monorepo (Turborepo)",
            },
            {
                id: "file:contact",
                title: "contact.txt",
                icon: TextFileIcon,
                type: "file",
                fileType: "text",
                content:
                    "Contact\n=======\n\nAli F. Abbas\nFull-Stack Engineer\n\nEmail: alifuadabbas2@gmail.com\nLinkedIn: https://www.linkedin.com/in/alidotjs/\nLocation: Syria\nAvailability: Open to opportunities; currently looking for a job.",
            },
            {
                id: "file:certificates",
                title: "certificates.txt",
                icon: TextFileIcon,
                type: "file",
                fileType: "text",
                content:
                    "Certificates\n============\n\nMeta Front-End Developer Specialization\nIssuer: Meta - Coursera\nhttps://www.coursera.org/account/accomplishments/specialization/2RMG8VT36DMW\n\nMeta Front-End Developer Certificate\nIssuer: Credly badge\nhttps://www.credly.com/badges/b6515ccb-1ed6-40a3-ae8a-6f81d5bd0e88/linked_in_profile\n\nDeveloping Back-End Apps with Node.js and Express\nIssuer: IBM - Coursera\nhttps://www.coursera.org/account/accomplishments/verify/ZMNPPPKC2XRN\n\nPresent with Purpose: Create/Deliver Effective Presentations\nIssuer: Coursera\nhttps://www.coursera.org/account/accomplishments/verify/4HVGJ3FFGPKQ",
            },
        ],
    }
]

export const files: DesktopEntry[] = [...folders, ...applications]

export function getDesktopEntry(id: string) {
    const findEntry = (entries: DesktopEntry[]): DesktopEntry | undefined => {
        for (const entry of entries) {
            if (entry.id === id) return entry
            if (entry.type === "folder") {
                const child = findEntry(entry.children)
                if (child) return child
            }
        }
        return undefined
    }

    return findEntry(files)
}
