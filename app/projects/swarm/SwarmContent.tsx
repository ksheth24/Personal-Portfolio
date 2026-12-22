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
        <h2 className="text-3xl font-bold font-montserrat">Swarm — Parallel N-Body Simulator</h2>
        <p className="mt-3 text-gray-600 text-lg leading-8">
          In Swarm, every particle pulls on every other particle. Doubling the number of
          particles roughly quadruples the work needed to calculate gravity. For my ECE 4122
          final project at Georgia Tech, I extended a serial C++ simulator with an OpenMP
          backend and an interactive OpenGL viewer.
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
            I parallelized the outer loop with <code className="text-base">schedule(static)</code>.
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
        <h3 className="mb-5 text-2xl font-bold font-poppins">Leapfrog Integration</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["Half kick", "The simulation starts with a rotating disk. Each particle’s velocity advances by half a time step using its current acceleration."],
            ["Drift", "The updated velocities move all particles forward one full step. The solver then recalculates gravity at the new positions."],
            ["Half kick", "The new accelerations complete the velocity update. Reusing them at the start of the next step saves a second gravity calculation."],
          ].map(([title, body], index) => (
            <div key={title} className="relative rounded-lg border border-gray-200 p-4 transition hover:shadow-md">
              <span className="absolute right-4 top-3 font-mono text-xs text-gray-300">0{index + 1}</span>
              <h4 className="pr-8 text-lg font-semibold">{title}</h4>
              <p className="mt-1 leading-7 text-gray-600">{body}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-5 text-2xl font-bold font-poppins">Performance</h3>
        <p className="mb-5 text-lg leading-8 text-gray-600">
          I benchmarked 4,096 particles on an AMD EPYC 7513 on Georgia Tech’s PACE-ICE cluster.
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
        <h3 className="mb-5 text-2xl font-bold font-poppins">Checking numerical accuracy</h3>
        <p className="mb-4 text-lg leading-8 text-gray-600">
          The verification mode starts both backends from the same seed and advances them
          for the same number of steps. It checks the largest difference along any axis
          for any particle, so a single diverging trajectory can fail the comparison.
          It also compares the total energy of the two systems.
        </p>
        <dl className="divide-y divide-gray-100 rounded-xl border border-gray-200 px-5">
          {[
            ["Maximum position component error", "0.001"],
            ["Maximum velocity component error", "0.01"],
            ["Absolute difference in total energy", "0.0001"],
          ].map(([metric, limit]) => (
            <div key={metric} className="flex justify-between gap-4 py-3">
              <dt className="text-gray-600">{metric}</dt>
              <dd className="whitespace-nowrap font-mono">&lt; {limit}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h3 className="mb-5 text-2xl font-bold font-poppins">Rendering particle speed in OpenGL</h3>
        <div className="space-y-4 text-lg leading-8 text-gray-600">
          <p>
            For each frame, I pack every particle’s 3D position and speed into a vertex.
            I update a reusable vertex buffer with <code>glBufferSubData</code> and draw
            the entire swarm in one <code>GL_POINTS</code> call.
          </p>
          <p>
            The GLSL vertex shader applies the camera and perspective transforms.
            The fragment shader maps speed to color, making faster particles stand out
            as the disk rotates. I measured about <strong>51 FPS</strong> in the viewer.
          </p>
          <figure className="rounded-xl bg-slate-950 p-5 text-sm text-white">
            <div className="h-2 rounded-full bg-linear-to-r from-[#3380ff] to-[#ff661a]" />
            <figcaption className="mt-2 flex justify-between gap-3">
              <span>At rest</span><span>2+ simulation units per time unit</span>
            </figcaption>
          </figure>
          <p>
            The viewer lets me orbit and zoom, pause the simulation, change the time step,
            and switch between serial and OpenMP execution without restarting the swarm.
          </p>
        </div>
      </section>
    </div>
  );
}
