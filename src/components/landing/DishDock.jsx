"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { DISHES } from "./dishes";
import { useDish } from "./DishProvider";

export default function DishDock({ names, loadingId, className = "" }) {
  const { dish: active, setDish } = useDish();
  const dockRef = useRef(null);

  // The page has two docks, so a dish picked in one can be scrolled out of view in the other.
  useEffect(() => {
    const dock = dockRef.current;
    const tile = dock.querySelector("[aria-pressed=true]").getBoundingClientRect();
    const view = dock.getBoundingClientRect();
    dock.scrollBy({
      left: tile.left + tile.width / 2 - view.left - view.width / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <div
      ref={dockRef}
      className={`no-scrollbar -my-[1.5em] flex gap-[0.8em] overflow-x-auto overscroll-x-contain py-[1.5em] ${className}`}
    >
      {DISHES.map((dish) => {
        const isActive = dish.id === active.id;
        return (
          <button
            key={dish.id}
            type="button"
            aria-pressed={isActive}
            aria-label={names[dish.id]}
            onClick={() => setDish(dish)}
            className={`grid h-[3.3em] w-[5em] shrink-0 cursor-pointer place-items-center overflow-hidden rounded-[1.1em] bg-linear-to-b from-white/20 to-white/5 ring-1 transition duration-500 active:scale-95 ${
              isActive
                ? "scale-105 shadow-[0_5px_24px_rgba(234,124,105,0.5)] ring-white/60"
                : "opacity-60 ring-white/15 hover:opacity-100"
            } ${loadingId === dish.id ? "animate-pulse" : ""}`}
          >
            <Image
              src={`/landing/${dish.id}.webp`}
              alt=""
              width={160}
              height={160}
              sizes="80px"
              className="w-[82%]"
            />
          </button>
        );
      })}
    </div>
  );
}
