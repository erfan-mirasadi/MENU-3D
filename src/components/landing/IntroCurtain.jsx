"use client";
import { useState } from "react";

// Hides the stage until the first 3D dish is ready. On slow connections `intro-timeout`
// fades it out anyway, even if the scripts never arrive.
export default function IntroCurtain({ isReady }) {
  const [isGone, setIsGone] = useState(false);
  if (isGone) return null;

  const remove = ({ target, currentTarget }) => {
    if (target === currentTarget) setIsGone(true);
  };

  return (
    <div
      aria-hidden="true"
      data-intro
      data-ready={isReady || undefined}
      onAnimationEnd={remove}
      onTransitionEnd={remove}
      className="group absolute inset-0 grid animate-[intro-timeout_0.5s_5s_forwards] place-items-center bg-black transition-[translate] delay-250 duration-800 ease-[cubic-bezier(0.76,0,0.24,1)] data-ready:-translate-y-full data-ready:animate-none motion-reduce:delay-0 motion-reduce:duration-1"
    >
      <p dir="ltr" className="relative overflow-hidden font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-tight">
        Menu 3D
        <span className="absolute inset-0 animate-[intro-fill_5s_cubic-bezier(0.1,0.6,0.3,1)_forwards] bg-black/80 transition-opacity duration-250 group-data-ready:opacity-0" />
      </p>
    </div>
  );
}
