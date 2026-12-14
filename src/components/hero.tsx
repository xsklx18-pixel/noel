import { useTranslations } from "next-intl";
import { StarsBackground } from "@/components/stars-background";
import { Button } from "@/components/ui/button";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative isolate overflow-hidden night-sky text-cream">
      <StarsBackground />
      <div
        aria-hidden
        className="hero-orb absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl animate-float"
      />

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-8">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-gold-sparkle/90 animate-fade-up">
          {t("eyebrow")}
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl md:text-6xl animate-fade-up [animation-delay:80ms]">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg animate-fade-up [animation-delay:160ms]">
          {t("subtitle")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3 animate-fade-up [animation-delay:240ms]">
          <Button
            asChild
            size="lg"
            className="bg-gold-sparkle text-midnight hover:bg-gold-sparkle/90 hover:shadow-glow-gold"
          >
            <a href="#trial">{t("cta")}</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-cream/30 bg-transparent text-cream hover:bg-white/10 hover:text-cream"
          >
            <a href="#how">{t("secondary")}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
