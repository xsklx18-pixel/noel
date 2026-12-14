import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

const FAQ_KEYS = ["1", "2", "3", "4", "5", "6"] as const;

export function FaqSection() {
  const t = useTranslations("faq");

  return (
    <section id="faq" className="section-pad bg-cream">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-10 max-w-3xl">
        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-midnight/5 bg-white px-4 shadow-sm"
        >
          {FAQ_KEYS.map((key) => (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger className="text-left text-midnight hover:no-underline">
                {t(`items.${key}.q`)}
              </AccordionTrigger>
              <AccordionContent className="text-midnight/70">
                {t(`items.${key}.a`)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeIn>
    </section>
  );
}
