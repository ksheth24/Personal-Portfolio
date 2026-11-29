import Card from "../Card";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  date: string;
  focus: string;
  description: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: "goldman-sachs",
    company: "Goldman Sachs",
    role: "Software Engineering Intern",
    date: "Jun 2026 - Aug 2026",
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
    id: "verizon",
    company: "Verizon",
    role: "Software Engineering Intern",
    date: "Jun 2025 - Aug 2025",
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
    id: "smart-stadium",
    company: "Smart Stadium",
    role: "Applications Team Lead",
    date: "Jan 2025 - Present",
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
    id: "georgia-tech",
    company: "Georgia Tech School of Electrical and Computer Engineering",
    role: "Computer Architecture TA",
    date: "Sept 2025 - Present",
    focus: "Systems, C, and computer architecture",
    description: [
      "Lead office hours to guide students through C programming, assembly debugging, Linux development tools, and performance optimization.",
      "Support students in design-oriented projects involving RISC-V, Mbed and uLCD hardware, and debugging in VS Code.",
      "Work with a team of about 20 TAs to grade C and RISC-V assignments, tests, and projects.",
    ],
    technologies: ["C", "C++", "RISC-V", "Assembly", "Embedded Systems"],
  },
];

export default function ExperienceCard() {
  return (
    <main className="min-h-screen bg-white pb-20 text-slate-900">
      <div className="flex justify-center pt-12">
        <Card />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-12 sm:px-10 sm:pt-16">
        <header className="mb-10 border-b border-slate-200 pb-6 sm:mb-12">
          <h1 className="font-montserrat text-4xl font-bold tracking-tight sm:text-5xl">
            Experience
          </h1>
        </header>

        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-14">
          <nav
            aria-label="Experience timeline"
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-8"
          >
            <h2 className="mb-5 text-sm font-semibold text-slate-900">Timeline</h2>
            <ol className="ml-1 border-l border-slate-200">
              {experiences.map((exp) => (
                <li key={exp.id} className="relative pb-5 pl-5 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-1 top-2 size-2 rounded-full bg-sky-700"
                  />
                  <a
                    href={'#' + exp.id}
                    className="inline-block rounded-sm text-sm font-semibold leading-snug text-slate-800 underline-offset-4 hover:text-sky-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
                  >
                    {exp.company}
                  </a>
                  <p className="mt-1 text-sm text-slate-600">{exp.date}</p>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-5">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                id={exp.id}
                className="scroll-mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <header className="mb-4">
                  <h2 className="font-montserrat text-2xl font-bold leading-snug tracking-tight">
                    {exp.company}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                    <p className="font-semibold text-sky-800">{exp.role}</p>
                    <p className="text-sm text-slate-600">{exp.date}</p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{exp.focus}</p>
                </header>

                <ul className="list-disc space-y-2.5 pl-5 text-base leading-7 text-slate-700 marker:text-slate-400">
                  {exp.description.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <p className="mt-5 text-sm leading-6 text-slate-600">
                  <span className="mr-2 font-semibold text-slate-900">Technologies</span>
                  {exp.technologies.join(", ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
