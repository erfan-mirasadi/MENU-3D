import Image from "next/image";
import Link from "next/link";
import { Dela_Gothic_One, Lalezar, Vazirmatn } from "next/font/google";
import { RiArrowRightUpLine } from "react-icons/ri";
import DishProvider from "./DishProvider";
import DishStage from "./DishStage";
import OrderReceipt from "./OrderReceipt";
import LoopingClip from "./LoopingClip";
import LandingLangSwitcher from "./LandingLangSwitcher";
import { translations } from "./landingTranslations";

const delaGothic = Dela_Gothic_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dela",
});
const lalezar = Lalezar({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-lalezar",
  preload: false,
});
const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  preload: false,
});

const DEMO_HREF = "/liman-coast/T-01";

const STATIONS = [
  { id: "waiter", href: "/waiter/dashboard", width: 760, height: 1648 },
  { id: "kitchen", href: "/chef/dashboard", image: "chef", width: 3456, height: 1922 },
  { id: "cashier", href: "/cashier/dashboard", width: 3456, height: 1922 },
  { id: "owner", href: "/admin/dashboard", image: "reports", width: 3456, height: 1922 },
];

const LOOKS = ["classic", "immersive", "minimal", "modern"];

export default function LandingPage({ lang }) {
  const t = translations[lang];
  const isRtl = lang === "fa" || lang === "ar";

  return (
    <main
      lang={lang}
      dir={isRtl ? "rtl" : "ltr"}
      style={{ "--title-scale": t.titleScale }}
      className={`${delaGothic.variable} ${lalezar.variable} ${vazirmatn.variable} landing bg-black text-white selection:bg-accent selection:text-black`}
    >
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-10 sm:py-6">
        <p className="flex items-center gap-2.5 font-display text-lg">
          <Image src="/logo-web.png" alt="" width={44} height={40} className="h-8 w-auto" />
          Menu 3D
        </p>
        <LandingLangSwitcher currentLang={lang} />
      </header>

      <DishProvider>
        <DishStage t={t} demoHref={DEMO_HREF} />

        <section className="relative px-5 pt-28 pb-24 sm:px-10 lg:pt-44 lg:pb-40">
          <h2 className="max-w-5xl font-display text-(length:--display-size) leading-[1.02] text-balance">
            {t.order.title}
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-pretty text-white/70 lg:text-lg">
            {t.order.body}
          </p>

          <div className="mt-14 grid gap-x-16 lg:mt-24 lg:grid-cols-[21rem_1fr] xl:gap-x-24">
            <div className="sticky top-3 z-10 self-start lg:top-[18svh]">
              <OrderReceipt t={t} stations={STATIONS.map(({ id }) => id)} />
            </div>

            <div className="pt-14 *:pb-24 lg:pt-0 lg:*:pb-44">
              {STATIONS.map(({ id, href, image = id, width, height }, index) => {
                const isPhone = height > width;
                return (
                  <article
                    key={id}
                    data-station={index}
                    className={
                      isPhone
                        ? "grid items-center gap-8 sm:grid-cols-[minmax(0,19rem)_1fr] lg:gap-14"
                        : "flex flex-col gap-7 lg:-me-10 lg:gap-9"
                    }
                  >
                    <Image
                      src={`/images/${image}.png`}
                      alt={`Menu 3D: ${t.stations[id].title}`}
                      width={width}
                      height={height}
                      sizes={isPhone ? "304px" : "(max-width: 1024px) 100vw, 72vw"}
                      className={
                        isPhone
                          ? "max-sm:mx-auto max-sm:w-3/4 rounded-[2.4rem] border-8 border-[#17161c] ring-1 ring-white/20"
                          : "rounded-xl ring-1 ring-white/15 lg:rounded-s-2xl lg:rounded-e-none"
                      }
                    />
                    <div className={isPhone ? "" : "grid gap-x-12 gap-y-3 lg:grid-cols-[auto_1fr] lg:pe-10"}>
                      <h3 className="font-display text-3xl lg:text-4xl">{t.stations[id].title}</h3>
                      <div className={isPhone ? "mt-4" : ""}>
                        <p className="max-w-lg leading-relaxed text-pretty text-white/70">
                          {t.stations[id].body}
                        </p>
                        <Link
                          href={href}
                          className="mt-4 inline-flex items-center gap-1 font-bold text-accent underline-offset-4 hover:underline"
                        >
                          {t.stations[id].link}
                          <RiArrowRightUpLine className="text-lg rtl:-scale-x-100" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </DishProvider>

      <section className="border-t border-white/10 py-24 lg:grid lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-14 lg:px-10 lg:py-36">
        <div className="px-5 lg:px-0">
          <h2 className="font-display text-(length:--heading-size) leading-[1.05] text-balance">
            {t.looks.title}
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-pretty text-white/70 lg:text-lg">
            {t.looks.body}
          </p>
        </div>
        <ul className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 lg:mt-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {LOOKS.map((look) => (
            <li key={look} className="w-[58vw] max-w-64 shrink-0 snap-start lg:w-auto lg:even:mt-14">
              <LoopingClip name={look} label={t.looks[look]} />
              <p className="mt-3 text-center text-sm font-medium text-white/70">{t.looks[look]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid items-center gap-12 bg-[url(/landing/terrazzo.webp)] bg-size-[520px] px-5 py-20 text-black sm:px-10 lg:min-h-[86svh] lg:grid-cols-2 lg:bg-size-[720px] lg:py-28">
        <h2 className="bg-black px-7 py-8 font-display text-(length:--display-size) leading-[1.02] text-balance text-white lg:justify-self-start lg:px-12 lg:py-12">
          {t.scan.title}
        </h2>
        <div className="w-full max-w-[19rem] -rotate-4 sm:max-w-sm justify-self-center bg-white p-7 text-center shadow-[0_2px_3px_rgba(0,0,0,0.35),0_28px_50px_-12px_rgba(40,25,10,0.55)]">
          <Image
            src="/landing/demo-qr.svg"
            alt={t.scan.body}
            width={330}
            height={330}
            unoptimized
            className="w-full"
          />
          <p className="mt-3 font-display text-5xl">T-01</p>
          <p className="mt-2 text-sm leading-relaxed text-pretty text-black/70">{t.scan.body}</p>
          <Link
            href={DEMO_HREF}
            className="mt-5 block rounded-full bg-black px-6 py-3 font-bold text-white transition-colors hover:bg-black/80 active:scale-95"
          >
            {t.openDemo}
          </Link>
        </div>
      </section>

      <footer className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-5 py-5 text-[0.6875rem] text-white/55">
        <span>
          © {new Date().getFullYear()} Menu 3D. {t.footerRights}
        </span>
        <span>Erfan Mirasadi</span>
        <a href="https://wa.me/905073542097" dir="ltr" className="hover:text-white">
          +90 507 354 2097
        </a>
        <a href="mailto:erfan.mirasadi@gmail.com" className="hover:text-white">
          erfan.mirasadi@gmail.com
        </a>
        <a
          href="https://sketchfab.com/3d-models/florence-steak-fiorentina-bistecca-969285ae788c41cd914387cecf088708"
          dir="ltr"
          className="hover:text-white"
        >
          Steak scan: Shahriar Shahrabi, CC BY 4.0
        </a>
      </footer>
    </main>
  );
}
