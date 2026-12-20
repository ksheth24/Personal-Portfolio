'use client'
import { useRef } from 'react';
import { ArrowUpRight, Github, GraduationCap, Linkedin, Mail, X, BriefcaseBusiness, FolderOpen, House } from "lucide-react";
import NavIcon from "./HoverLabel";
import Link from 'next/link';
import Image from 'next/image';
import headshot from '../public/keshav-headshot.png';

export default function Card() {
    const profile = useRef<HTMLDialogElement>(null);

    return(
        <header className="relative z-40 -mb-26 pt-14">
            <button
                type="button"
                aria-label="Open profile"
                aria-haspopup="dialog"
                onClick={() => profile.current?.showModal()}
                className="absolute right-3 top-2 size-10 cursor-pointer rounded-full shadow-sm ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-800 min-[360px]:top-15 sm:right-8 sm:top-13 sm:size-14"
            >
                <Image
                    src={headshot}
                    alt=""
                    sizes="(min-width: 640px) 56px, 40px"
                    className="size-full rounded-full object-cover"
                />
            </button>
            <dialog
                ref={profile}
                aria-labelledby="profile-name"
                className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md overflow-y-auto overscroll-contain bg-white text-slate-900 shadow-2xl backdrop:bg-slate-900/30 motion-safe:open:animate-in motion-safe:open:slide-in-from-right motion-safe:duration-300"
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
            >
                <div className="relative min-h-full px-6 py-10 sm:px-9 sm:py-12">
                    <button
                        type="button"
                        aria-label="Close profile"
                        onClick={() => profile.current?.close()}
                        className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full text-slate-600 hover:bg-sky-50"
                    >
                        <X size={20} aria-hidden="true" />
                    </button>
                    <Image src={headshot} alt="" sizes="96px" className="size-24 rounded-full object-cover ring-4 ring-sky-50" />
                    <h2 id="profile-name" className="mt-6 font-montserrat text-3xl font-bold">Keshav Sheth</h2>
                    <p className="mt-2 font-poppins text-sm font-medium text-sky-800">
                        Computer Engineering · Georgia Tech
                    </p>
                    <p className="mt-3 leading-7 text-slate-700">
                        I study computer engineering at Georgia Tech. I build software for game days, research how robots work together, and teach computer architecture.
                    </p>
                    <div className="mt-6 space-y-4 border-y border-slate-200 py-5 text-sm text-slate-700">
                        <p className="flex items-center gap-3">
                            <GraduationCap size={19} className="shrink-0 text-sky-800" aria-hidden="true" />
                            Georgia Tech &rsquo;27
                        </p>
                        <p className="flex items-center gap-3">
                            <BriefcaseBusiness size={18} className="shrink-0 text-sky-800" aria-hidden="true" />
                            Previously at Goldman Sachs &amp; Verizon
                        </p>
                    </div>
                    <ul className="mt-4">
                        {[
                            { label: "LinkedIn", href: "https://linkedin.com/in/keshav-sheth", icon: Linkedin },
                            { label: "GitHub", href: "https://github.com/ksheth24", icon: Github },
                            { label: "Email", href: "mailto:keshavsheth11@gmail.com", icon: Mail },
                        ].map(({ label, href, icon: Icon }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    target={href.startsWith("https") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className="flex w-fit items-center gap-3 py-3 font-poppins text-sm font-medium hover:text-sky-700 hover:underline"
                                >
                                    <Icon size={18} aria-hidden="true" />
                                    {label}
                                    <ArrowUpRight size={16} className="text-slate-500" aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </dialog>
            <nav aria-label="Main navigation" className="mx-auto flex h-12 w-48 items-center justify-evenly rounded-full bg-black">
                <Link href="/" aria-label="Home" className="group rounded-full">
                    <NavIcon icon={House} label="Home" />
                </Link>
                <Link href="/projects" aria-label="Projects" className="group rounded-full">
                    <NavIcon icon={FolderOpen} label="Projects" />
                </Link>
                <Link href="/experience" aria-label="Experience" className="group rounded-full">
                    <NavIcon icon={BriefcaseBusiness} label="Experience" />
                </Link>
            </nav>
        </header>
    )
}
