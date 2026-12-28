"use client";

import Image from "next/image";
import { useState } from "react";
import VideoPreview from "../VideoPreview";
import { Activity, Grid3X3, Radar } from "lucide-react";

const base = "https://github.com/ksheth24/ECE4122/tree/main/";
const button = "rounded-full px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 aria-pressed:bg-slate-900 aria-pressed:text-white";

function Renderer() {
  const modes = [["Lit", "01_default"], ["Wireframe", "02_wireframe"], ["Untextured", "03_notextures"], ["Normals", "04_normals"]];
  const [mode, select] = useState(0);
  return <div>
    <Image width={1440} height={846} src={"/labs/" + modes[mode][1] + ".webp"} alt={modes[mode][0] + " OpenGL scene"} className="w-full rounded-xl aspect-[12/7] object-contain bg-black" />
    <div className="mt-3 flex flex-wrap gap-2">{modes.map(([label], i) =>
      <button key={label} className={button} aria-pressed={mode === i} onClick={() => select(i)}>{label}</button>)}</div>
  </div>;
}

function Compare() {
  const [split, move] = useState(48);
  const [edge, change] = useState(true);
  return <div>
    <div className="relative mx-auto aspect-[4/3] max-w-lg overflow-hidden rounded-xl bg-black">
      <Image fill src={edge ? "/labs/lab4_edge.webp" : "/labs/lab4_blur.webp"} alt={edge ? "Sobel edges" : "Blurred output"} />
      <Image fill src="/labs/lab4_input.webp" alt="Original grayscale input" style={{clipPath: "inset(0 " + (100-split) + "% 0 0)"}} />
      <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{left: split + "%"}}>
        <span className="absolute top-1/2 -translate-1/2 rounded-full bg-white px-2 py-1 text-lg text-black shadow">↔</span>
      </div>
      <input type="range" aria-label="Reveal original image" value={split} onChange={e => move(+e.target.value)}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <span className="mr-auto text-sm text-slate-600">Drag to compare with input</span>
      {["Blur", "Edges"].map((label, i) => <button key={label} className={button} aria-pressed={edge === !!i} onClick={() => change(!!i)}>{label}</button>)}
    </div>
  </div>;
}

function LifePreview() {
  return (
    <VideoPreview
      src="/labs/game-of-life.mp4"
      label="Parallel Game of Life simulation recorded on PACE-ICE"
    />
  );
}
const entries = [
  {
    name: "Distributed Traffic Simulator", lab: 6, icon: Activity, image: "",
    tech: ["C++", "Open MPI", "SLURM"],
    summary: "A ring-road traffic simulation that distributes 250,000 vehicles across MPI processes. Sixteen ranks completed the benchmark 15.55× faster than one.",
    Preview: null,
    details: [
      ["Road partitioning", "Each MPI rank owns a section of road. Neighbors exchange boundary cells so vehicles can respond to traffic across a partition. The last section connects back to the first."],
      ["Scaling on one node", "Each run used one million cells, 250,000 vehicles and 1,000 steps. Increasing the rank count from 1 to 16 reduced runtime from 12.241 seconds to 0.787 seconds, with 97.2% parallel efficiency."],
    ],
  },
  {
    name: "CUDA Image Processing", lab: 4, image: "/labs/lab4_edge.webp",
    tech: ["C++", "CUDA", "Shared Memory", "Sobel Filter"],
    summary: "A GPU image processing pipeline that blurs grayscale images, detects edges and computes intensity histograms on an NVIDIA H200.",
    Preview: Compare,
    details: [
      ["Shared memory tiling", "Adjacent pixels reuse many of the same neighbors. The tiled kernel loads a region into shared memory so threads can reuse those samples. On a 1024 × 768 image, the tiled blur ran 1.09× faster than the global memory version."],
      ["Edge detection", "The Sobel filter measures intensity changes in two directions. The test image produced 53,490 edge pixels. Both blur kernels, the edge detector, histogram and sum reduction matched the CPU reference."],
    ],
  },
  {
    name: "3D Graphics Renderer", lab: 3, image: "/labs/01_default.webp",
    tech: ["C++", "OpenGL", "GLSL", "Blinn–Phong Lighting"],
    summary: "An OpenGL renderer with procedurally generated meshes, textured surfaces and an orbiting light. Switch views to inspect the geometry and surface normals.",
    Preview: Renderer,
    details: [
      ["Mesh generation", "The scene combines a ground plane, cubes and UV spheres. Each cube uses 24 vertices so adjacent faces can have distinct normals. Each sphere uses 16 stacks and 32 slices."],
      ["Lighting and diagnostics", "A directional light and an orbiting point light illuminate the scene. The fragment shader applies Blinn–Phong shading. The normals view encodes surface orientation as color, while wireframe exposes the underlying triangles."],
    ],
  },
  {
    name: "Buzz Battle", lab: 5, icon: Radar, image: "",
    tech: ["C++", "TCP", "UDP", "Sockets"],
    summary: "A networked game server that pairs automated players, validates turns and reports results over TCP. Clients discover the referee using UDP.",
    Preview: null,
    details: [
      ["Discovery and matchmaking", "A socket selector monitors discovery requests, new TCP connections and connected players. The referee manages the match while each client chooses its next shot."],
      ["Reliable turn handling", "TCP can deliver parts of a message or several messages in one read. A length prefix lets the receiver separate each turn from its result. If a player disconnects, the server records a forfeit and notifies the opponent."],
    ],
  },
  {
    name: "Parallel Game of Life", lab: 2, icon: Grid3X3, image: "",
    tech: ["C++", "OpenMP", "std::thread", "Cellular Automata"],
    summary: "Conway’s Game of Life implemented three ways. A serial reference, C++ threads and OpenMP evolve the same grid for direct comparison.",
    Preview: LifePreview,
    details: [
      ["Updating the grid", "Each cell reads its eight neighbors from the current generation. A second grid stores the next state so a newly updated cell cannot change its neighbors during the same step."],
      ["Parallel execution", "The threaded version assigns rows to workers and joins them before swapping grids. The OpenMP version schedules rows at runtime and uses a reduction to count live cells across threads."],
    ],
  },
];

export const labs = entries.map(entry => ({
  ...entry,
  Content: function LabContent() {
    return <div className="space-y-8">
      {entry.Preview && <entry.Preview />}
      <div>
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold font-montserrat">{entry.name}</h2>
          <a className="shrink-0" href={base+"Lab"+entry.lab} target="_blank" rel="noopener noreferrer">
            <Image src="/GitHub.png" width={40} height={40} alt={entry.name+" on GitHub"} />
          </a>
        </div>
        <p className="mt-3 text-lg leading-8 text-gray-600">{entry.summary}</p>
      </div>
      {entry.details.map(([title,body]) => <section key={title}>
        <h3 className="mb-3 text-2xl font-bold font-poppins">{title}</h3>
        <p className="text-lg leading-8 text-gray-600">{body}</p>
      </section>)}
            {entry.lab===2 && <a className="text-sky-800 underline" href={base+"Lab1/lab1"} target="_blank" rel="noopener noreferrer">View the original serial implementation ↗</a>}
    </div>;
  },
}));
