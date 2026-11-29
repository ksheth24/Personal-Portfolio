import type { LucideIcon } from "lucide-react";

type NavIconProps = {
  icon: LucideIcon;
  label: string;
};

export default function NavIcon({ icon: Icon, label }: NavIconProps) {
  return (
    <div className="relative flex size-10 items-center justify-center text-white">
      <Icon aria-hidden="true" size={22} />

      {/* Hover description */}
      <span
        aria-hidden="true"
        className="
          absolute top-full mt-2
          rounded-md bg-black px-2 py-1
          text-xs text-white
          opacity-0 translate-y-1
          group-hover:opacity-100 group-hover:translate-y-0
          group-focus-visible:opacity-100 group-focus-visible:translate-y-0
          transition-all duration-200 ease-out
          pointer-events-none
        "
      >
        {label}
      </span>

    </div>
  );
}
