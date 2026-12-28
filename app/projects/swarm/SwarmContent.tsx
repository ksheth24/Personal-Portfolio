import Image from "next/image";

export default function SwarmContent() {
  return (
    <div className="space-y-10">
      <iframe
        className="aspect-video w-full rounded-xl"
        src="https://www.youtube-nocookie.com/embed/wL_pDeNv8qw"
        title="Swarm parallel N-body gravity simulator demo"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <div>
        <div className="flex items-center gap-5">
          <h2 className="text-3xl font-bold font-montserrat">Swarm — Parallel N-Body Simulator</h2>
          <a
            href="https://github.com/ksheth24/ECE4122/tree/main/Final%20Project"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <Image src="/GitHub.png" width={40} height={40} alt="Swarm on GitHub" className="transition hover:scale-110" />
          </a>
        </div>
        <p className="mt-3 text-gray-600 text-lg leading-8">
          A parallel N-body gravity simulator built for ECE 4122 at Georgia Tech.
          Swarm uses <strong>OpenMP</strong> to distribute gravitational force
          calculations across CPU threads and <strong>OpenGL</strong> to render
          a rotating disk of particles in 3D. The viewer color-codes particles by
          speed and supports camera controls, adjustable time steps, and real-time
          switching between serial and parallel execution.
        </p>
      </div>
      <section>
        <h3 className="mb-5 text-2xl font-bold font-poppins">Parallelizing gravity with OpenMP</h3>
        <div className="space-y-4 text-lg leading-8 text-gray-600">
          <p>
            At 4,096 particles, one pass through the nested force loops takes
            <strong> 16,777,216 iterations</strong>. Each iteration computes the displacement
            between a target and a source particle. A small softening term keeps the acceleration
            finite when two positions coincide.
          </p>
          <figure className="rounded-xl border border-gray-200 bg-slate-50 p-5">
            <div className="font-mono text-base text-slate-900 sm:text-lg">
              Δa = G m Δr / (|Δr|² + ε²)<sup>3/2</sup>
            </div>
            <figcaption className="mt-2 text-sm leading-6">
              One source’s contribution to acceleration. G is the gravitational constant,
              m is the source mass, Δr points toward the source, and ε is the softening length.
            </figcaption>
          </figure>
          <p>
            OpenMP distributes the outer loop across threads using <code className="text-base">schedule(static)</code>.
            Every target scans the same number of sources, so the threads can split the targets
            evenly before the loop starts. With eight threads, each handles 512 targets.
          </p>
          <p>
            The solver stores x, y, z and mass in separate arrays. Each thread reads those
            shared arrays in order, sums three acceleration components in local variables,
            and writes only its own targets’ results. This avoids locks and preserves the
            serial order of floating-point additions for each particle.
          </p>
        </div>
      </section>
      <div>
        <h3 className="mb-5 text-2xl font-bold font-poppins">Performance</h3>
        <p className="mb-5 text-lg leading-8 text-gray-600">
          The 4,096-particle benchmark ran on an AMD EPYC 7513 in Georgia Tech’s PACE-ICE cluster.
          The eight-thread run achieved 7.87× speedup, or about 98% parallel efficiency.
          These timings measure the simulation step with rendering disabled.
        </p>
        <dl className="grid gap-4 sm:grid-cols-3">
          {[["Serial", "58.883 ms/step"], ["OpenMP", "7.479 ms/step"], ["Speedup", "7.87×"]].map(([label, value]) => {
            return (
              <div key={label} className="rounded-lg border border-gray-200 p-4">
                <dt className="text-xs font-medium uppercase tracking-wide text-blue-500">{label}</dt>
                <dd className="mt-1 text-xl font-semibold">{value}</dd>
              </div>
            );
          })}
        </dl>
      </div>
      <section>
        <h3 className="mb-5 text-2xl font-bold font-poppins">Rendering particle speed in OpenGL</h3>
        <div className="space-y-4 text-lg leading-8 text-gray-600">
          <p>
            For each frame, the renderer packs every particle’s 3D position and speed into a vertex.
            It updates a reusable vertex buffer with <code>glBufferSubData</code> and draws
            the entire swarm in one <code>GL_POINTS</code> call.
          </p>
          <p>
            The GLSL vertex shader applies the camera and perspective transforms.
            The fragment shader maps speed to color, making faster particles stand out
            as the disk rotates. The viewer ran at about <strong>51 FPS</strong> during testing.
          </p>
          <figure className="rounded-xl bg-slate-950 p-5 text-sm text-white">
            <div className="h-2 rounded-full bg-linear-to-r from-[#3380ff] to-[#ff661a]" />
            <figcaption className="mt-2 flex justify-between gap-3">
              <span>At rest</span><span>2+ simulation units per time unit</span>
            </figcaption>
          </figure>
          <p>
            Users can orbit and zoom, pause the simulation, change the time step,
            and switch between serial and OpenMP execution without restarting the swarm.
          </p>
        </div>
      </section>
    </div>
  );
}
