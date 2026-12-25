import { ProfileIcon } from "@/images"
import {
    ArrowUpRight,
    Award,
    BriefcaseBusiness,
    Code2,
    GraduationCap,
    Link,
    Mail,
    MapPin,
    Palette,
    Sparkles,
} from "lucide-react"
import Image from "next/image"
import styles from "./portfolio.module.css"

const projects = [
    {
        number: "01",
        title: "WIU Student App",
        type: "University services · Mobile",
        description:
            "A student companion app for Wadi International University, bringing marks, courses, university services, and announcements together in one place.",
        stack: ["Flutter", "Dart", "Firebase"],
        highlight: "Used by 1,200+ students",
        accent: "from-sky-400/20 to-cyan-400/5",
    },
    {
        number: "02",
        title: "Sanabel",
        type: "Retail · Mobile",
        description:
            "A mobile app built for a honey products retailer, with a product-focused experience tailored to the Sanabel brand.",
        stack: ["React Native", "TypeScript", "Supabase"],
        highlight: "Retail mobile app",
        accent: "from-amber-400/20 to-orange-400/5",
    },
    {
        number: "03",
        title: "Freelancer Hiring Platform",
        type: "Startup · Web",
        description:
            "A website for a German-Syrian startup focused on connecting businesses with freelancers.",
        stack: ["React", "TypeScript", "Web development"],
        highlight: "German-Syrian startup",
        accent: "from-violet-400/20 to-fuchsia-400/5",
    },
    {
        number: "04",
        title: "University Projects",
        type: "Coursework · Full stack",
        description:
            "Made a collection of university projects for students as a freelancer, exploring application development, databases, and software engineering.",
        stack: ["Python", "C#", "SQL", "React"],
        highlight: "Learning by building",
        accent: "from-emerald-400/20 to-teal-400/5",
    },
]

const certificates = [
    {
        title: "Meta Front-End Developer Specialization",
        issuer: "Meta · Coursera",
        href: "https://www.coursera.org/account/accomplishments/specialization/2RMG8VT36DMW",
    },
    {
        title: "Meta Front-End Developer Certificate",
        issuer: "Credly badge",
        href: "https://www.credly.com/badges/b6515ccb-1ed6-40a3-ae8a-6f81d5bd0e88/linked_in_profile",
    },
    {
        title: "Developing Back-End Apps with Node.js and Express",
        issuer: "IBM · Coursera",
        href: "https://www.coursera.org/account/accomplishments/verify/ZMNPPPKC2XRN",
    },
    {
        title: "Present with Purpose: Create/Deliver Effective Presentations",
        issuer: "Coursera",
        href: "https://www.coursera.org/account/accomplishments/verify/4HVGJ3FFGPKQ",
    },
]

export const skillGroups = [
    {
        title: "Languages",
        icon: Code2,
        skills: [
            "Dart",
            "TypeScript",
            "JavaScript",
            "Python",
            "C#",
            "GDScript",
            "SQL",
            "HTML",
            "CSS",
            "Bash / Shell",
        ],
    },
    {
        title: "Frontend & UI Libraries",
        icon: Palette,
        skills: [
            "React",
            "Next.js",
            "React Native",
            "Flutter",
            "Tailwind CSS",
            "shadcn/ui",
            "Material UI (MUI)",
            "Radix UI",
            "Framer Motion",
            "Three.js",
            "React Three Fiber",
            "GSAP",
            "TanStack Query",
            "Zustand",
            "Redux Toolkit",
            "Vite",
            "Responsive design",
        ],
    },
    {
        title: "Backend & APIs",
        icon: Code2,
        skills: [
            "Node.js",
            "Express",
            "NestJS",
            "Flask",
            "FastAPI",
            ".NET / ASP.NET",
            "REST APIs",
            "GraphQL",
            "WebSockets",
            "tRPC",
            "Prisma",
            "TypeORM",
            "SQLAlchemy",
            "Auth (JWT / OAuth2)",
        ],
    },
    {
        title: "Data & Infrastructure",
        icon: BriefcaseBusiness,
        skills: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "Firebase",
            "Supabase",
            "Docker",
            "Docker Compose",
            "Git",
            "GitHub Actions (CI/CD)",
            "Linux",
            "Nginx",
            "Vercel",
            "Cloudflare",
            "AWS (Basics)",
        ],
    },
    {
        title: "Design, AI & Tooling",
        icon: Palette,
        skills: [
            "Figma",
            "Photoshop",
            "VN",
            "OpenAI",
            "PyTorch",
            "RAG / Vector DBs",
            "Playwright / Vitest",
            "Postman / Swagger",
            "Monorepo (Turborepo)",
        ],
    },
]

function SectionHeading({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string
    title: string
    description?: string
}) {
    return (
        <div className="mb-6 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                {eyebrow}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
            {description && <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>}
        </div>
    )
}

export default function Portfolio() {
    return (
        <main className={`${styles.page} mx-auto w-full max-w-6xl space-y-16 px-5 py-8 text-slate-200 sm:px-8 sm:py-10 lg:space-y-20`}>
            <header className="flex items-center justify-between border-b border-white/10 pb-5">
                <a href="#home" className="flex items-center gap-3" aria-label="Ali F. Abbas home">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-sm font-bold text-cyan-200 ring-1 ring-cyan-200/20">
                        AFA
                    </span>
                    <span className="text-sm font-medium tracking-wide text-white">Ali F. Abbas</span>
                </a>
                <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm text-slate-400 sm:gap-6">
                    <a className="transition hover:text-white" href="#work">Work</a>
                    <a className="transition hover:text-white" href="#about">About</a>
                    <a className="hidden transition hover:text-white sm:inline" href="#certificates">Certificates</a>
                    <a className="transition hover:text-white" href="#contact">Contact</a>
                </nav>
            </header>

            <section id="home" className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/5 px-3 py-1.5 text-xs font-medium text-emerald-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                        Currently looking for a job
                    </div>
                    <p className="mb-3 text-sm font-medium tracking-wide text-cyan-200">
                        Full-Stack Engineer
                    </p>
                    <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
                        Ali F. Abbas
                        <span className="mt-2 block text-slate-400">Building useful things for people.</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                        I&apos;m a passionate full-stack engineer from Syria who enjoys turning ideas
                        into thoughtful web and mobile applications—from polished interfaces to
                        reliable backends.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="mailto:alifuadabbas2@gmail.com"
                            className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                        >
                            <Mail size={17} />
                            Get in touch
                            <ArrowUpRight size={16} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/alidotjs/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/3 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/8"
                        >
                            <Link size={17} />
                            LinkedIn
                            <ArrowUpRight size={15} />
                        </a>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-2">
                            <MapPin size={16} className="text-cyan-300" />
                            Syria
                        </span>
                        <span className="inline-flex items-center gap-2">
                            <BriefcaseBusiness size={16} className="text-cyan-300" />
                            Open to opportunities
                        </span>
                    </div>
                </div>

                <div className="relative mx-auto flex aspect-square w-full max-w-70 items-center justify-center sm:max-w-85 lg:w-85">
                    <div className="absolute inset-5 rounded-full border border-cyan-200/10" />
                    <div className={`${styles.halo} absolute inset-0 rounded-full bg-cyan-300/6 blur-3xl`} />
                    <div className="relative flex h-48 w-48 items-center justify-center rounded-4xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-cyan-950/30 sm:h-56 sm:w-56">
                        <div className="absolute inset-3 rounded-3xl border border-dashed border-cyan-200/15" />
                        <Image
                            src={ProfileIcon}
                            alt="Ali F. Abbas"
                            width={208}
                            height={208}
                            sizes="(max-width: 640px) 160px, 192px"
                            className={`${styles.profileImage} h-40 w-40 rounded-full sm:h-48 sm:w-48`}
                        />
                        <div className={`${styles.badgeCurious} absolute -right-4 top-4 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-slate-300 shadow-lg`}>
                            <Sparkles size={14} className="mr-2 inline text-cyan-300" />
                            Curious by nature
                        </div>
                        <div className={`${styles.badgeBuilder} absolute -left-5 bottom-4 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-slate-300 shadow-lg`}>
                            <Code2 size={14} className="mr-2 inline text-cyan-300" />
                            Builder mindset
                        </div>
                    </div>
                </div>
            </section>

            <section id="work">
                <SectionHeading
                    eyebrow="Selected work"
                    title="A few things I've built"
                    description="From student services to retail and startup products, I enjoy working across the stack to solve real problems."
                />
                <div className="grid gap-4 md:grid-cols-2">
                    {projects.map(project => (
                        <article
                            key={project.number}
                            className={`${styles.projectCard} group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:-translate-y-0.5 hover:border-white/20 sm:p-6`}
                        >
                            <div className={`pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-linear-to-br ${project.accent} blur-2xl`} />
                            <div className="relative">
                                <div className="mb-8 flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                                            {project.type}
                                        </p>
                                        <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                                    </div>
                                    <span className="text-sm font-medium text-slate-600">{project.number}</span>
                                </div>
                                <p className="min-h-20 text-sm leading-6 text-slate-400">{project.description}</p>
                                <p className="mt-4 inline-flex rounded-full border border-cyan-300/15 bg-cyan-300/5 px-3 py-1 text-xs font-medium text-cyan-200">
                                    {project.highlight}
                                </p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.stack.map(item => (
                                        <span key={item} className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-slate-300">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section id="about" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                <div>
                    <SectionHeading
                        eyebrow="A little about me"
                        title="Engineer, learner, and problem-solver."
                    />
                    <p className="text-sm leading-7 text-slate-400">
                        I&apos;ve worked mostly as a freelancer, collaborating on apps, websites, and
                        student projects. I like learning new technologies, sharing ideas with a
                        team, and seeing a project through from its first sketch to a working
                        product. I&apos;m currently based in Syria and looking for my next opportunity.
                    </p>
                </div>
                <div>
                    <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-white">
                        <GraduationCap size={20} className="text-cyan-300" />
                        Education
                    </h3>
                    <div className="space-y-3">
                        <article className="rounded-2xl border border-white/10 bg-white/3 p-5">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                    <h4 className="font-medium text-white">Master&apos;s in Web Sciences and Artificial Intelligence</h4>
                                    <p className="mt-1 text-sm text-slate-400">Syrian Virtual University</p>
                                </div>
                                <span className="rounded-full bg-cyan-300/10 px-2.5 py-1 text-xs text-cyan-200">2025 — Present</span>
                            </div>
                            <p className="mt-3 text-sm text-slate-400">Currently studying</p>
                        </article>
                        <article className="rounded-2xl border border-white/10 bg-white/3 p-5">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                    <h4 className="font-medium text-white">Software Engineering</h4>
                                    <p className="mt-1 text-sm text-slate-400">Wadi International University</p>
                                </div>
                                <span className="rounded-full bg-white/6 px-2.5 py-1 text-xs text-slate-300">2017 — 2023</span>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <section id="certificates">
                <SectionHeading
                    eyebrow="Learning & credentials"
                    title="Certificates"
                    description="Professional learning and verified credentials."
                />
                <div className="grid gap-3 sm:grid-cols-2">
                    {certificates.map(certificate => (
                        <a
                            key={certificate.title}
                            href={certificate.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-cyan-200/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                                <Award size={19} />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-xs font-medium uppercase tracking-wide text-cyan-200">
                                    {certificate.issuer}
                                </span>
                                <span className="mt-2 block font-medium leading-6 text-white">
                                    {certificate.title}
                                </span>
                                <span className="mt-3 inline-flex items-center gap-1 text-xs text-slate-400 transition group-hover:text-white">
                                    View certificate
                                    <ArrowUpRight size={13} />
                                </span>
                            </span>
                        </a>
                    ))}
                </div>
            </section>

            <section id="skills">
                <SectionHeading
                    eyebrow="My toolkit"
                    title="Technologies I work with"
                    description="A practical mix of languages, frameworks, data platforms, and creative tools I&apos;ve used across projects."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                    {skillGroups.map(group => {
                        const Icon = group.icon
                        return (
                            <article key={group.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                                    <Icon size={17} className="text-cyan-300" />
                                    {group.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map(skill => (
                                        <span key={skill} className="rounded-lg border border-white/8 bg-white/3 px-2.5 py-1.5 text-xs text-slate-300">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        )
                    })}
                </div>
            </section>

            <section id="contact" className="relative overflow-hidden rounded-3xl border border-cyan-200/15 bg-linear-to-br from-cyan-300/10 via-slate-900 to-slate-900 p-6 sm:p-10">
                <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl" />
                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                            Let&apos;s connect
                        </p>
                        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                            Have a project or opportunity?
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                            I&apos;m currently looking for a job and would love to hear from you.
                        </p>
                    </div>
                    <a
                        href="mailto:alifuadabbas2@gmail.com"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
                    >
                        <Mail size={17} />
                        Email me
                        <ArrowUpRight size={16} />
                    </a>
                </div>
                <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-sm text-slate-400">
                    <a className="transition hover:text-white" href="mailto:alifuadabbas2@gmail.com">
                        alifuadabbas2@gmail.com
                    </a>
                    <a
                        className="inline-flex items-center gap-1.5 transition hover:text-white"
                        href="https://www.linkedin.com/in/alidotjs/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Link size={15} />
                        LinkedIn
                        <ArrowUpRight size={13} />
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} />
                        Syria
                    </span>
                </div>
            </section>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-500">
                <span>© {new Date().getFullYear()} Ali F. Abbas</span>
                <span>Designed with care. Built with curiosity.</span>
            </footer>
        </main>
    )
}
