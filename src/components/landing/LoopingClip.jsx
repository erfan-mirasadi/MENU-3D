"use client";
import { useEffect, useRef } from "react";

// Downloads and plays only while visible, and stays a still for people who prefer less motion.
export default function LoopingClip({ name, label }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = videoRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={`/landing/${name}.mp4`}
      poster={`/landing/${name}.webp`}
      aria-label={label}
      preload="none"
      muted
      loop
      playsInline
      className="aspect-296/584 w-full rounded-3xl object-cover ring-1 ring-white/15"
    />
  );
}
