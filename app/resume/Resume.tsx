import { FileClock } from "lucide-react";
import Card from "../Card";

function ResumeCard() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[linear-gradient(135deg,#f8fafc_0%,#e0f2fe_48%,#dbeafe_100%)]">
      <div className="absolute left-1/2 top-32 h-80 w-80 -translate-x-1/2 rounded-full bg-white/35 blur-3xl" />
      <div className="absolute right-[-8rem] top-72 h-80 w-80 rounded-full bg-sky-200/45 blur-3xl" />

      <div className="relative z-10 flex justify-center pt-12">
        <Card />
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-16">
        <div className="w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 shadow-xl ring-1 ring-slate-900/5 backdrop-blur">
          <div className="border-b border-slate-200 bg-slate-950 px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-400/15">
                <FileClock className="h-5 w-5 text-sky-200" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-sky-200">
                  Resume
                </p>
                <h1 className="text-2xl font-bold font-montserrat">
                  Work in progress
                </h1>
              </div>
            </div>
          </div>

          <div className="px-6 py-10 text-center sm:px-10">
            <h2 className="text-4xl font-bold text-slate-950 font-montserrat sm:text-5xl">
              Resume page coming soon.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-600 font-poppins">
              This section is currently being updated and is temporarily
              unavailable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumeCard;
