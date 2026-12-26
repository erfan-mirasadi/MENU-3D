import { RiArrowDownSLine } from "react-icons/ri";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "tr", label: "Türkçe" },
  { code: "fa", label: "فارسی" },
  { code: "ar", label: "العربية" },
  { code: "de", label: "Deutsch" },
  { code: "ru", label: "Русский" },
];

// Plain links on purpose: `<html lang>` is set by the root layout, which client navigation skips.
export default function LandingLangSwitcher({ currentLang }) {
  return (
    <nav aria-label="Language">
      <button
        type="button"
        popoverTarget="landing-languages"
        className="flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/40 py-2 ps-4 pe-3 text-sm font-medium backdrop-blur-md transition-colors hover:border-white/50"
      >
        {LANGUAGES.find(({ code }) => code === currentLang).label}
        <RiArrowDownSLine className="text-lg text-white/60" />
      </button>
      <div
        id="landing-languages"
        popover="auto"
        className="inset-auto end-5 top-18 m-0 w-44 rounded-2xl border border-white/15 bg-[#121116] p-1.5 text-white sm:end-10"
      >
        {LANGUAGES.map(({ code, label }) => (
          <a
            key={code}
            href={`/${code}`}
            hrefLang={code}
            lang={code}
            aria-current={code === currentLang ? "page" : undefined}
            className="block rounded-xl px-4 py-2.5 text-sm text-white/65 hover:bg-white/10 hover:text-white aria-[current]:text-accent"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
