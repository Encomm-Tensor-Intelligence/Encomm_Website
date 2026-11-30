"use client";

import { useEffect, useRef } from "react";
import { architectCopy } from "@/content/architect";
import { useLanguage } from "@/lib/i18n";

export function ArchitectFilm() {
  const { language } = useLanguage();
  const film = architectCopy[language].film;
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !motion.matches) void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry && entry.isIntersecting && entry.intersectionRatio >= 0.5;
      sync();
    }, { threshold: [0, 0.5] });
    observer.observe(video);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);
  return (
    <figure className="architect-film">
      <video
        ref={ref}
        src="/media/architect/architect-overview.mp4"
        poster="/media/architect/architect-overview-poster.webp"
        muted playsInline loop preload="metadata" controls aria-label={film.aria}
      />
      <figcaption><span>{film.caption}</span><span>{film.status}</span></figcaption>
    </figure>
  );
}
