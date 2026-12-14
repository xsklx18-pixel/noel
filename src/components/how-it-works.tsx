import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import { NoelMonogramField } from "@/components/noel-monogram";

export function HowItWorks() {
  const t = useTranslations("how");
  const steps = ["1", "2", "3"] as const;

  return (
    <section
      id="how"
      className="relative isolate overflow-hidden section-pad section-light"
    >
      {/* Dense LV-style crest canvas — all-over, not a logo row */}
      <NoelMonogramField />

      <div className="relative z-10">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mx-auto mt-20 grid max-w-[980px] gap-16 md:mt-24 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <FadeIn key={step} delayMs={index * 100}>
              <div className="text-center">
                <p className="text-[48px] font-semibold tracking-[-0.03em] text-apple-blue">
                  {step}
                </p>
                <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-apple-black sm:text-[28px]">
                  {t(`steps.${step}.title`)}
                </h3>
                <p className="mx-auto mt-3 max-w-[280px] text-[17px] leading-snug text-apple-muted">
                  {t(`steps.${step}.body`)}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
