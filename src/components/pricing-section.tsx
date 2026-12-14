"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { pricing } from "@/content/pricing";
import { siteConfig } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";

export function PricingSection() {
  const t = useTranslations("pricing");
  const stripeLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;
  const telegram = siteConfig.telegramUrl;

  return (
    <section id="pricing" className="section-pad bg-cream">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-12 max-w-xl">
        <div className="rounded-2xl border border-violet-magic/20 bg-white p-8 shadow-glow">
          <div className="text-center">
            <p className="font-display text-5xl font-semibold text-midnight">
              {pricing.formatted}
            </p>
            <p className="mt-1 text-sm text-midnight/65">{t("amountLabel")}</p>
            <p className="mt-2 text-xs text-midnight/50">
              {t("perLesson", { amount: `$${pricing.perLesson}` })}
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {(["live", "group", "cycle", "adults"] as const).map((key) => (
              <li key={key} className="flex items-start gap-2 text-sm text-midnight/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-magic" />
                <span>{t(`features.${key}`)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-midnight/5 pt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-midnight/70">
              {t("paymentsTitle")}
            </h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-cream/80 p-4">
                <p className="text-sm font-medium text-midnight">{t("stripe")}</p>
                {stripeLink ? (
                  <Button
                    asChild
                    className="mt-3 w-full bg-gold-sparkle text-midnight hover:bg-gold-sparkle/90 hover:shadow-glow-gold"
                  >
                    <a href={stripeLink} target="_blank" rel="noreferrer">
                      {t("stripeCta")}
                    </a>
                  </Button>
                ) : (
                  <>
                    <Button
                      type="button"
                      disabled
                      className="mt-3 w-full bg-gold-sparkle/70 text-midnight"
                      title={t("stripeTodo")}
                    >
                      {t("stripeCta")}
                    </Button>
                    <p className="mt-2 text-xs text-midnight/55">{t("stripeTodo")}</p>
                    {/* TODO: wire Stripe Checkout / Payment Link via NEXT_PUBLIC_STRIPE_PAYMENT_LINK */}
                  </>
                )}
              </div>

              <div className="rounded-xl bg-cream/80 p-4">
                <p className="text-sm font-medium text-midnight">{t("crypto")}</p>
                <p className="mt-1 text-xs text-midnight/60">{t("cryptoHint")}</p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-3 w-full border-violet-magic/30 text-midnight hover:bg-violet-magic/10"
                >
                  <a href={telegram} target="_blank" rel="noreferrer">
                    {t("cryptoCta")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
