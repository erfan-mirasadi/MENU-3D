"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { RiDragMoveLine } from "react-icons/ri";
import DishDock from "./DishDock";
import IntroCurtain from "./IntroCurtain";
import PhoneMenu from "./PhoneMenu";
import { useDish } from "./DishProvider";

const DishCanvas = dynamic(() => import("./DishCanvas"), { ssr: false });

const EASE_PER_MS = 0.018;

const smoothstep = (from, to, value) => {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
};

function DishSlot({ step, dishId, isLive, className }) {
  return (
    <div
      data-slot={step}
      aria-hidden="true"
      className={`pointer-events-none aspect-square ${className}`}
    >
      <Image
        src={`/landing/${dishId}.webp`}
        alt=""
        fill
        preload={step === "hero"}
        sizes="(max-width: 768px) 92vw, 700px"
        className={`object-contain transition-opacity duration-300 ${isLive ? "opacity-0" : ""}`}
      />
    </div>
  );
}

export default function DishStage({ t, demoHref }) {
  const { dish } = useDish();
  const [readyId, setReadyId] = useState(null);
  const [isOnScreen, setIsOnScreen] = useState(true);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const lastPointRef = useRef(null);
  // Read by the render loop every frame, so none of this may live in state.
  const motionRef = useRef({
    phone: 0,
    table: 0,
    spin: 0,
    lean: 0,
    velocity: 0,
    idleSpeed: 0.22,
    isDragging: false,
  });
  const handleReady = useCallback((id) => setReadyId(id), []);

  useEffect(() => {
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = motionRef.current;
    // Only the elements whose classes read a number receive it, see globals.css.
    const layers = {
      phone: stageRef.current.querySelectorAll('[class*="--phone"]'),
      table: stageRef.current.querySelectorAll('[class*="--table"]'),
    };
    let stageHeight;
    let frame = 0;
    let lastTime = 0;
    if (isCalm) motion.idleSpeed = 0;

    // CSS choreographs every layer from these two numbers. They ease towards the scroll
    // position, so a coarse mouse wheel or a dropped frame never shows up as a jump.
    const moveLayers = (time) => {
      const progress = window.scrollY / stageHeight;
      const targets = {
        phone: smoothstep(0.12, 0.95, progress),
        table: smoothstep(1.35, 2.15, progress),
      };
      const elapsed = lastTime ? time - lastTime : 16;
      const ease = isCalm ? 1 : 1 - Math.exp(-elapsed * EASE_PER_MS);
      let isMoving = false;

      for (const [name, target] of Object.entries(targets)) {
        const gap = target - motion[name];
        if (gap === 0) continue;
        motion[name] = Math.abs(gap) < 0.0005 ? target : motion[name] + gap * ease;
        layers[name].forEach((layer) => layer.style.setProperty(`--${name}`, motion[name]));
        isMoving = true;
      }
      lastTime = isMoving ? time : 0;
      frame = isMoving ? requestAnimationFrame(moveLayers) : 0;
    };
    const followScroll = () => {
      frame ||= requestAnimationFrame(moveLayers);
    };
    const measure = () => {
      stageHeight = stageRef.current.clientHeight;
      followScroll();
    };
    const observer = new IntersectionObserver(([entry]) =>
      setIsOnScreen(entry.isIntersecting),
    );

    measure();
    observer.observe(trackRef.current);
    window.addEventListener("scroll", followScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", followScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const startDrag = (event) => {
    if (event.target.closest("a, button")) return;
    lastPointRef.current = { x: event.clientX, y: event.clientY };
    motionRef.current.isDragging = true;
  };

  const drag = (event) => {
    const last = lastPointRef.current;
    if (!last) return;
    const motion = motionRef.current;
    const deltaX = event.clientX - last.x;
    motion.spin += deltaX * 0.008;
    motion.velocity = Math.max(-9, Math.min(9, deltaX * 0.4));
    if (event.pointerType === "mouse") {
      const lean = motion.lean + (event.clientY - last.y) * 0.004;
      motion.lean = Math.max(-0.5, Math.min(0.7, lean));
    }
    lastPointRef.current = { x: event.clientX, y: event.clientY };
  };

  const endDrag = () => {
    lastPointRef.current = null;
    motionRef.current.isDragging = false;
  };

  const isLive = readyId !== null;
  const slotProps = { dishId: dish.id, isLive };

  return (
    <section ref={trackRef} className="relative h-[355svh] has-data-intro:z-30">
      <div
        ref={stageRef}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        style={{ "--dish-scale": dish.scale ?? 1 }}
        className="sticky top-0 h-svh cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
      >
        {/* Step 1: the dish cuts through the headline */}
        <div className="absolute inset-0 grid grid-cols-1 grid-rows-[auto_1fr_auto_auto] px-5 pt-16 pb-5 sm:px-10 sm:pb-9 wide:pt-20">
          <h1 className="contents">
            <span className="row-start-1 translate-x-[calc(var(--phone)*var(--start)*75vw)] font-display text-(length:--title-size) leading-[0.92] uppercase opacity-[calc(1-var(--phone)*1.3)]">
              {t.title[0]}
            </span>{" "}
            <span className="row-start-3 justify-self-end translate-x-[calc(var(--phone)*var(--start)*-75vw)] text-end font-display text-(length:--title-size) leading-[0.92] uppercase opacity-[calc(1-var(--phone)*1.3)]">
              {t.title[1]}
            </span>
          </h1>
          <div className="relative row-start-2 [container-type:size]">
            <DishSlot
              step="hero"
              {...slotProps}
              className="absolute top-1/2 left-1/2 w-[calc(min(96vw,195cqh)*var(--dish-scale))] -translate-1/2 opacity-[calc(1-var(--phone)*2)] wide:w-[calc(min(46vw,var(--dish-fill))*var(--dish-scale))]"
            />
          </div>
          <div className="row-start-4 mt-4 flex translate-y-[calc(var(--phone)*(100%+3rem))] flex-col gap-4 sm:gap-6 wide:flex-row wide:items-end wide:justify-between">
            <div className="flex max-w-md flex-col gap-4">
              <p className="text-[0.95rem] leading-relaxed text-pretty text-white/70 short:hidden lg:text-base">
                {t.intro}
              </p>
              <div className="flex items-center gap-5">
                <Link
                  href={demoHref}
                  className="shrink-0 rounded-full bg-accent px-6 py-3 font-bold text-black transition-colors hover:bg-accent-soft active:scale-95"
                >
                  {t.openDemo}
                </Link>
                <span className="flex items-center gap-2 text-sm text-white/55 short:hidden">
                  <RiDragMoveLine className="shrink-0 text-lg" />
                  {t.drag}
                </span>
              </div>
            </div>
            <div className="min-w-0 wide:flex wide:flex-col wide:items-end wide:gap-4">
              <p className="hidden items-baseline gap-3 text-xl font-bold wide:flex short:hidden">
                {t.dishes[dish.id]}
                <span className="font-mono text-2xl text-accent rtl:font-(family-name:--font-vazirmatn)">
                  {t.prices[dish.id]}
                </span>
              </p>
              <DishDock
                names={t.dishes}
                loadingId={isLive && readyId !== dish.id ? dish.id : null}
                className="-mx-5 px-5 text-[min(3.9vw,1rem)] sm:-mx-10 sm:px-10 wide:mx-0 wide:-me-[1.5em] wide:max-w-[calc(100%+1.5em)] wide:px-[1.5em] wide:text-sm"
              />
            </div>
          </div>
        </div>

        {/* Step 2: it lands inside the menu */}
        <div className="pointer-events-none absolute inset-0 grid grid-rows-[auto_1fr] items-center gap-x-10 px-5 pt-[max(5rem,10svh)] pb-[4svh] sm:px-10 wide:grid-cols-2 wide:grid-rows-1 wide:py-0">
          <div className="max-w-xl translate-y-[calc((1-var(--phone))*60svh-var(--table)*110svh)] opacity-[calc(var(--phone)*2-1)] wide:ps-[4vw]">
            <h2 className="font-display text-(length:--heading-size) leading-[1.05] text-balance">
              {t.phone.title}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-pretty text-white/70 lg:mt-6 lg:text-lg">
              {t.phone.body}
            </p>
          </div>
          <div className="relative grid place-items-center text-[min(1.22svh,1rem)] wide:text-[min(1.82svh,1.15rem)]">
            <PhoneMenu
              t={t}
              className="pointer-events-auto translate-y-[calc((1-var(--phone))*115svh-var(--table)*125svh)]"
            />
            <DishSlot
              step="phone"
              {...slotProps}
              className="absolute top-[53%] left-1/2 w-[calc(29em*var(--dish-scale))] -translate-1/2 opacity-[calc(var(--phone)*2-1-var(--table)*2)]"
            />
          </div>
        </div>

        {/* Step 3: and then on the table */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 bottom-0 h-[72svh] translate-y-[calc((1-var(--table))*105%)] overflow-hidden mask-[radial-gradient(max(62vw,34rem)_33svh_at_50%_53%,#000_35%,transparent)] perspective-[1000px]">
            <div className="absolute top-0 -left-1/2 h-[170%] w-[200%] origin-top rotate-x-55 bg-[url(/landing/terrazzo.webp)] bg-size-[440px] bg-center" />
          </div>
          <div className="absolute inset-x-5 top-[max(5rem,11svh)] flex translate-y-[calc((1-var(--table))*50svh)] flex-col items-center text-center opacity-[calc(var(--table)*2-1)]">
            <h2 className="max-w-4xl font-display text-(length:--heading-size) leading-[1.05] text-balance">
              {t.table.title}
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-pretty text-white/70 short:hidden lg:text-lg">
              {t.table.body}
            </p>
          </div>
          <div className="absolute top-[63%] left-1/2 w-[calc(min(80vw,54svh)*var(--dish-scale))] -translate-1/2 wide:top-[61%]">
            <div className="absolute -inset-x-[3%] top-[36%] h-[60%] rounded-[50%] bg-black/80 opacity-(--table) blur-2xl" />
            <DishSlot
              step="table"
              {...slotProps}
              className="relative w-full opacity-[calc(var(--table)*2-1)]"
            />
            <p
              dir="ltr"
              className="absolute inset-x-0 top-[102%] flex justify-center border-x-2 border-black font-mono text-lg font-bold opacity-[calc(var(--table)*4-3)]"
            >
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-black" />
              <span className="relative rounded bg-black px-2.5 py-0.5">{dish.size} cm</span>
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0">
          <DishCanvas
            dish={dish}
            stageRef={stageRef}
            motionRef={motionRef}
            isOnScreen={isOnScreen}
            onReady={handleReady}
          />
        </div>

        <IntroCurtain isReady={isLive} />
      </div>
    </section>
  );
}
