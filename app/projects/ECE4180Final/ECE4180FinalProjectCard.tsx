"use client";

import { useState } from "react";
import Image from "next/image";
import ECE4180FinalModal from "./ECE4180FinalModal";

export default function ECE4180FinalProjectCard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="hover:shadow-md transiton-shadow hover:bg-gray-100 rounded-2xl bg-white backdrop-blur-md border border-white/70 shadow-lg p-6 ring-1 ring-black/10"
      >
        <h3 className="text-slate-900 mb-2 text-lg font-bold font-montserrat">
          Embedded Intruder Detection System
        </h3>
        <Image
          src="/ECE4180/intruder-detection.png"
          alt="Embedded intruder detection system"
          width={1000}
          height={1000}
        />
        <p className="mt-2 text-sm text-gray-600">
          A dual-ESP32 detection system that combines servo scanning,
          ultrasonic ranging, Edge Impulse camera classification, FreeRTOS task
          scheduling, and synchronized buzzer/IR threat response.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-neutral-500">
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            ESP32-S3
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            ESP32-CAM
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            FreeRTOS
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            Edge Impulse
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            UART
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            PWM
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 font-bold">
            HC-SR04
          </span>
        </div>
        <div className="pt-4 flex justify-end">
          <span className="text-sm text-neutral-500">Learn More -&gt;</span>
        </div>
      </div>
      {open && <ECE4180FinalModal onClose={() => setOpen(false)} />}
    </>
  );
}
