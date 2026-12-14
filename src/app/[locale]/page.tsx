import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { CoursesSection } from "@/components/courses-section";
import { TeachersSection } from "@/components/teachers-section";
import { ScheduleSection } from "@/components/schedule-section";
import { PricingSection } from "@/components/pricing-section";
import { RefundSection } from "@/components/refund-section";
import { FaqSection } from "@/components/faq-section";
import { TrialForm } from "@/components/trial-form";
import { SiteFooter } from "@/components/site-footer";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }> | { locale: string };
}) {
  const { locale } = await Promise.resolve(params);
  setRequestLocale(locale);

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <CoursesSection />
        <TeachersSection />
        <ScheduleSection />
        <PricingSection />
        <RefundSection />
        <FaqSection />
        <TrialForm />
      </main>
      <SiteFooter />
    </>
  );
}
