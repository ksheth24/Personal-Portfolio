import {
  CalendarDays,
  CheckCircle2,
  Code2,
  MoveUpRight,
} from "lucide-react";
import Card from "../Card";

interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  type: string;
  focus: string;
  description: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "Goldman Sachs",
    role: "Software Engineering Intern",
    date: "Jun 2026 - Present",
    type: "Internship",
    focus: "Human Capital analytics platform",
    description: [
      "Architected and deployed a RAG-powered Human Capital analytics platform used across a 2,000+ person division, enabling executives to make data-driven hiring and workforce restructuring decisions.",
      "Designed and implemented dynamic GraphQL APIs in Spring Boot and data-store optimized schemas to support query execution across MongoDB and Snowflake data sources.",
      "Built a low-latency GraphQL-to-SQL translation engine in Java that dynamically generated Snowflake queries, reducing query execution time by 50%.",
    ],
    technologies: [
      "RAG",
      "GraphQL",
      "Spring Boot",
      "Java",
      "MongoDB",
      "Snowflake",
    ],
  },
  {
    company: "Verizon",
    role: "Software Engineering Intern",
    date: "Jun 2025 - Aug 2025",
    type: "Internship",
    focus: "Agentic AI infrastructure",
    description: [
      "Deployed an Agentic AI framework with kagent on AWS EKS to give platform engineers real-time Kubernetes cluster insights, improving troubleshooting speed by more than 60% for Verizon's API gateway.",
      "Engineered a custom Model Context Protocol server in Python and FastAPI to expose Verizon microservices to AI agents through Server-Sent Events.",
      "Developed a Flask microservice using Verizon's internal SMTP server so AI agents could send emails for early issue detection and incident resolution.",
      "Integrated Agent-to-Agent communication with a custom Python Slack Bolt app, letting engineers query and interact with Kubernetes clusters directly from Slack.",
      "Dockerized and deployed three production-ready applications to Kubernetes for direct interaction with the AI agent workflow.",
    ],
    technologies: [
      "Agentic AI",
      "MCP",
      "Kubernetes",
      "Docker",
      "Flask",
      "FastAPI",
      "Python",
      "EC2",
    ],
  },
  {
    company: "Smart Stadium",
    role: "Applications Team Lead",
    date: "Jan 2025 - Present",
    type: "Leadership",
    focus: "Mobile app and backend systems",
    description: [
      "Led end-to-end development of a full-stack SwiftUI iOS app from planning to beta release, architecting systems to support 50,000+ concurrent game-day users.",
      "Planned and delivered a major release for the Georgia Tech Alumni Association adding 21 features, improving scalability and user engagement.",
      "Designed and implemented Spring Boot REST APIs for authentication, user profiles, messaging, and prediction systems.",
      "Built a transactional messaging system with JWT auth, enabling group chat, read receipts, and reliable delivery guarantees, improving communication reliability.",
      "Refactored relational data models to support social features and high-throughput user interactions.",
      "Defining integration workflows with ML systems to support real-time game-day personalization.",
    ],
    technologies: [
      "Spring Boot",
      "Java",
      "MySQL",
      "REST APIs",
      "Postman",
      "System Design",
      "Project Management",
    ],
  },
  {
    company: "Georgia Tech School of Electrical and Computer Engineering",
    role: "Computer Architecture TA",
    date: "Sept 2025 - Present",
    type: "Teaching",
    focus: "Systems, C, and computer architecture",
    description: [
      "Lead office hours to guide students through C programming, assembly debugging, Linux development tools, and performance optimization.",
      "Support students in design-oriented projects involving RISC-V, Mbed and uLCD hardware, and debugging in VS Code.",
      "Work with a team of about 20 TAs to grade C and RISC-V assignments, tests, and projects.",
    ],
    technologies: ["C", "C++", "RISC-V", "Assembly", "Embedded Systems"],
  },
];

const focusAreas = ["AI Infrastructure", "Backend Systems", "Mobile", "Teaching"];

function ExperienceCard() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8fafc_0%,#e0f2fe_45%,#dbeafe_100%)] pb-24">
      <div className="absolute left-[-12rem] top-28 h-96 w-96 rounded-full bg-white/55 blur-3xl" />
      <div className="absolute right-[-10rem] top-96 h-96 w-96 rounded-full bg-sky-200/45 blur-3xl" />

      <div className="relative z-10 flex justify-center pt-12">
        <Card />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <header className="mx-auto mb-14 max-w-4xl text-center">
          <h1 className="text-5xl font-bold leading-tight text-slate-950 font-montserrat sm:text-7xl">
            Experience
          </h1>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur"
              >
                {area}
              </span>
            ))}
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[18rem_1fr] lg:items-start">
          <aside className="hidden rounded-2xl border border-white/80 bg-white/75 p-5 shadow-lg ring-1 ring-slate-900/5 backdrop-blur lg:sticky lg:top-8 lg:block">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Timeline
            </p>
            <div className="mt-5 space-y-4">
              {experiences.map((exp, index) => (
                <div key={exp.company} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-800 ring-1 ring-sky-200">
                      {index + 1}
                    </span>
                    {index < experiences.length - 1 ? (
                      <span className="mt-2 h-10 w-px bg-sky-200" />
                    ) : null}
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight text-slate-950">
                      {exp.company}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {exp.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <article
                key={exp.company}
                className="group rounded-[1.35rem] border border-white/80 bg-white/85 p-5 shadow-lg ring-1 ring-slate-900/5 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-6"
              >
                <div className="grid gap-6 xl:grid-cols-[1fr_1.5fr]">
                  <div className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-blue-50 p-5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-800 ring-1 ring-sky-200">
                          {exp.type}
                        </span>
                        <span className="text-sm font-bold text-slate-400">
                          0{index + 1}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-bold leading-tight text-slate-950 font-montserrat">
                        {exp.company}
                      </h2>
                      <p className="mt-2 text-lg font-semibold text-sky-800 font-poppins">
                        {exp.role}
                      </p>
                    </div>

                    <div className="mt-8 space-y-3 text-sm font-medium text-slate-700">
                      <p className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-sky-700" />
                        {exp.date}
                      </p>
                      <p className="flex items-start gap-2">
                        <Code2 className="mt-0.5 h-4 w-4 text-sky-700" />
                        <span>{exp.focus}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between py-1">
                    <ul className="space-y-4">
                      {exp.description.map((point) => (
                        <li
                          key={point}
                          className="grid grid-cols-[1.25rem_1fr] gap-3 text-sm leading-6 text-slate-700 font-poppins"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-sky-700" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex justify-end border-t border-slate-100 pt-4 text-sky-800 opacity-0 transition group-hover:opacity-100">
                  <MoveUpRight className="h-4 w-4" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceCard;
