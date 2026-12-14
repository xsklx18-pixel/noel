import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black text-white">
      <div className="relative mx-auto flex w-full max-w-[980px] flex-col items-center px-6 pb-24 pt-28 text-center sm:px-8">
        <p className="mb-3 text-[17px] font-semibold tracking-[-0.01em] text-apple-blue animate-fade-up sm:text-[19px]">
          Noel
        </p>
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
