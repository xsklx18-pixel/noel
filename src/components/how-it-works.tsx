import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function HowItWorks() {
  const t = useTranslations("how");
  const steps = ["1", "2", "3"] as const;

  return (
    <section id="how" className="section-pad bg-cream">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <FadeIn key={step} delayMs={index * 100}>
            <div className="h-full rounded-2xl border border-midnight/5 bg-white/70 p-6 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-violet-magic/15 font-display text-lg font-semibold text-violet-magic">
                {step}
              </div>
              <h3 className="text-xl font-semibold text-midnight">
                {t(`steps.${step}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-midnight/70">
                {t(`steps.${step}.body`)}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
