import { useTranslations } from "next-intl";
import { siteConfig } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function RefundSection() {
  const t = useTranslations("refund");

  return (
    <section id="refund" className="section-pad section-light">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-16 max-w-[680px] space-y-8 text-center md:mt-20">
        <p className="text-[21px] leading-snug tracking-[-0.01em] text-apple-black sm:text-[24px]">
          {t("full")}
        </p>
        <p className="text-[21px] leading-snug tracking-[-0.01em] text-apple-black sm:text-[24px]">
          {t("prorated")}
        </p>
        <p className="text-[17px] text-apple-muted">
          {t("contact", { email: siteConfig.contactEmail })}
        </p>
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="link-blue inline-flex items-center gap-1"
        >
          {siteConfig.contactEmail}
          <span aria-hidden>›</span>
        </a>
      </FadeIn>
    </section>
  );
}
