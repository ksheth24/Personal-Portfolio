"use client";

import { useSyncExternalStore } from "react";
import Image, { type StaticImageData } from "next/image";
import asdl from "../../public/Experience/asdl.png";
import stadium from "../../public/Experience/smart-stadium.png";
import georgiaTech from "../../public/Experience/georgia-tech-sheet.png";
import goldman from "../../public/Experience/goldman-sachs.png";
import verizon from "../../public/Experience/verizon.png";
import BubbleBackground from "../BubbleBackground";

interface Experience {
  id: string;
  name: string;
  logo: StaticImageData;
  period: string;
  role: string;
  date: string;
  summary: string;
  metrics?: [string, string][];
  contributions?: string[];
  technologies?: string[];
}

const groups: { title: string; items: Experience[] }[] = [
  {
    title: "Industry",
    items: [
      {
        id: "goldman-sachs",
        name: "Goldman Sachs",
        logo: goldman,
        period: "Summer 2026",
        role: "Software Engineering Intern",
        date: "Jun 2026 – Aug 2026",
        summary: "Built a workforce analytics platform that helped executives use hiring and staffing data to make decisions about their teams.",
        metrics: [["1,000+", "People in the division"], ["50%", "Reduction in query time"]],
        contributions: [
          "Designed GraphQL APIs in Spring Boot and optimized data schemas for MongoDB and Snowflake.",
          "Built a Java engine that translates GraphQL requests into SQL queries for Snowflake.",
          "Used retrieval-augmented generation (RAG) to let executives ask questions about workforce data in plain language.",
        ],
        technologies: ["Java", "Spring Boot", "GraphQL", "RAG", "Snowflake", "MongoDB"],
      },
      {
        id: "verizon",
        name: "Verizon",
        logo: verizon,
        period: "Summer 2025",
        role: "Software Engineering Intern",
        date: "Jun 2025 – Aug 2025",
        summary: "Deployed AI agents on AWS EKS to help platform engineers troubleshoot Verizon’s API gateway using live Kubernetes cluster data.",
        metrics: [[">60%", "Faster troubleshooting"], ["3", "Applications deployed"]],
        contributions: [
          "Built a Python and FastAPI MCP server that streamed data from Verizon microservices to AI agents.",
          "Connected agents to Slack with Slack Bolt so engineers could query clusters directly from a conversation.",
          "Built a Flask service for incident emails and deployed three containerized applications to Kubernetes.",
        ],
        technologies: ["Python", "FastAPI", "Flask", "MCP", "kagent", "Kubernetes", "Docker", "AWS EKS", "EC2"],
      },
    ],
  },
  {
    title: "Research",
    items: [
      {
        id: "asdl",
        name: "ASDL",
        logo: asdl,
        period: "Fall 2026",
        role: "Multi-Robot Coordination Researcher",
        date: "Fall 2026",
        summary: "My research focuses on how multiple robots coordinate their actions to work together.",
      },
    ],
  },
  {
    title: "Leadership & Teaching",
    items: [
      {
        id: "smart-stadium",
        name: "Smart Stadium",
        logo: stadium,
        period: "2025 – Present",
        role: "Applications Team Lead",
        date: "Jan 2025 – Present",
        summary: "Led development of a SwiftUI game-day app from planning through beta release, including a major update for the Georgia Tech Alumni Association.",
        metrics: [["50,000+", "Concurrent users targeted"], ["21", "Features delivered"]],
        contributions: [
          "Designed Spring Boot APIs for authentication, profiles, messaging, and predictions.",
          "Built group chat with JWT authentication, read receipts, and reliable message delivery.",
          "Refactored relational data models for high-volume social features and planned integrations for personalized game-day experiences.",
        ],
        technologies: ["SwiftUI", "Spring Boot", "Java", "MySQL", "REST APIs", "Postman", "System Design", "Project Management"],
      },
      {
        id: "georgia-tech",
        name: "Georgia Tech ECE",
        logo: georgiaTech,
        period: "2025 – Present",
        role: "Computer Architecture TA",
        date: "Sept 2025 – Present",
        summary: "Help students at Georgia Tech’s School of Electrical and Computer Engineering connect computer architecture concepts to working code and hardware.",
        contributions: [
          "Lead office hours on C programming, assembly debugging, Linux tools, and performance optimization.",
          "Guide students through projects using RISC-V, Mbed, uLCD hardware, and the VS Code debugger.",
          "Work with about 20 teaching assistants to grade assignments, tests, and projects.",
        ],
        technologies: ["C", "C++", "RISC-V", "Assembly", "Embedded Systems"],
      },
    ],
  },
];

const experiences = groups.flatMap((group) => group.items);
const label = "font-poppins text-base font-semibold text-sky-800";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export default function ExperienceCard() {
  const selectedId = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
  const exp = experiences.find((item) => item.id === selectedId) ?? experiences[0];

  return (
    <main className="relative min-h-screen isolate px-4 pt-24 pb-12 text-slate-900">
      <BubbleBackground fixed />
      <div className="mx-auto mt-8 max-w-6xl">
        <header className="py-7 text-center lg:py-10">
          <h1 className="font-montserrat text-4xl font-bold sm:text-5xl lg:text-6xl xl:text-7xl">
            Engineering in Practice.
          </h1>
        </header>
        <div className="grid items-start gap-5 md:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8">
          <nav aria-label="Experience timeline" className="space-y-5 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-lg shadow-sky-900/5 md:space-y-8 lg:p-6">
            {groups.map((group) => (
              <section key={group.title}>
                <h2 className={label}>{group.title}</h2>
                <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-1">
                  {group.items.map((item) => {
                    const active = item.id === exp.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          aria-current={active ? "true" : undefined}
                          aria-controls="experience-details"
                          className={`flex h-full items-center gap-2 border-l-[3px] p-2 transition-colors focus-visible:outline-sky-700 md:gap-3 md:py-3 ${active ? "border-sky-700 bg-sky-100" : "border-transparent hover:bg-sky-50"}`}
                        >
                          <span className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-white md:size-9">
                            {item.logo === georgiaTech ? (
                              // Show only the upper-right GT monogram from the supplied logo sheet.
                              <span className="relative h-[66%] w-full overflow-hidden">
                                <Image src={georgiaTech} alt="" unoptimized
                                  className="absolute -left-[411%] -top-[68%] h-auto w-[550%] max-w-none" />
                              </span>
                            ) : (
                              <Image src={item.logo} alt="" unoptimized className="size-full object-contain" />
                            )}
                          </span>
                          <span>
                            <span className="block font-montserrat text-sm font-bold">{item.name}</span>
                            <span className="mt-0.5 block text-xs text-slate-600">{item.period}</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </nav>
          <article id="experience-details" aria-live="polite" className="min-w-0 rounded-2xl border border-white/80 bg-white/80 p-5 shadow-lg shadow-sky-900/5 sm:p-8 lg:p-10">
            <h2 className="font-montserrat text-3xl font-bold sm:text-4xl">{exp.name}</h2>
            <p className="mt-3 font-poppins text-lg font-semibold text-sky-800">{exp.role}</p>
            <p className="mt-1 text-sm text-slate-600">{exp.date}</p>
            <p className="mt-6 leading-7 text-slate-700">{exp.summary}</p>
            {exp.metrics && (
              <dl className="mt-6 grid grid-cols-2 gap-4">
                {exp.metrics.map(([value, caption]) => (
                  <div key={caption} className="flex flex-col-reverse gap-1">
                    <dt className="text-sm text-slate-600">{caption}</dt>
                    <dd className="font-montserrat text-3xl font-bold text-sky-800 sm:text-4xl">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {exp.contributions && (
              <section className="mt-7 border-t border-slate-300/80 pt-6">
                <h3 className={label}>Key Contributions</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-slate-800 marker:text-sky-700">
                  {exp.contributions.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </section>
            )}
            {exp.technologies && (
              <section className="mt-7">
                <h3 className={label}>Technologies</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <li key={tech} className="rounded-md border border-slate-300 bg-white/50 px-2.5 py-1 text-xs font-bold text-slate-700">{tech}</li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </div>
    </main>
  );
}
