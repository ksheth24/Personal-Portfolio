"use client";

import Image from "next/image";

export default function ECE4180FinalContent() {
  const pipeline = [
    {
      step: "01",
      title: "Servo Sweeps",
      desc: "A servo motor continuously pans 0-180 degrees on FreeRTOS core 0, scanning the environment. It pauses only when a triangle threat is confirmed.",
    },
    {
      step: "02",
      title: "Ultrasonic Detect",
      desc: "An HC-SR04 ultrasonic sensor on core 1 polls distance every 50 ms. Objects within 24 cm trigger an inference request to the camera board.",
    },
    {
      step: "03",
      title: "Camera Classifies",
      desc: "The ESP32-CAM captures 5 frames, runs an Edge Impulse model on each, and returns the majority-vote label over UART.",
    },
    {
      step: "04",
      title: "Threat Response",
      desc: "On a triangle detection, a buzzer and IR emitter fire in sync on core 1 at high priority. Circle detections are ignored while the servo keeps sweeping.",
    },
  ];

  const hardware = [
    { label: "Main MCU", value: "ESP32-S3", detail: "FreeRTOS, dual-core" },
    { label: "Camera", value: "ESP32-CAM (AI Thinker)", detail: "QVGA @ 320x240, PSRAM" },
    { label: "Ranging", value: "HC-SR04", detail: "Trig: p8, Echo: p7, 24 cm threshold" },
    { label: "Actuator", value: "Servo Motor", detail: "PWM on p21, 0-180 degree sweep" },
    { label: "Alert", value: "Buzzer + IR LED", detail: "LEDC PWM p5, digital p37" },
    { label: "Link", value: "UART Serial1", detail: "115200 baud, TX: p43, RX: p44" },
  ];

  const tasks = [
    {
      name: "servoTask",
      core: "Core 0",
      priority: "1",
      stack: "3072 B",
      desc: "Increments or decrements servo angle by 1 degree every 15 ms. Halts when the isTriangle flag is set.",
      color: "text-blue-500",
    },
    {
      name: "sensorTask",
      core: "Core 1",
      priority: "1",
      stack: "6144 B",
      desc: "Polls HC-SR04 every 50 ms. On detection, sends 'active' over UART and waits up to 2 s for classifier response. Updates shared flags.",
      color: "text-green-500",
    },
    {
      name: "alertTask",
      core: "Core 1",
      priority: "2",
      stack: "3072 B",
      desc: "Highest-priority task. Pulses buzzer at 2 kHz and drives IR LED whenever the enemyDetected flag is true.",
      color: "text-red-500",
    },
  ];

  return (
    <div className="space-y-10">
      <Image
        src="/ECE4180/intruder-detection-cleaned.png"
        alt="Embedded intruder detection system prototype"
        width={1536}
        height={1024}
        className="w-full aspect-[3188/1679] object-contain rounded-xl bg-[#e6e6e6]"
      />
      <div>
        <div className="flex flex-row space-x-5 items-center">
          <h2 className="text-3xl font-bold font-montserrat">
            Embedded Intruder Detection System
          </h2>
          <a
            href="https://github.com/ksheth24/ECE4180/tree/main/FinalProject"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/GitHub.png"
              className="w-10 hover:scale-110 transition"
              alt="githublogo"
              width={40}
              height={40}
            />
          </a>
        </div>
        <p className="mt-3 text-gray-600 text-lg leading-8">
          A dual-ESP32 intruder detection system built for ECE 4180 (Embedded
          Systems Design) at Georgia Tech. A servo-mounted ultrasonic sensor
          scans for nearby objects; when triggered, an ESP32-CAM runs an
          on-device Edge Impulse classifier to distinguish threats from
          non-threats, firing a buzzer and IR emitter only on a confirmed match.
          The entire pipeline runs across three FreeRTOS tasks pinned to
          specific cores.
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
          On-Device ML with Edge Impulse
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3 text-gray-600 text-lg leading-8">
            <p>
              The ESP32-CAM runs a <strong>shapes classifier</strong> trained
              and exported via Edge Impulse. Frames are captured at{" "}
              <strong>320x240 (QVGA)</strong>, converted from JPEG to RGB888,
              and cropped/interpolated to match the model&apos;s input
              dimensions before inference.
            </p>
            <p>
              To improve reliability, the system captures{" "}
              <strong>5 frames per trigger</strong> and returns the{" "}
              <strong>majority-vote label</strong>, reducing single-frame
              misclassifications caused by motion blur or lighting variation.
            </p>
            <p>
              Inference results and the last captured JPEG are also exposed
              over a lightweight <strong>WiFi web server</strong>{" "}
              auto-refreshing every 3 s for live debugging without a serial
              connection.
            </p>
          </div>

          <div className="p-5 border border-gray-200 rounded-xl space-y-3">
            <h4 className="font-semibold mb-2">Classifier Details</h4>
            {[
              { k: "Framework", v: "Edge Impulse EON Compiler" },
              { k: "Model input", v: "RGB888, QVGA (320x240)" },
              { k: "Labels", v: "triangle, circle" },
              { k: "Voting", v: "5-sample majority vote" },
              { k: "Result buffer", v: "Ring buffer, 50 entries" },
              { k: "Debug endpoint", v: "HTTP /json + /image over WiFi" },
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
          FreeRTOS Task Architecture
        </h3>
        <div className="space-y-4">
          {tasks.map((t) => (
            <div
              key={t.name}
              className="p-5 border border-gray-200 rounded-xl hover:shadow-md transition"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className={`font-mono font-bold ${t.color}`}>
                  {t.name}()
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  {t.core}
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  Priority {t.priority}
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  {t.stack} stack
                </span>
              </div>
              <p className="text-gray-600 leading-7">{t.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-gray-500 leading-7">
          <code className="bg-gray-100 px-1 rounded text-xs">loop()</code>{" "}
          calls{" "}
          <code className="bg-gray-100 px-1 rounded text-xs">
            vTaskDelete(NULL)
          </code>{" "}
          immediately; all logic lives in the three pinned tasks above.
        </p>
      </div>

      <div>
        <h3 className="mb-5 text-2xl font-bold font-poppins">Hardware</h3>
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
        <h3 className="mb-3 text-2xl font-bold font-poppins">Project Demo</h3>
        <p className="mb-4 text-gray-600 text-lg leading-8">
          Live demo of the detection pipeline: servo sweep, ultrasonic trigger,
          camera inference, and alert response.
        </p>
        <iframe
          className="rounded-xl w-full aspect-video"
          src="https://www.youtube.com/embed/jKHH-dgyvME?si=mlaV6PndHWkkrJnf"
          title="ECE 4180 Final Project Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
