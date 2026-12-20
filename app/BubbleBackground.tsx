import { GravityStarsBackground } from "@/components/animate-ui/components/backgrounds/gravity-stars";

export default function BubbleBackground({ fixed = false }: { fixed?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-0 -z-10 bg-gradient-to-br from-slate-100 via-sky-100 to-blue-200 ${fixed ? "fixed" : "absolute rounded-xl"}`}
    >
      <GravityStarsBackground
        starsCount={125}
        glowIntensity={29}
        starsSize={4}
        movementSpeed={0.75}
        gravityStrength={100}
        starsInteraction
      />
    </div>
  );
}
