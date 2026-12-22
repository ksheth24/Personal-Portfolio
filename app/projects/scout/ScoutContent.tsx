"use client";

import Image from "next/image";


function ScoutVideo({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      className="w-full aspect-video rounded-xl"
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}


export default function ScoutContent() {
  const pipeline = [
    {
      step: "01",
      title: "Cat Detection",
      desc: "The Raspberry Pi 5 runs the team’s model on an image. If it detects a cat, the Pi checks its position.",
    },
    {
      step: "02",
      title: "Doorway Check",
      desc: "If the cat overlaps the doorway, the gate stays open so it can move fully inside.",
    },
    {
      step: "03",
      title: "Distance Check",
      desc: "For up to 20 seconds, the ultrasonic sensor checks for an object within 12 cm of the back of the trap.",
    },
    {
      step: "04",
      title: "Gate Release",
      desc: "When the sensor confirms the distance, the servo rotates 90 degrees and pulls the cord to release the gate.",
    },
  ];

  const hardware = [
    { label: "Controller", value: "Raspberry Pi 5", detail: "Runs inference and controls the gate" },
    { label: "Ranging", value: "HC-SR04", detail: "Rear-mounted ultrasonic sensor" },
    { label: "Actuator", value: "DSSERVO", detail: "20 kg digital servo linked to the trigger" },
  ];

  return (
    <div className="space-y-10">
      <ScoutVideo id="U_sg_P_4JBQ" title="SCOUT cat detection demo" />
      <div>
        <div className="flex flex-row space-x-5 items-center">
          <h2 className="text-3xl font-bold font-montserrat">
            SCOUT
          </h2>
          <a
            href="https://github.com/sudikshadas1/scout"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/GitHub.png"
              className="w-10 hover:scale-110 transition"
              alt="SCOUT on GitHub"
              width={40}
              height={40}
            />
          </a>
        </div>
        <p className="mt-3 text-gray-600 text-lg leading-8">
          A Raspberry Pi 5–based trap built for CS 4605 (Mobile and Ubiquitous
          Computing) at Georgia Tech. SCOUT helps trap-neuter-return volunteers
          distinguish cats from other animals using an on-device image classifier.
          An HC-SR04 ultrasonic sensor checks the animal’s position before a servo
          releases the gate.
        </p>
      </div>
      <div>
        <h3 className="mb-3 text-2xl font-bold font-poppins">Hardware Prototype</h3>
        <p className="text-gray-600 text-lg leading-8">
          <strong>Role:</strong> Hardware team member responsible for the entire
          physical prototype, from design and assembly through testing.
        </p>
        <p className="mt-3 text-gray-600 text-lg leading-8">
          Two push buttons arm and disarm the trap. A rear-mounted sensor measures
          how far the animal has entered. Once both checks pass, the Raspberry Pi
          drives a servo that pulls a cord attached to the gate’s mechanical trigger.
        </p>
      </div>

      <div>
        <h3 className="mb-5 text-2xl font-bold font-poppins">
          Detection Pipeline
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pipeline.map((p) => (
            <div
              key={p.step}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition relative"
            >
              <span className="text-xs font-mono text-gray-300 absolute top-3 right-4">
                {p.step}
              </span>
              <h4 className="font-semibold text-lg pr-8">{p.title}</h4>
              <p className="text-gray-600 leading-7 mt-1">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-5 text-2xl font-bold font-poppins">
          Prototype Testing
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3 text-gray-600 text-lg leading-8">
            <p>
              The Pi camera could not capture enough detail for reliable classification.
              The <strong>50 staged trials</strong> paired uploaded animal photos
              with a physical target. No live animals were used.
            </p>
            <p>
              The gate stayed open in <strong>all 8 doorway trials</strong>.
              In the three trials where it failed to close, the servo turned
              but the cord slipped off the trigger.
            </p>
          </div>

          <div className="p-5 border border-gray-200 rounded-xl space-y-3">
            <h4 className="font-semibold mb-2">Test Results</h4>
            {[
              { k: "Correct gate actions", v: "47 / 50" },
              { k: "Doorway trials kept open", v: "8 / 8" },
              { k: "Missed closures", v: "3" },
              { k: "Typical detection time", v: "23 ms" },
            ].map(({ k, v }) => (
              <div
                key={k}
                className="flex justify-between text-sm border-b border-gray-100 pb-2 last:border-0 last:pb-0"
              >
                <span className="text-gray-500">{k}</span>
                <span className="font-medium text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-5 text-2xl font-bold font-poppins">
          Hardware
        </h3>
        <div className="mb-6 space-y-8">
          {[
            {
              title: "Component Layout",
              src: "/scout/components.png",
              width: 1247,
              height: 807,
              alt: "SCOUT trap with the Pi, power adapter and buttons on top, the servo and trigger by the gate, and the ultrasonic sensor at the rear.",
            },
            {
              title: "Wiring Diagram",
              src: "/scout/wiring.png",
              width: 811,
              height: 687,
              alt: "Raspberry Pi 5 connections to the HC-SR04 sensor, digital servo, and arm and disarm buttons.",
            },
          ].map(({ title, src, width, height, alt }) => (
            <figure key={src}>
              <a href={src} target="_blank" rel="noopener noreferrer"
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-sky-700">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-semibold">{title}</h4>
                  <span className="text-sm text-sky-800 group-hover:underline">Open full size ↗</span>
                </div>
                <Image src={src} alt={alt} width={width} height={height} unoptimized
                  className="mx-auto h-auto max-w-full rounded-xl border border-gray-200" />
              </a>
            </figure>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hardware.map((hw) => (
            <div key={hw.label} className="p-4 border border-gray-200 rounded-lg">
              <span className="text-xs font-medium text-blue-500 uppercase tracking-wide">
                {hw.label}
              </span>
              <p className="mt-1 text-xl font-semibold">{hw.value}</p>
              <p className="text-gray-500">{hw.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-2xl font-bold font-poppins">Non-Cat Detection Demo</h3>
        <ScoutVideo id="Ljw960T91uE" title="SCOUT non-cat detection demo" />
      </div>
    </div>
  );
}
