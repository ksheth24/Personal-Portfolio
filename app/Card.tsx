'use client'
import { BriefcaseBusiness, FileText, FolderOpen, House } from "lucide-react";
import NavIcon from "./HoverLabel";
import Link from 'next/link';

export default function Card() {
    return(
        <nav aria-label="Main navigation" className="inline-flex h-12 w-60 items-center justify-evenly rounded-full bg-black">
            <Link href="/" aria-label="Home" className="group rounded-full">
                <NavIcon icon={House} label="Home" />
            </Link>
            <Link href="/projects" aria-label="Projects" className="group rounded-full">
                <NavIcon icon={FolderOpen} label="Projects" />
            </Link>
            <Link href="/experience" aria-label="Experience" className="group rounded-full">
                <NavIcon icon={BriefcaseBusiness} label="Experience" />
            </Link>
            <Link href="/resume" aria-label="Resume" className="group rounded-full">
                <NavIcon icon={FileText} label="Resume" />
            </Link>
        </nav>
    )
}
