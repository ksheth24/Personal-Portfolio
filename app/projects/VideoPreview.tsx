"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export default function VideoPreview({ src, label, poster }: { src: string; label: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {
          // The browser may block autoplay in power-saving mode.
        });
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={src}
      aria-label={label}
      poster={poster}
      className="aspect-video w-full rounded-xl bg-black object-cover"
      preload="metadata"
      muted
      playsInline
      loop
      disablePictureInPicture
      controls={!!reduced}
    />
  );
}
