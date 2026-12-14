import { useTranslations } from "next-intl";
import { siteConfig } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function RefundSection() {
  const t = useTranslations("refund");

  return (
    <section id="refund" className="section-pad bg-cream pt-0 md:pt-0">
      <FadeIn className="mx-auto max-w-3xl rounded-2xl border border-midnight/5 bg-white p-8 shadow-sm">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <ul className="mt-8 space-y-3 text-sm leading-relaxed text-midnight/75">
          <li className="rounded-xl bg-cream px-4 py-3">{t("full")}</li>
          <li className="rounded-xl bg-cream px-4 py-3">{t("prorated")}</li>
          <li className="rounded-xl bg-cream px-4 py-3">
            {t("contact", { email: siteConfig.contactEmail })}
          </li>
        </ul>
      </FadeIn>
    </section>
  );
}
