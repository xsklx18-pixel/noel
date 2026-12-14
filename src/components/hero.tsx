import { useTranslations } from "next-intl";
import { BrandLogo } from "@/components/brand-logo";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black text-white">
      <div className="relative mx-auto flex w-full max-w-[980px] flex-col items-center px-6 pb-24 pt-28 text-center sm:px-8">
        <div className="mb-8 flex justify-center animate-fade-up sm:mb-10">
          {/* Centered brand mark — Apple-style product lockup */}
          <span className="block sm:hidden">
            <BrandLogo size={200} priority />
          </span>
          <span className="hidden sm:block md:hidden">
            <BrandLogo size={240} priority />
          </span>
          <span className="hidden md:block">
            <BrandLogo size={280} priority />
          </span>
        </div>
        <h1 className="headline max-w-[900px] text-white animate-fade-up [animation-delay:80ms]">
          {t("title")}
        </h1>
        <p className="subhead subhead-on-dark animate-fade-up [animation-delay:160ms]">
          {t("subtitle")}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 animate-fade-up [animation-delay:240ms]">
          <a href="#trial" className="btn-pill">
            {t("cta")}
          </a>
          <a href="#how" className="link-blue inline-flex items-center gap-1">
            {t("secondary")}
            <span aria-hidden className="text-[20px] leading-none">
              ›
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
