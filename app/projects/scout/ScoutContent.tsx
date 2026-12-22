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
          SCOUT (Smart Cat Observation &amp; Unmanned Trap) is a smart trap
          our team built for CS 4605 at Georgia Tech to help volunteers
          with trap-neuter-return programs. It combines image recognition
          with an ultrasonic sensor to check that a cat is fully inside
          before closing the gate.
        </p>
        <p className="mt-3 text-gray-600 text-lg leading-8">
          I was on the hardware team and <strong>owned the entire hardware
          prototype</strong>. I wired the sensor and servo to the Raspberry
          Pi, mounted them on the trap, and connected the servo arm to the
          existing mechanical trigger with a cord.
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
              The Pi camera images were too low in quality for reliable classification,
              so we paired uploaded animal photos with a physical target for
              <strong> 50 staged trials</strong>. We used no live animals.
            </p>
            <p>
              The gate stayed open in <strong>all 8 doorway trials</strong>.
              In the three trials where it failed to close, the servo turned
              but the cord slipped off the trigger. Securing that connection
              would be my first change to the next prototype.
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
        <Image
        src="/scout/prototype.png"
        alt="SCOUT prototype with the servo mounted beside the trap door"
        width={994}
        height={873}
        className="mb-5 w-full aspect-[3188/1679] object-contain rounded-xl bg-[#e6e6e6]"
      />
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
