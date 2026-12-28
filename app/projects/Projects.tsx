"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Search, X } from "lucide-react";
import BubbleBackground from "../BubbleBackground";
import DetectionDemo from './scout/DetectionDemo';
import VideoPreview from './VideoPreview';
import { labs } from './labs/Labs';
import styles from "./Projects.module.css";

const categories = ["All projects", "C++/Embedded Systems", "Software"];
const scout = {
  name: "SCOUT",
  image: "/scout/prototype.png",
  category: categories[1],
  summary: "A Raspberry Pi–controlled trap that uses image recognition and ultrasonic sensing to detect cats and close the gate once they are fully inside.",
  tech: ["Raspberry Pi 5", "Ultrasonic Sensing", "Servo Control", "Python"],
  Content: dynamic(() => import("./scout/ScoutContent")),
};
const swarm = {
  name: "Swarm — Parallel N-Body Simulator",
  image: "/swarm/poster.jpg",
  category: categories[1],
  summary: "A C++ N-body simulator that computes gravitational forces in parallel with OpenMP and renders particle motion in 3D using OpenGL.",
  tech: ["C++", "OpenMP", "OpenGL", "GLSL", "CMake"],
  Content: dynamic(() => import("./swarm/SwarmContent")),
};

const labProjects = labs.map(lab => ({ ...lab, category: categories[1] }));
const labGroup = {
  name: "ECE 4122 Labs",
  category: categories[1],
  image: "/labs/game-of-life.png",
  children: labProjects,
};

const intruder = {
  name: "Embedded Intruder Detection System",
  image: "/ECE4180/intruder-detection-cleaned.png",
  category: categories[1],
  summary: "Two ESP32 boards coordinate ultrasonic scanning and camera classification to detect intruders and trigger a synchronized alarm.",
  tech: ["C++", "ESP32", "FreeRTOS", "Edge Impulse", "UART", "PWM", "Wi-Fi"],
  Content: dynamic(() => import("./ECE4180Final/ECE4180FinalContent")),
};

const projects = [
  swarm,
  scout,
  intruder,
  labGroup,
  {
    name: "Embedded AI/ML Mastermind Solver",
    image: "/Mastermind/homescreen.png",
    category: categories[1],
    summary: "An ESP32 solves Mastermind in real time using an onboard machine learning model, wireless communication and hardware interrupts.",
    tech: ["C++", "ESP32", "Machine Learning", "Interrupts"],
    Content: dynamic(() => import("./MastermindGame/MastermindContent")),
  },
  {
    name: "Embedded Snake Game",
    image: "/SnakeGame/homescreennew.png",
    category: categories[1],
    summary: "A playable version of Snake for an Mbed microcontroller, with custom data structures for tracking movement on limited hardware.",
    tech: ["C++", "Mbed", "Data Structures"],
    Content: dynamic(() => import("./Embedded Snake Game/SnakeContent")),
  },
  {
    name: "AI Travel Agent",
    image: "/TPAgentProject.png",
    category: categories[2],
    summary: "A travel planner that builds personalized itineraries, emails trip plans and maps routes between destinations.",
    tech: ["React", "TypeScript", "Node.js", "OpenAI API", "Google Maps"],
    Content: dynamic(() => import("./AI Travel Agent/AgentContent")),
  },
  {
    name: "Campus Crave",
    image: "/CampusCrave/Page.png",
    category: categories[2],
    summary: "A campus marketplace where Georgia Tech students can order homemade meals from student chefs or sell their own dishes.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Spring Boot", "Spring Security", "JWT", "MySQL", "Cloudinary"],
    Content: dynamic(() => import("./CampusCrave/CampusCraveContent")),
  },
  {
    name: "Hospital Management System",
    image: "/HPSOfficial.png",
    category: categories[2],
    summary: "A full-stack application for managing patient intake, hospital records and medical staff workflows.",
    tech: ["Flask", "React", "Node.js", "JavaScript", "MySQL"],
    Content: dynamic(() => import("./HospitalManagementSystem/HospitalContent")),
  },
  {
    name: "ECE 2035 Office Hours Queue",
    image: "/OHQueue/TAPage.png",
    category: categories[2],
    summary: "A live queue for Georgia Tech’s ECE 2035 office hours. Students can track their place while teaching assistants manage requests for help.",
    tech: ["Next.js", "React", "AWS RDS", "AWS Elastic Beanstalk", "Tailwind CSS"],
    Content: dynamic(() => import("./Office Hours Queue/OHContent")),
  },
  {
    name: "Movie Store",
    image: "/MovieStore/HomePage.png",
    category: categories[2],
    summary: "A Django storefront where visitors can browse films, write reviews and purchase movies through a shopping cart.",
    tech: ["Django", "Python", "MySQL"],
    Content: dynamic(() => import("./Movie Store/MovieStoreContent")),
  },
  {
    name: "Autonomous Navigation Dashboard",
    image: "/RoboNav/dashboard.png",
    category: categories[2],
    summary: "A dashboard for monitoring live telemetry, testing navigation and controlling a University Rover Challenge vehicle.",
    tech: ["ROS 2", "React", "TypeScript", "Tailwind CSS"],
    Content: dynamic(() => import("./RoboNav/RoboNavContent")),
  },
  {
    name: "Personal Portfolio",
    image: "/PersonalPortfolio/Home.png",
    category: categories[2],
    summary: "An interactive portfolio bringing together my engineering projects, experience and résumé in a responsive interface.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    Content: dynamic(() => import("./PersonalPortolio/PersonalPortfolioContent")),
  },
];

type Entry = typeof projects[number];
type Project = Exclude<Entry, typeof labGroup> | typeof labProjects[number];
const featured = [swarm, scout, intruder];
const panel = "rounded-3xl border border-slate-300 bg-white shadow-[0_12px_36px_-18px_#23446c40]";
const heading = "font-montserrat text-2xl font-bold tracking-tight sm:text-3xl";
const arrow = "grid size-11 place-items-center rounded-full border border-slate-300 bg-white shadow-sm hover:bg-black hover:text-white motion-safe:transition motion-safe:active:scale-90";

function ProjectLabel({ project }: { project: Entry }) {
  return (
    <span className="min-w-0 flex-1 text-sm font-semibold lg:text-base">
      {project.name}
      <span className="mt-1 block text-xs font-normal text-slate-600">{project.category}{"children" in project && " · " + project.children.length + " labs"}</span>
    </span>
  );
}

function Thumbnail({ project }: { project: Entry }) {
  return <Image width={72} height={60} src={project.image} alt=""
    className="h-12 w-14 shrink-0 rounded-lg bg-slate-100 object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />;
}

function Preview({ project, spotlight = false }: { project: Project; spotlight?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const { Content, name, category, image, summary, tech } = project;
  const picture = "Preview" in project ? (
    !project.Preview ? null : opened ? <div className="aspect-video" /> : <project.Preview />
  ) : project === swarm ? (
    <div className="self-center">
      {opened ? <div className="aspect-video" /> : (
        <VideoPreview src="/swarm/preview.mp4?v=2" poster={swarm.image} label="Simulated particles orbiting under gravity" />
      )}
    </div>
  ) : project === scout ? (
    <div className="self-center">
      {opened ? <div className="aspect-video" /> : <DetectionDemo />}
    </div>
  ) : (
    <div className={`relative overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200 ${spotlight ? "aspect-[3/2] md:aspect-auto" : "aspect-[2/1]"}`}>
      <Image fill src={image} alt={name + " preview"} sizes="(min-width: 768px) 680px, 95vw"
        loading={spotlight ? "eager" : "lazy"} className="object-contain" />
    </div>
  );

  return (
    <div className={spotlight ? "grid gap-6 md:grid-cols-[1.35fr_1fr] lg:gap-10" : ""}>
      {spotlight && picture}
      <div className="space-y-4 py-2 lg:space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[.15em] text-slate-600">{category}</p>
        <h3 className={heading + " lg:text-[2rem]"}>{name}</h3>
        {!spotlight && picture}
        {!spotlight && <h4 className="font-poppins font-semibold">About the project</h4>}
        <p className="leading-relaxed text-slate-600 lg:text-lg">{summary}</p>
        {!spotlight && <h4 className="font-poppins font-semibold">Technologies</h4>}
        <ul className="flex flex-wrap gap-2">
          {tech.map(tag => (
            <li key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-slate-700">{tag}</li>
          ))}
        </ul>
        <button className="group inline-flex items-center gap-4 rounded-xl bg-black px-5 py-3 font-medium text-white hover:bg-slate-800 motion-safe:transition motion-safe:hover:-translate-y-0.5"
          onClick={() => {
            setOpened(true);
            dialog.current?.showModal();
          }}>
          {spotlight ? "Explore project" : "View full project"}
          <ArrowUpRight size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
        </button>
      </div>
      <dialog ref={dialog} aria-label={name} onClose={() => setOpened(false)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="m-auto max-h-[88dvh] w-[94%] max-w-5xl rounded-3xl bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/45 backdrop:backdrop-blur-sm">
        <div className="px-5 pb-8 sm:px-9">
          <div className="sticky top-0 z-10 flex justify-end py-2">
            <button aria-label="Close project" className={arrow} onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          {opened && <Content />}
        </div>
      </dialog>
    </div>
  );
}

function ProjectTransition({ project, spotlight = false }: { project: Project; spotlight?: boolean }) {
  const reduced = useReducedMotion();
  const [height, setHeight] = useState<number>();
  const container = useRef<HTMLDivElement>(null);

  // Measure only the incoming preview so the outgoing one cannot stretch the card.
  useLayoutEffect(() => {
    const element = container.current?.querySelector<HTMLElement>("[data-preview]");
    if (!element || reduced) return;
    const observer = new ResizeObserver(() => setHeight(element.offsetHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <motion.div
      className="relative"
      ref={container}
      animate={{ height: reduced ? "auto" : height ?? "auto" }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      <div data-preview className="relative">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: reduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, pointerEvents: "none", transition: { duration: reduced ? 0 : 0.14 } }}
            transition={{ duration: reduced ? 0 : 0.32, ease: "easeOut" }}
          >
            <Preview project={project} spotlight={spotlight} />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function HomeProject() {
  return (
    <section aria-labelledby="home-project" className="bg-gradient-to-b from-sky-50 to-blue-100 px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="home-project" className={heading + " mb-6"}>Featured Project</h2>
        <div className={panel + " p-5 sm:p-8"}>
          <Preview project={swarm} spotlight />
        </div>
      </div>
    </section>
  );
}

function LabCollection({ initial }: { initial: typeof labProjects[number] }) {
  const [active, select] = useState(initial);
  return (
    <>
      <div className="mb-4 border-b border-slate-200 pb-5">
        <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <Layers size={19} /> {labGroup.name}
        </h3>
        <div role="group" aria-label="Choose a lab" className="flex flex-wrap gap-2">
          {labProjects.map(lab => (
            <button key={lab.lab} aria-pressed={active === lab} onClick={() => select(lab)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 aria-pressed:border-sky-700 aria-pressed:bg-sky-50 aria-pressed:text-sky-900">
              {lab.name}
            </button>
          ))}
        </div>
      </div>
      <ProjectTransition project={active} />
    </>
  );
}

export default function ProjectsCard() {
  const reduced = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState(projects[0]);
  const term = query.trim().toLowerCase();
  const matches = (p: Project) =>
    [p.name, p.category, p.summary, ...p.tech].join(" ").toLowerCase().includes(term);
  const matchedLab = labProjects.find(matches);
  const results = projects.filter(p =>
    (category === categories[0] || category === p.category) &&
    ("children" in p ? p.name.toLowerCase().includes(term) || matchedLab : matches(p))
  );
  const current = results.includes(selection) ? selection : results[0];
  const count = results.length + (results.length === 1 ? " project" : " projects");

  return (
    <div className={styles.page + " relative isolate min-h-screen px-4 pt-28 pb-20 text-slate-950 sm:px-8"}>
      <BubbleBackground fixed />
      <div className="mx-auto max-w-6xl">
        <header className="py-10 text-center md:py-14">
          <h1 className="font-montserrat text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">My Projects</h1>
          <p className="mt-4 font-poppins text-lg text-slate-700 sm:text-xl">Building my skills and passions</p>
        </header>
        <section className={styles.spotlight} aria-label="Project spotlight">
          <div className="mb-5 flex items-center gap-2">
            <h2 className={heading + " mr-auto"}>Project Spotlight</h2>
            <span aria-live="polite" className="mr-1 whitespace-nowrap text-sm tabular-nums text-slate-600">{slide + 1} / {featured.length}</span>
            <button aria-label="Previous spotlight" className={arrow + " shrink-0"} onClick={() => setSlide((slide + featured.length - 1) % featured.length)}><ChevronLeft size={19} /></button>
            <button aria-label="Next spotlight" className={arrow + " shrink-0"} onClick={() => setSlide((slide + 1) % featured.length)}><ChevronRight size={19} /></button>
          </div>
          <div className={panel + " p-5 sm:p-7"}>
            <ProjectTransition project={featured[slide]} spotlight />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
            {featured.map((p, i) => (
              <button key={p.name} aria-pressed={i === slide} onClick={() => setSlide(i)}
                className="group relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-slate-300 bg-white/60 p-2 text-xs font-semibold hover:bg-white aria-pressed:border-black aria-pressed:bg-white aria-pressed:shadow-md motion-safe:transition sm:flex-row sm:gap-4 sm:p-4 sm:text-left sm:text-sm lg:text-base">
                <Thumbnail project={p} />
                <ProjectLabel project={p} />
                {slide === i && <motion.span layoutId={reduced ? undefined : "spotlight-line"} transition={{ type: "spring", stiffness: 400, damping: 36 }} className="absolute inset-x-3 bottom-0 h-1 rounded-full bg-black" />}
              </button>
            ))}
          </div>
        </section>
        <section id="explorer" className="mt-12 scroll-mt-24" aria-label="Project explorer">
          <div className="flex items-center justify-between">
            <h2 className={heading}>Project Explorer</h2>
            <span role="status" className="text-sm text-slate-600">{count}</span>
          </div>
          <div className="my-5 flex flex-wrap items-center gap-2">
            {categories.map(c => (
              <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}
                className="rounded-full border border-slate-300 bg-white/75 px-4 py-2.5 text-sm font-medium hover:bg-white aria-pressed:border-black aria-pressed:bg-black aria-pressed:text-white motion-safe:transition-colors">{c}</button>
            ))}
            <label className="flex w-full items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 focus-within:ring-2 focus-within:ring-sky-600 lg:ml-auto lg:w-72">
              <Search size={18} className="text-slate-500" />
              <input type="search" aria-label="Search projects" placeholder="Search projects..." value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 flex-1 outline-none" />
            </label>
          </div>
          {current ? (
            <div className={panel + " grid overflow-clip md:grid-cols-[34%_1fr]"}>
              <div className="border-b border-slate-200 bg-slate-50/80 p-3 md:border-r md:border-b-0">
                <div className="flex justify-between px-3 py-3 text-sm font-medium text-slate-600">Projects <span>{results.length}</span></div>
                <div className="flex snap-x gap-1 overflow-x-auto p-1 md:flex-col">
                  {results.map(p => (
                    <button key={p.name} aria-pressed={current === p} onClick={() => setSelection(p)}
                      className="group flex w-60 shrink-0 snap-start items-center gap-3 rounded-xl border border-transparent p-3 text-left hover:bg-white aria-pressed:border-blue-300 aria-pressed:bg-blue-100/70 motion-safe:transition-colors md:w-full">
                      <Thumbnail project={p} />
                      <ProjectLabel project={p} />
                      <ChevronRight size={15} className="shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="min-w-0 p-5 sm:p-8 md:self-start" aria-live="polite">
                {"children" in current ? (
                  <LabCollection key={term} initial={matchedLab ?? current.children[0]} />
                ) : <ProjectTransition project={current} />}
              </div>
            </div>
          ) : (
            <div className={panel + " p-12 text-center"}>
              <p>No projects match these filters.</p>
              <button className="mt-3 font-semibold underline" onClick={() => { setCategory(categories[0]); setQuery(""); }}>Clear filters</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
