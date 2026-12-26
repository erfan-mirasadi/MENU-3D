"use client";
import Image from "next/image";
import { MdViewInAr } from "react-icons/md";
import { RiAddLine } from "react-icons/ri";
import DishDock from "./DishDock";
import { useDish } from "./DishProvider";

// Sized in `em` so the whole mock scales with one font-size.
export default function PhoneMenu({ t, className = "" }) {
  const { dish } = useDish();

  return (
    <div
      className={`relative flex aspect-9/19 w-[23em] flex-col overflow-hidden rounded-[3.2em] border border-white/25 bg-black shadow-[inset_0_0_0_0.45em_#17161c,0_0_6em_rgba(234,124,105,0.14)] ${className}`}
    >
      <div className="flex flex-col items-center px-[1.6em] pt-[2.6em] text-center">
        <Image
          src="/logo-web.png"
          alt=""
          width={96}
          height={96}
          sizes="64px"
          className="h-[3em] w-auto"
        />
        <p className="mt-[0.5em] text-[1.9em] leading-[1.05] font-black tracking-tight text-balance uppercase">
          {t.dishes[dish.id]}
        </p>
        <p className="mt-[0.1em] font-mono text-[2.1em] font-bold text-accent">
          {dish.price}
          <span className="text-[0.55em]">₺</span>
        </p>
        <p className="mt-[0.7em] flex items-center gap-[0.6em] rounded-full border border-white/20 bg-white/8 px-[1.4em] py-[0.7em] text-[0.8em] font-bold tracking-wide uppercase">
          <MdViewInAr className="text-[1.5em]" />
          {t.showOnTable}
        </p>
      </div>

      <div className="mt-auto ms-[1.6em] mb-[1.4em] grid size-[3.4em] place-items-center rounded-full border border-white/20">
        <RiAddLine className="text-[1.7em]" />
      </div>
      <div className="rounded-t-[2.2em] border-t border-white/10 bg-white/5 pt-[1.3em] pb-[2.2em]">
        <DishDock names={t.dishes} className="px-[1.4em] text-[0.82em]" />
      </div>
    </div>
  );
}
