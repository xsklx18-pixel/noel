"use client";

import { useTranslations } from "next-intl";
import { pricing } from "@/content/pricing";
import { siteConfig } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function PricingSection() {
  const t = useTranslations("pricing");
  const stripeLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;
  const telegram = siteConfig.telegramUrl;

  return (
    <section id="pricing" className="section-pad section-dark">
      <SectionHeading light title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-16 max-w-[560px] text-center md:mt-20">
        <p className="text-[72px] font-semibold tracking-[-0.04em] text-white sm:text-[96px]">
          {pricing.formatted}
        </p>
        <p className="mt-2 text-[21px] text-white/70">{t("amountLabel")}</p>
        <p className="mt-2 text-[14px] text-white/45">
          {t("perLesson", { amount: `$${pricing.perLesson}` })}
        </p>

        <ul className="mx-auto mt-12 max-w-sm space-y-3 text-left text-[17px] text-white/75">
          {(["live", "group", "cycle", "adults"] as const).map((key) => (
            <li key={key} className="flex gap-3">
              <span className="text-apple-blue" aria-hidden>
                ✓
              </span>
              <span>{t(`features.${key}`)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 space-y-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/40">
            {t("paymentsTitle")}
          </p>

          <div>
            <p className="text-[19px] font-semibold text-white">{t("stripe")}</p>
            {stripeLink ? (
              <a
                href={stripeLink}
                target="_blank"
                rel="noreferrer"
                className="btn-pill-light mt-5 inline-flex"
              >
                {t("stripeCta")}
              </a>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="btn-pill-light mt-5 inline-flex cursor-not-allowed opacity-50"
                  title={t("stripeTodo")}
                >
                  {t("stripeCta")}
                </button>
                <p className="mx-auto mt-3 max-w-xs text-[13px] text-white/40">
                  {t("stripeTodo")}
                </p>
                {/* TODO: wire Stripe Checkout / Payment Link via NEXT_PUBLIC_STRIPE_PAYMENT_LINK */}
              </>
            )}
          </div>

          <div>
            <p className="text-[19px] font-semibold text-white">{t("crypto")}</p>
            <p className="mx-auto mt-2 max-w-sm text-[14px] text-white/50">
              {t("cryptoHint")}
            </p>
            <a
              href={telegram}
              target="_blank"
              rel="noreferrer"
              className="link-blue mt-4 inline-flex items-center gap-1"
            >
              {t("cryptoCta")}
              <span aria-hidden>›</span>
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
