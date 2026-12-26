"use client";
import { useEffect, useRef, useState } from "react";
import { useDish } from "./DishProvider";

// The paper gets longer as each `data-station` on the page scrolls past the middle of the screen.
export default function OrderReceipt({ t, stations }) {
  const { dish } = useDish();
  const [printed, setPrinted] = useState(-1);
  const paperRef = useRef(null);

  useEffect(() => {
    const section = paperRef.current.closest("section");
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setPrinted(Number(current.target.dataset.station));
      },
      { rootMargin: "-50% 0px" },
    );
    section.querySelectorAll("[data-station]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={paperRef}
      className="receipt bg-[#f4f3f1] px-5 pt-4 pb-6 font-mono text-sm text-black rtl:font-(family-name:--font-vazirmatn) lg:px-7 lg:pt-8 lg:pb-10 lg:text-base"
    >
      <p className="flex justify-between font-bold">
        <span>Menu 3D</span>
        <span>T-01</span>
      </p>
      <p className="mt-2 flex justify-between gap-4 border-y border-dashed border-black/40 py-2 lg:mt-5 lg:py-5 lg:text-xl lg:font-bold">
        <span>1 × {t.dishes[dish.id]}</span>
        <span className="whitespace-nowrap">{t.prices[dish.id]}</span>
      </p>
      <ul className="lg:mt-3">
        {stations.map((station, index) => (
          <li
            key={station}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ${
              index <= printed ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
            } ${index === printed ? "" : "max-lg:hidden"}`}
          >
            <span className="flex items-baseline justify-between gap-4 overflow-hidden">
              <span className="pt-2 font-bold">{t.stations[station].title}</span>
              <span className="text-end text-black/65">{t.stations[station].receipt}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
